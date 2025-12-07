# SQL Database Setup Guide

## Database Files

1. **schema.sql** - Main database schema with all tables
2. **seed.sql** - Sample data for testing
3. **connection.js** - Node.js MySQL connection (JavaScript)
4. **connection.ts** - Node.js MySQL connection (TypeScript)
5. **migrations/** - Database migration files

## Quick Setup

### 1. Create Database

```bash
# Login to MySQL
mysql -u root -p

# Run schema file
mysql -u root -p < database/schema.sql

# Or import directly
mysql -u root -p house_plan_generator < database/schema.sql
```

### 2. Seed Sample Data (Optional)

```bash
mysql -u root -p house_plan_generator < database/seed.sql
```

### 3. Environment Variables

Add to `.env.local`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=house_plan_generator
```

## Database Structure

### Tables

1. **users** - User accounts and subscriptions
2. **projects** - House plan projects
3. **project_rooms** - Room details for each project
4. **generated_files** - Generated file records
5. **payments** - Payment transactions
6. **downloads** - Download history
7. **contact_messages** - Contact form submissions
8. **newsletter_subscribers** - Newsletter subscriptions
9. **testimonials** - User testimonials
10. **blog_posts** - Blog articles
11. **faqs** - Frequently asked questions
12. **templates** - Pre-built templates

## Usage Examples

### JavaScript/Node.js

```javascript
const { query, queryOne } = require('./database/connection');

// Get all projects
const projects = await query('SELECT * FROM projects WHERE user_id = ?', [userId]);

// Get single project
const project = await queryOne('SELECT * FROM projects WHERE id = ?', [projectId]);

// Insert project
await query(
  'INSERT INTO projects (user_id, name, plot_size, floors) VALUES (?, ?, ?, ?)',
  [userId, 'My Project', 2000, 2]
);
```

### TypeScript/Next.js

```typescript
import { query, queryOne } from '@/database/connection';

// Get all projects
const projects = await query<Project>(
  'SELECT * FROM projects WHERE user_id = ?',
  [userId]
);

// Get single project
const project = await queryOne<Project>(
  'SELECT * FROM projects WHERE id = ?',
  [projectId]
);
```

## Migrations

Run migrations in order:

```bash
mysql -u root -p house_plan_generator < database/migrations/001_initial_schema.sql
mysql -u root -p house_plan_generator < database/migrations/002_add_indexes.sql
```

## Common Queries

### Get User Projects

```sql
SELECT p.*, 
       COUNT(pr.id) as room_count,
       COUNT(gf.id) as file_count
FROM projects p
LEFT JOIN project_rooms pr ON p.id = pr.project_id
LEFT JOIN generated_files gf ON p.id = gf.project_id
WHERE p.user_id = ?
GROUP BY p.id
ORDER BY p.created_at DESC;
```

### Get User Statistics

```sql
SELECT 
  COUNT(DISTINCT p.id) as total_projects,
  COUNT(DISTINCT d.id) as total_downloads,
  SUM(IFNULL(pay.amount, 0)) as total_spent
FROM users u
LEFT JOIN projects p ON u.id = p.user_id
LEFT JOIN downloads d ON u.id = d.user_id
LEFT JOIN payments pay ON u.id = pay.user_id AND pay.status = 'completed'
WHERE u.id = ?;
```

### Get Revenue by Month

```sql
SELECT 
  DATE_FORMAT(created_at, '%Y-%m') as month,
  SUM(amount) as revenue,
  COUNT(*) as transaction_count
FROM payments
WHERE status = 'completed'
GROUP BY DATE_FORMAT(created_at, '%Y-%m')
ORDER BY month DESC;
```

## Backup & Restore

### Backup

```bash
mysqldump -u root -p house_plan_generator > backup.sql
```

### Restore

```bash
mysql -u root -p house_plan_generator < backup.sql
```

## Notes

- All tables use `utf8mb4` charset for proper Unicode support
- Foreign keys have `ON DELETE CASCADE` for data integrity
- Timestamps use `TIMESTAMP` type with automatic updates
- JSON fields are used for flexible data storage (special_features, tags)
- Indexes are added for common query patterns

