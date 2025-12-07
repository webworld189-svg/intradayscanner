# Database Operations Quick Reference

## Projects

```typescript
import { 
  createProject, 
  getProject, 
  getUserProjects, 
  updateProject, 
  deleteProject,
  toggleFavorite,
  saveGeneratedFiles 
} from '@/lib/database';

// Create
const projectId = await createProject(userId, {
  name: 'My Project',
  formData: { /* ... */ },
  dimensions: { /* ... */ }
});

// Read
const project = await getProject(projectId);
const userProjects = await getUserProjects(userId);

// Update
await updateProject(projectId, { name: 'Updated Name' });
await toggleFavorite(projectId, true);
await saveGeneratedFiles(projectId, { floorPlan2D: { /* ... */ } });

// Delete
await deleteProject(projectId);
```

## Users

```typescript
import { 
  createUser, 
  getUser, 
  updateUser, 
  updateUserSubscription,
  getAllUsers 
} from '@/lib/database';

// Create
await createUser({ uid, name, email, role: 'user' });

// Read
const user = await getUser(userId);
const allUsers = await getAllUsers(); // Admin only

// Update
await updateUser(userId, { name: 'New Name' });
await updateUserSubscription(userId, {
  plan: 'premium',
  status: 'active',
  startDate: new Date().toISOString()
});
```

## Payments

```typescript
import { 
  createPayment, 
  getPayment, 
  getUserPayments, 
  getAllPayments,
  updatePaymentStatus,
  calculateRevenue 
} from '@/lib/database';

// Create
const paymentId = await createPayment({
  userId,
  amount: 29,
  currency: 'USD',
  plan: 'premium',
  period: 'monthly',
  paymentMethod: 'stripe',
  transactionId: 'txn_123',
  status: 'pending'
});

// Read
const payment = await getPayment(paymentId);
const userPayments = await getUserPayments(userId);
const allPayments = await getAllPayments(); // Admin only

// Update
await updatePaymentStatus(paymentId, 'completed');

// Calculate
const revenue = await calculateRevenue();
```

## Downloads

```typescript
import { 
  recordDownload, 
  getUserDownloads, 
  getProjectDownloads,
  getTotalDownloads 
} from '@/lib/database';

// Record
await recordDownload({
  userId,
  projectId,
  fileType: 'png',
  fileName: 'floor-plan.png',
  fileUrl: 'https://...'
});

// Read
const userDownloads = await getUserDownloads(userId);
const projectDownloads = await getProjectDownloads(projectId);
const total = await getTotalDownloads();
```

## Contact Messages

```typescript
import { 
  createContactMessage, 
  getAllContactMessages,
  updateMessageStatus 
} from '@/lib/database';

// Create
await createContactMessage({
  name: 'John Doe',
  email: 'john@example.com',
  subject: 'Question',
  message: 'Hello...'
});

// Read (Admin only)
const messages = await getAllContactMessages();

// Update
await updateMessageStatus(messageId, 'read');
await updateMessageStatus(messageId, 'replied');
```

## Newsletter

```typescript
import { 
  subscribeToNewsletter, 
  unsubscribeFromNewsletter,
  getAllSubscribers,
  getActiveSubscribersCount 
} from '@/lib/database';

// Subscribe
await subscribeToNewsletter('user@example.com');

// Unsubscribe
await unsubscribeFromNewsletter('user@example.com');

// Read (Admin only)
const subscribers = await getAllSubscribers();
const activeCount = await getActiveSubscribersCount();
```

## All Collections

```typescript
import { COLLECTIONS } from '@/lib/database/schema';

// Collection names:
COLLECTIONS.USERS
COLLECTIONS.PROJECTS
COLLECTIONS.PAYMENTS
COLLECTIONS.DOWNLOADS
COLLECTIONS.CONTACT_MESSAGES
COLLECTIONS.NEWSLETTER_SUBSCRIBERS
COLLECTIONS.TESTIMONIALS
COLLECTIONS.BLOG_POSTS
COLLECTIONS.FAQS
COLLECTIONS.TEMPLATES
```

