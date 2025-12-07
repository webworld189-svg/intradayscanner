# 2D & 3D House Plan Generator Web App

A premium, professional web application for generating 2D floor plans, 3D models, and elevations for house designs.

## Features

- **User Input Form**: Comprehensive form with validation for all house specifications
- **2D Floor Plan Generation**: High-resolution 2D floor plans with dimensions
- **3D Model Generation**: Interactive 3D models with Three.js viewer
- **3D Elevations**: Front, back, left, right elevation views
- **AutoCAD/DWG Export**: Professional CAD file generation
- **User Management**: Registration, login, dashboard, saved projects
- **Payment Integration**: Stripe/Razorpay/PayPal support
- **Admin Dashboard**: Complete admin panel for managing users, projects, and content
- **Multi-language Support**: English, Hindi, and more
- **Responsive Design**: Mobile-first, fully responsive

## Technology Stack

- **Frontend**: Next.js 14, React, TailwindCSS
- **Backend**: Firebase (Auth, Firestore, Storage)
- **3D Rendering**: Three.js, React Three Fiber
- **Forms**: React Hook Form, Zod validation
- **Internationalization**: i18next

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up Firebase:
   - Create a Firebase project
   - Enable Authentication (Email/Password & Google)
   - Create Firestore database
   - Copy your Firebase config to `.env.local` file

3. Create `.env.local` file in root directory:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Placeholders

The app includes placeholder functions for:
- `API_2D_FLOORPLAN_GENERATOR`
- `API_3D_MODEL_GENERATOR`
- `API_3D_ELEVATION_GENERATOR`
- `API_AUTOCAD_EXPORT`
- `API_PAYMENT_GATEWAY`

Replace these with your actual API endpoints when ready.

## License

MIT

