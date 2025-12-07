const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

class UserService {
  constructor() {
    this.dbPath = path.join(__dirname, '../../data/scanner.db');
    this.initDatabase();
  }

  initDatabase() {
    // Create data directory if it doesn't exist
    const dataDir = path.dirname(this.dbPath);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    return new Promise((resolve, reject) => {
      const db = new sqlite3.Database(this.dbPath, (err) => {
        if (err) {
          console.error('Database connection error:', err);
          reject(err);
          return;
        }

        // Create tables
        db.serialize(() => {
          db.run(`
            CREATE TABLE IF NOT EXISTS users (
              id TEXT PRIMARY KEY,
              created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
          `);

          db.run(`
            CREATE TABLE IF NOT EXISTS demos (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              user_id TEXT NOT NULL,
              activated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
              expires_at DATETIME NOT NULL,
              FOREIGN KEY (user_id) REFERENCES users(id)
            )
          `);

          db.run(`
            CREATE TABLE IF NOT EXISTS subscriptions (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              user_id TEXT NOT NULL,
              plan TEXT NOT NULL,
              amount REAL NOT NULL,
              start_date DATETIME DEFAULT CURRENT_TIMESTAMP,
              end_date DATETIME NOT NULL,
              status TEXT DEFAULT 'active',
              transaction_id TEXT,
              upi_id TEXT,
              FOREIGN KEY (user_id) REFERENCES users(id)
            )
          `);

          db.run(`
            CREATE TABLE IF NOT EXISTS payments (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              user_id TEXT NOT NULL,
              amount REAL NOT NULL,
              transaction_id TEXT,
              upi_id TEXT,
              status TEXT DEFAULT 'pending',
              created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
              verified_at DATETIME,
              FOREIGN KEY (user_id) REFERENCES users(id)
            )
          `);
        });

        db.close((err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    });
  }

  getDb() {
    return new sqlite3.Database(this.dbPath);
  }

  async getUser(userId) {
    return new Promise((resolve, reject) => {
      const db = this.getDb();
      db.get('SELECT * FROM users WHERE id = ?', [userId], (err, row) => {
        db.close();
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  async createUser(userId) {
    return new Promise((resolve, reject) => {
      const db = this.getDb();
      db.run('INSERT OR IGNORE INTO users (id) VALUES (?)', [userId], function(err) {
        db.close();
        if (err) reject(err);
        else resolve({ id: userId });
      });
    });
  }

  async getDemoStatus(userId) {
    return new Promise((resolve, reject) => {
      const db = this.getDb();
      db.get(`
        SELECT * FROM demos 
        WHERE user_id = ? 
        ORDER BY activated_at DESC 
        LIMIT 1
      `, [userId], async (err, demo) => {
        if (err) {
          db.close();
          reject(err);
          return;
        }

        if (!demo) {
          db.close();
          resolve({
            hasDemo: false,
            isActive: false,
            expiresAt: null
          });
          return;
        }

        const expiresAt = new Date(demo.expires_at);
        const isActive = new Date() < expiresAt;

        db.close();
        resolve({
          hasDemo: true,
          isActive,
          expiresAt: demo.expires_at,
          activatedAt: demo.activated_at
        });
      });
    });
  }

  async activateDemo(userId) {
    await this.createUser(userId);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 1); // 1 day demo

    return new Promise((resolve, reject) => {
      const db = this.getDb();
      db.run(`
        INSERT INTO demos (user_id, expires_at) 
        VALUES (?, ?)
      `, [userId, expiresAt.toISOString()], function(err) {
        db.close();
        if (err) reject(err);
        else {
          resolve({
            userId,
            expiresAt: expiresAt.toISOString(),
            message: 'Demo activated for 1 day'
          });
        }
      });
    });
  }

  async getSubscription(userId) {
    return new Promise((resolve, reject) => {
      const db = this.getDb();
      db.get(`
        SELECT * FROM subscriptions 
        WHERE user_id = ? AND status = 'active'
        ORDER BY start_date DESC 
        LIMIT 1
      `, [userId], (err, subscription) => {
        db.close();
        if (err) {
          reject(err);
          return;
        }

        if (!subscription) {
          resolve({
            hasSubscription: false,
            isActive: false,
            endDate: null
          });
          return;
        }

        const endDate = new Date(subscription.end_date);
        const isActive = new Date() < endDate;

        resolve({
          hasSubscription: true,
          isActive,
          plan: subscription.plan,
          startDate: subscription.start_date,
          endDate: subscription.end_date
        });
      });
    });
  }

  async hasRealTimeAccess(userId) {
    const [demoStatus, subscription] = await Promise.all([
      this.getDemoStatus(userId),
      this.getSubscription(userId)
    ]);

    return demoStatus.isActive || subscription.isActive;
  }

  async recordPayment(paymentData) {
    const { userId, amount, transactionId, upiId, status } = paymentData;

    await this.createUser(userId);

    return new Promise((resolve, reject) => {
      const db = this.getDb();
      db.run(`
        INSERT INTO payments (user_id, amount, transaction_id, upi_id, status)
        VALUES (?, ?, ?, ?, ?)
      `, [userId, amount, transactionId, upiId, status], function(err) {
        if (err) {
          db.close();
          reject(err);
          return;
        }

        // If payment is verified, create subscription
        if (status === 'verified') {
          const endDate = new Date();
          const months = amount === 1999 ? 1 : 5;
          endDate.setMonth(endDate.getMonth() + months);

          db.run(`
            INSERT INTO subscriptions (user_id, plan, amount, end_date, transaction_id, upi_id, status)
            VALUES (?, ?, ?, ?, ?, ?, 'active')
          `, [userId, months === 1 ? 'monthly' : '5months', amount, endDate.toISOString(), transactionId, upiId], (err2) => {
            db.close();
            if (err2) reject(err2);
            else resolve({ paymentId: this.lastID, message: 'Payment recorded and subscription activated' });
          });
        } else {
          db.close();
          resolve({ paymentId: this.lastID, message: 'Payment recorded, pending verification' });
        }
      });
    });
  }

  async verifyPayment(paymentId) {
    return new Promise((resolve, reject) => {
      const db = this.getDb();
      db.get('SELECT * FROM payments WHERE id = ?', [paymentId], (err, payment) => {
        if (err || !payment) {
          db.close();
          reject(err || new Error('Payment not found'));
          return;
        }

        // Update payment status
        db.run('UPDATE payments SET status = ?, verified_at = ? WHERE id = ?',
          ['verified', new Date().toISOString(), paymentId], (err2) => {
            if (err2) {
              db.close();
              reject(err2);
              return;
            }

            // Create subscription
            const endDate = new Date();
            const months = payment.amount === 1999 ? 1 : 5;
            endDate.setMonth(endDate.getMonth() + months);

            db.run(`
              INSERT INTO subscriptions (user_id, plan, amount, end_date, transaction_id, upi_id, status)
              VALUES (?, ?, ?, ?, ?, ?, 'active')
            `, [
              payment.user_id,
              months === 1 ? 'monthly' : '5months',
              payment.amount,
              endDate.toISOString(),
              payment.transaction_id,
              payment.upi_id
            ], (err3) => {
              db.close();
              if (err3) reject(err3);
              else resolve({ message: 'Payment verified and subscription activated' });
            });
          });
      });
    });
  }
}

module.exports = new UserService();

