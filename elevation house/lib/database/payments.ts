// Payment database operations

import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc,
  query, 
  where, 
  orderBy 
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { Payment, COLLECTIONS } from './schema';

/**
 * Create a new payment record
 */
export async function createPayment(
  paymentData: Omit<Payment, 'id' | 'createdAt'>
): Promise<string> {
  const paymentRef = doc(collection(db, COLLECTIONS.PAYMENTS));
  const now = new Date().toISOString();
  
  const payment: Payment = {
    id: paymentRef.id,
    ...paymentData,
    createdAt: now,
  };

  await setDoc(paymentRef, payment);
  return paymentRef.id;
}

/**
 * Get payment by ID
 */
export async function getPayment(paymentId: string): Promise<Payment | null> {
  const paymentRef = doc(db, COLLECTIONS.PAYMENTS, paymentId);
  const paymentSnap = await getDoc(paymentRef);
  
  if (paymentSnap.exists()) {
    return paymentSnap.data() as Payment;
  }
  return null;
}

/**
 * Get all payments for a user
 */
export async function getUserPayments(userId: string): Promise<Payment[]> {
  const q = query(
    collection(db, COLLECTIONS.PAYMENTS),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as Payment);
}

/**
 * Get all payments (admin only)
 */
export async function getAllPayments(): Promise<Payment[]> {
  const q = query(
    collection(db, COLLECTIONS.PAYMENTS),
    orderBy('createdAt', 'desc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as Payment);
}

/**
 * Update payment status
 */
export async function updatePaymentStatus(
  paymentId: string,
  status: Payment['status']
): Promise<void> {
  const paymentRef = doc(db, COLLECTIONS.PAYMENTS, paymentId);
  const updates: Partial<Payment> = {
    status,
  };
  
  if (status === 'completed') {
    updates.completedAt = new Date().toISOString();
  }
  
  await updateDoc(paymentRef, updates);
}

/**
 * Calculate total revenue
 */
export async function calculateRevenue(): Promise<number> {
  const payments = await getAllPayments();
  return payments
    .filter(p => p.status === 'completed')
    .reduce((total, p) => total + p.amount, 0);
}

