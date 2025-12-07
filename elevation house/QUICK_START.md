# Quick Start Guide / त्वरित प्रारंभ गाइड

## 🚀 Localhost Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Setup Environment Variables
Create `.env.local` file in root directory:

```env
# Firebase Configuration (Required)
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id

# MySQL Database (Optional - if using SQL)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=house_plan_generator
```

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Open Browser
Open your browser and go to:

```
http://localhost:3000
```

## 📍 Important URLs

### Main Pages:
- **Home**: http://localhost:3000
- **Generator**: http://localhost:3000/generator
- **Login**: http://localhost:3000/login
- **Register**: http://localhost:3000/register
- **Dashboard**: http://localhost:3000/dashboard
- **Admin**: http://localhost:3000/admin
- **Pricing**: http://localhost:3000/pricing
- **About**: http://localhost:3000/about
- **FAQ**: http://localhost:3000/faq
- **Contact**: http://localhost:3000/contact

### Policy Pages:
- **Privacy**: http://localhost:3000/privacy
- **Terms**: http://localhost:3000/terms
- **Refund**: http://localhost:3000/refund
- **Disclaimer**: http://localhost:3000/disclaimer

## 🔧 Troubleshooting

### Port Already in Use?
If port 3000 is busy, Next.js will automatically use 3001, 3002, etc.
Check the terminal for the actual port number.

### Firebase Errors?
Make sure you've:
1. Created a Firebase project
2. Enabled Authentication (Email/Password & Google)
3. Created Firestore database
4. Added all environment variables to `.env.local`

### Database Connection Issues?
If using SQL database:
1. Make sure MySQL is running
2. Import schema: `mysql -u root -p < database/schema.sql`
3. Check database credentials in `.env.local`

## 📝 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🌐 Network Access

To access from other devices on your network:
1. Find your local IP address:
   - Windows: `ipconfig` (look for IPv4 Address)
   - Mac/Linux: `ifconfig` or `ip addr`
2. Access via: `http://YOUR_IP:3000`
   Example: `http://192.168.1.100:3000`

## ✅ Checklist

Before running:
- [ ] Dependencies installed (`npm install`)
- [ ] `.env.local` file created with Firebase config
- [ ] Firebase project set up
- [ ] Firestore database created
- [ ] Authentication enabled in Firebase

---

**Default Localhost URL**: http://localhost:3000

