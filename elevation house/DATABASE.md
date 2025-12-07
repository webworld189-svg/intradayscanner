# Database Documentation

## Firestore Collections Structure

### 1. `users` Collection
Stores user account information and subscription details.

```typescript
{
  uid: string;                    // Firebase Auth UID
  name: string;
  email: string;
  role: 'user' | 'admin';
  subscription?: {
    plan: 'free' | 'premium' | 'professional';
    status: 'active' | 'cancelled' | 'expired';
    startDate: string;
    endDate?: string;
    paymentMethod?: 'stripe' | 'razorpay' | 'paypal';
  };
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
}
```

**Indexes Required:**
- `email` (for user lookup)

---

### 2. `projects` Collection
Stores user-generated house plan projects.

```typescript
{
  id: string;                     // Auto-generated
  userId: string;                 // Reference to users.uid
  name: string;
  formData: {
    plotSize: number;
    unit: 'sqft' | 'sqm';
    floors: number;
    bedrooms: number;
    bathrooms: number;
    // ... all form fields
  };
  generatedFiles?: {
    floorPlan2D?: { imageUrl, pdfUrl, generatedAt };
    model3D?: { modelUrl, format, previewImages, generatedAt };
    elevations?: { front, back, left, right, pdf, generatedAt };
    autocad?: { dwgUrl, dxfUrl, generatedAt };
  };
  dimensions?: {
    rooms: Array<{ type, length, width, area }>;
    totalArea: number;
    perFloorArea: number;
    totalFloors: number;
  };
  isFavorite?: boolean;
  createdAt: string;
  updatedAt: string;
}
```

**Indexes Required:**
- `userId` + `createdAt` (for user projects list)
- `userId` + `isFavorite` (for favorites)

---

### 3. `payments` Collection
Stores payment and subscription records.

```typescript
{
  id: string;
  userId: string;
  amount: number;
  currency: string;
  plan: 'premium' | 'professional';
  period: 'monthly' | 'yearly';
  paymentMethod: 'stripe' | 'razorpay' | 'paypal';
  transactionId: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  createdAt: string;
  completedAt?: string;
}
```

**Indexes Required:**
- `userId` + `createdAt` (for user payment history)
- `status` + `createdAt` (for admin payment management)

---

### 4. `downloads` Collection
Tracks all file downloads.

```typescript
{
  id: string;
  userId: string;
  projectId: string;
  fileType: 'png' | 'pdf' | 'dwg' | 'dxf' | 'obj' | 'fbx' | 'gltf';
  fileName: string;
  fileUrl: string;
  downloadedAt: string;
}
```

**Indexes Required:**
- `userId` + `downloadedAt` (for user download history)
- `projectId` + `downloadedAt` (for project downloads)

---

### 5. `contactMessages` Collection
Stores contact form submissions.

```typescript
{
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied';
  createdAt: string;
  repliedAt?: string;
}
```

**Indexes Required:**
- `status` + `createdAt` (for admin message management)

---

### 6. `newsletterSubscribers` Collection
Stores newsletter subscription data.

```typescript
{
  id: string;
  email: string;
  subscribedAt: string;
  isActive: boolean;
}
```

**Indexes Required:**
- `email` (for duplicate check)
- `isActive` (for active subscribers)

---

### 7. `testimonials` Collection
Stores user testimonials/reviews.

```typescript
{
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  imageUrl?: string;
  isApproved: boolean;
  createdAt: string;
}
```

**Indexes Required:**
- `isApproved` + `createdAt` (for approved testimonials)

---

### 8. `blogPosts` Collection
Stores blog/news articles.

```typescript
{
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  author: string;
  imageUrl?: string;
  tags: string[];
  isPublished: boolean;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}
```

**Indexes Required:**
- `isPublished` + `publishedAt` (for published posts)
- `slug` (for URL lookup)

---

### 9. `faqs` Collection
Stores frequently asked questions.

```typescript
{
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
```

**Indexes Required:**
- `isActive` + `order` (for active FAQs display)
- `category` + `order` (for categorized FAQs)

---

### 10. `templates` Collection
Stores pre-built house plan templates.

```typescript
{
  id: string;
  name: string;
  description: string;
  category: string;
  formData: Project['formData'];
  previewImage: string;
  isPremium: boolean;
  createdAt: string;
  updatedAt: string;
}
```

**Indexes Required:**
- `category` + `isPremium` (for template filtering)

---

## Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      allow read: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Users can read/write their own projects
    match /projects/{projectId} {
      allow read, write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         request.resource.data.userId == request.auth.uid);
      allow read: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Users can read their own payments
    match /payments/{paymentId} {
      allow read: if request.auth != null && 
        resource.data.userId == request.auth.uid;
      allow read, write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Users can read their own downloads
    match /downloads/{downloadId} {
      allow read: if request.auth != null && 
        resource.data.userId == request.auth.uid;
      allow read, write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Anyone can create contact messages
    match /contactMessages/{messageId} {
      allow create: if true;
      allow read, write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Anyone can subscribe to newsletter
    match /newsletterSubscribers/{subscriberId} {
      allow create: if true;
      allow read, write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Public read for approved testimonials
    match /testimonials/{testimonialId} {
      allow read: if resource.data.isApproved == true;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Public read for published blog posts
    match /blogPosts/{postId} {
      allow read: if resource.data.isPublished == true;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Public read for active FAQs
    match /faqs/{faqId} {
      allow read: if resource.data.isActive == true;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Public read for templates
    match /templates/{templateId} {
      allow read: if true;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Admin-only collections
    match /admin/{document=**} {
      allow read, write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

## Database Functions

All database operations are available in `lib/database/`:

- `projects.ts` - Project CRUD operations
- `users.ts` - User management
- `payments.ts` - Payment tracking
- `downloads.ts` - Download history
- `contact.ts` - Contact messages
- `newsletter.ts` - Newsletter subscriptions

## Usage Example

```typescript
import { createProject, getUserProjects } from '@/lib/database';

// Create a project
const projectId = await createProject(userId, {
  name: 'My Dream Home',
  formData: { /* ... */ },
});

// Get user projects
const projects = await getUserProjects(userId);
```

## Seeding Database

Run the seed script to populate initial data:

```bash
npx ts-node scripts/seed-database.ts
```

This will create sample FAQs, testimonials, and templates.

