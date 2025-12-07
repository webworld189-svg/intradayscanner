// Contact message operations

import { 
  collection, 
  doc, 
  setDoc,
  getDocs, 
  updateDoc,
  query, 
  orderBy 
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { ContactMessage, COLLECTIONS } from './schema';

/**
 * Create a contact message
 */
export async function createContactMessage(
  messageData: Omit<ContactMessage, 'id' | 'status' | 'createdAt'>
): Promise<string> {
  const messageRef = doc(collection(db, COLLECTIONS.CONTACT_MESSAGES));
  
  const message: ContactMessage = {
    id: messageRef.id,
    ...messageData,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  await setDoc(messageRef, message);
  return messageRef.id;
}

/**
 * Get all contact messages (admin only)
 */
export async function getAllContactMessages(): Promise<ContactMessage[]> {
  const q = query(
    collection(db, COLLECTIONS.CONTACT_MESSAGES),
    orderBy('createdAt', 'desc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as ContactMessage);
}

/**
 * Update message status
 */
export async function updateMessageStatus(
  messageId: string,
  status: ContactMessage['status']
): Promise<void> {
  const messageRef = doc(db, COLLECTIONS.CONTACT_MESSAGES, messageId);
  const updates: Partial<ContactMessage> = { status };
  
  if (status === 'replied') {
    updates.repliedAt = new Date().toISOString();
  }
  
  await updateDoc(messageRef, updates);
}

