# Setup Guide

## Prerequisites

- Node.js 18+ and npm/yarn
- Firebase account (for authentication and database)
- (Optional) Payment gateway accounts (Stripe, Razorpay, or PayPal)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable Email/Password
   - Enable Google Sign-in
4. Create Firestore Database:
   - Go to Firestore Database
   - Create database in production mode
   - Set up security rules (see below)
5. Copy your Firebase config from Project Settings
6. Create `.env.local` file and add your Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

### 3. Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can read/write their own projects
    match /projects/{projectId} {
      allow read, write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         request.resource.data.userId == request.auth.uid);
    }
    
    // Only admins can access admin collections
    match /admin/{document=**} {
      allow read, write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

### 4. Create Admin User

To create an admin user, manually update the user document in Firestore:
- Collection: `users`
- Document ID: `{user-uid}`
- Add field: `role: "admin"`

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## API Integration

### Replace Placeholder APIs

The app includes placeholder functions in `lib/api/placeholders.ts`. Replace these with your actual API endpoints:

1. **2D Floor Plan API** - `API_2D_FLOORPLAN_GENERATOR`
2. **3D Model API** - `API_3D_MODEL_GENERATOR`
3. **3D Elevation API** - `API_3D_ELEVATION_GENERATOR`
4. **AutoCAD Export API** - `API_AUTOCAD_EXPORT`
5. **Payment Gateway** - `API_PAYMENT_GATEWAY`

### Payment Gateway Setup

1. **Stripe**: Get API keys from [Stripe Dashboard](https://dashboard.stripe.com/)
2. **Razorpay**: Get keys from [Razorpay Dashboard](https://dashboard.razorpay.com/)
3. **PayPal**: Get client ID from [PayPal Developer](https://developer.paypal.com/)

Add keys to `.env.local`:
```env
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=your-stripe-key
NEXT_PUBLIC_RAZORPAY_KEY_ID=your-razorpay-key
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your-paypal-id
```

## Building for Production

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Google Cloud Run
- Azure Static Web Apps

## Features Checklist

- ✅ User authentication (Email/Password, Google)
- ✅ User input form with validation
- ✅ 2D floor plan generation (placeholder)
- ✅ 3D model generation with Three.js viewer
- ✅ 3D elevations (placeholder)
- ✅ AutoCAD/DWG export (placeholder)
- ✅ Dimensions summary
- ✅ User dashboard
- ✅ Admin dashboard
- ✅ Payment integration (placeholder)
- ✅ Multi-language support (English, Hindi)
- ✅ Responsive design
- ✅ SEO optimization

## Next Steps

1. Integrate actual AI/ML APIs for plan generation
2. Set up payment gateway webhooks
3. Add email notifications
4. Implement project saving to Firestore
5. Add more languages
6. Set up analytics
7. Add more admin features

## Support

For issues or questions, contact: support@houseplan.com

