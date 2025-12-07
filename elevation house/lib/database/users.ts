// User database operations

import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  getDocs,
  collection,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { User, COLLECTIONS } from './schema';

/**
 * Create a new user document
 */
export async function createUser(userData: Omit<User, 'uid'> & { uid: string }): Promise<void> {
  const userRef = doc(db, COLLECTIONS.USERS, userData.uid);
  const now = new Date().toISOString();
  
  const user: User = {
    ...userData,
    createdAt: now,
    updatedAt: now,
  };

  await setDoc(userRef, user);
}

/**
 * Get user by ID
 */
export async function getUser(userId: string): Promise<User | null> {
  const userRef = doc(db, COLLECTIONS.USERS, userId);
  const userSnap = await getDoc(userRef);
  
  if (userSnap.exists()) {
    return userSnap.data() as User;
  }
  return null;
}

/**
 * Update user
 */
export async function updateUser(
  userId: string,
  updates: Partial<User>
): Promise<void> {
  const userRef = doc(db, COLLECTIONS.USERS, userId);
  await updateDoc(userRef, {
    ...updates,
    updatedAt: new Date().toISOString(),
  });
}

/**
 * Update user subscription
 */
export async function updateUserSubscription(
  userId: string,
  subscription: User['subscription']
): Promise<void> {
  await updateUser(userId, { subscription });
}

/**
 * Get all users (admin only)
 */
export async function getAllUsers(): Promise<User[]> {
  const q = query(collection(db, COLLECTIONS.USERS));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as User);
}

/**
 * Update last login
 */
export async function updateLastLogin(userId: string): Promise<void> {
  await updateUser(userId, { lastLogin: new Date().toISOString() });
}

