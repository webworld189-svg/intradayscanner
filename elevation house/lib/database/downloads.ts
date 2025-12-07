// Download tracking operations

import { 
  collection, 
  doc, 
  setDoc,
  getDocs, 
  query, 
  where, 
  orderBy 
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { Download, COLLECTIONS } from './schema';

/**
 * Record a download
 */
export async function recordDownload(
  downloadData: Omit<Download, 'id' | 'downloadedAt'>
): Promise<string> {
  const downloadRef = doc(collection(db, COLLECTIONS.DOWNLOADS));
  
  const download: Download = {
    id: downloadRef.id,
    ...downloadData,
    downloadedAt: new Date().toISOString(),
  };

  await setDoc(downloadRef, download);
  return downloadRef.id;
}

/**
 * Get user download history
 */
export async function getUserDownloads(userId: string): Promise<Download[]> {
  const q = query(
    collection(db, COLLECTIONS.DOWNLOADS),
    where('userId', '==', userId),
    orderBy('downloadedAt', 'desc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as Download);
}

/**
 * Get project downloads
 */
export async function getProjectDownloads(projectId: string): Promise<Download[]> {
  const q = query(
    collection(db, COLLECTIONS.DOWNLOADS),
    where('projectId', '==', projectId),
    orderBy('downloadedAt', 'desc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as Download);
}

/**
 * Get total download count
 */
export async function getTotalDownloads(): Promise<number> {
  const querySnapshot = await getDocs(collection(db, COLLECTIONS.DOWNLOADS));
  return querySnapshot.size;
}

