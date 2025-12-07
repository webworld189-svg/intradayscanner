// Project database operations

import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { Project, COLLECTIONS } from './schema';

/**
 * Create a new project
 */
export async function createProject(
  userId: string,
  projectData: Omit<Project, 'id' | 'userId' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const projectRef = doc(collection(db, COLLECTIONS.PROJECTS));
  const now = new Date().toISOString();
  
  const project: Project = {
    id: projectRef.id,
    userId,
    ...projectData,
    createdAt: now,
    updatedAt: now,
  };

  await setDoc(projectRef, project);
  return projectRef.id;
}

/**
 * Get a project by ID
 */
export async function getProject(projectId: string): Promise<Project | null> {
  const projectRef = doc(db, COLLECTIONS.PROJECTS, projectId);
  const projectSnap = await getDoc(projectRef);
  
  if (projectSnap.exists()) {
    return projectSnap.data() as Project;
  }
  return null;
}

/**
 * Get all projects for a user
 */
export async function getUserProjects(userId: string): Promise<Project[]> {
  const q = query(
    collection(db, COLLECTIONS.PROJECTS),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as Project);
}

/**
 * Update a project
 */
export async function updateProject(
  projectId: string,
  updates: Partial<Project>
): Promise<void> {
  const projectRef = doc(db, COLLECTIONS.PROJECTS, projectId);
  await updateDoc(projectRef, {
    ...updates,
    updatedAt: new Date().toISOString(),
  });
}

/**
 * Delete a project
 */
export async function deleteProject(projectId: string): Promise<void> {
  const projectRef = doc(db, COLLECTIONS.PROJECTS, projectId);
  await deleteDoc(projectRef);
}

/**
 * Toggle favorite status
 */
export async function toggleFavorite(projectId: string, isFavorite: boolean): Promise<void> {
  await updateProject(projectId, { isFavorite });
}

/**
 * Save generated files to project
 */
export async function saveGeneratedFiles(
  projectId: string,
  files: Project['generatedFiles']
): Promise<void> {
  await updateProject(projectId, { generatedFiles: files });
}

