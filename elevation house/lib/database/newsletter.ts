// Newsletter subscriber operations

import { 
  collection, 
  doc, 
  getDoc,
  setDoc,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { NewsletterSubscriber, COLLECTIONS } from './schema';

/**
 * Subscribe to newsletter
 */
export async function subscribeToNewsletter(email: string): Promise<string> {
  // Check if already subscribed
  const q = query(
    collection(db, COLLECTIONS.NEWSLETTER_SUBSCRIBERS),
    where('email', '==', email)
  );
  const existing = await getDocs(q);
  
  if (!existing.empty) {
    // Update existing subscription
    const docRef = existing.docs[0].ref;
    await setDoc(docRef, {
      email,
      isActive: true,
      subscribedAt: new Date().toISOString(),
    }, { merge: true });
    return existing.docs[0].id;
  }
  
  // Create new subscription
  const subscriberRef = doc(collection(db, COLLECTIONS.NEWSLETTER_SUBSCRIBERS));
  const subscriber: NewsletterSubscriber = {
    id: subscriberRef.id,
    email,
    isActive: true,
    subscribedAt: new Date().toISOString(),
  };
  
  await setDoc(subscriberRef, subscriber);
  return subscriberRef.id;
}

/**
 * Unsubscribe from newsletter
 */
export async function unsubscribeFromNewsletter(email: string): Promise<void> {
  const q = query(
    collection(db, COLLECTIONS.NEWSLETTER_SUBSCRIBERS),
    where('email', '==', email)
  );
  const existing = await getDocs(q);
  
  if (!existing.empty) {
    const docRef = existing.docs[0].ref;
    await setDoc(docRef, { isActive: false }, { merge: true });
  }
}

/**
 * Get all subscribers (admin only)
 */
export async function getAllSubscribers(): Promise<NewsletterSubscriber[]> {
  const querySnapshot = await getDocs(collection(db, COLLECTIONS.NEWSLETTER_SUBSCRIBERS));
  return querySnapshot.docs.map(doc => doc.data() as NewsletterSubscriber);
}

/**
 * Get active subscribers count
 */
export async function getActiveSubscribersCount(): Promise<number> {
  const q = query(
    collection(db, COLLECTIONS.NEWSLETTER_SUBSCRIBERS),
    where('isActive', '==', true)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.size;
}

