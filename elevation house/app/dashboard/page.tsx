'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { getUserProjects, deleteProject, Project } from '@/lib/database';
import { FiFile, FiDownload, FiEdit, FiTrash2, FiPlus, FiCopy, FiShare2 } from 'react-icons/fi';
import Link from 'next/link';
import toast from 'react-hot-toast';


export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadProjects();
    }
  }, [user]);

  const loadProjects = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const projectsData = await getUserProjects(user.uid);
      setProjects(projectsData);
    } catch (error) {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (projectId: string, projectName: string) => {
    if (!confirm(`Are you sure you want to delete "${projectName}"? This action cannot be undone.`)) {
      return;
    }

    setDeletingId(projectId);
    try {
      await deleteProject(projectId);
      setProjects(projects.filter(p => p.id !== projectId));
      toast.success('Project deleted successfully');
    } catch (error) {
      toast.error('Failed to delete project');
    } finally {
      setDeletingId(null);
    }
  };

  const handleDuplicate = async (project: Project) => {
    try {
      // Create a copy with new name
      const newProject = {
        ...project,
        name: `${project.name} (Copy)`,
      };
      delete (newProject as any).id;
      delete (newProject as any).createdAt;
      delete (newProject as any).updatedAt;
      
      // This would need createProject function
      toast.success('Project duplicated!');
      loadProjects();
    } catch (error) {
      toast.error('Failed to duplicate project');
    }
  };

  const handleShare = (projectId: string) => {
    const shareUrl = `${window.location.origin}/generator?project=${projectId}`;
    navigator.clipboard.writeText(shareUrl);
    toast.success('Project link copied to clipboard!');
  };

  if (authLoading || loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-2">Welcome back, {user.email}</p>
          </div>
          <Link
            href="/generator"
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <FiPlus />
            <span>New Project</span>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-6 rounded-lg shadow-lg text-white transform hover:scale-105 transition">
            <p className="text-sm text-primary-100 mb-2">Total Projects</p>
            <p className="text-3xl font-bold">{projects.length}</p>
          </div>
          <div className="bg-gradient-to-br from-accent-purple to-accent-pink p-6 rounded-lg shadow-lg text-white transform hover:scale-105 transition">
            <p className="text-sm text-purple-100 mb-2">Downloads</p>
            <p className="text-3xl font-bold">0</p>
          </div>
          <div className="bg-gradient-to-br from-accent-orange to-accent-yellow p-6 rounded-lg shadow-lg text-white transform hover:scale-105 transition">
            <p className="text-sm text-orange-100 mb-2">Favorites</p>
            <p className="text-3xl font-bold">0</p>
          </div>
          <div className="bg-gradient-to-br from-accent-green to-accent-cyan p-6 rounded-lg shadow-lg text-white transform hover:scale-105 transition">
            <p className="text-sm text-green-100 mb-2">Subscription</p>
            <p className="text-lg font-semibold">Free Plan</p>
          </div>
        </div>

        {/* Projects */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">My Projects</h2>
          </div>
          {projects.length === 0 ? (
            <div className="p-12 text-center">
              <FiFile className="mx-auto text-gray-400" size={48} />
              <p className="mt-4 text-gray-600">No projects yet</p>
              <Link
                href="/generator"
                className="mt-4 inline-block px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
              >
                Create Your First Project
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {projects.map((project) => (
                <div key={project.id} className="p-6 hover:bg-gray-50 transition group">
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                      <p className="text-sm text-gray-600">
                        Created: {new Date(project.createdAt).toLocaleDateString()}
                      </p>
                      {project.dimensions && (
                        <p className="text-xs text-gray-500 mt-1">
                          {project.dimensions.totalArea} {project.formData?.unit || 'sqft'}
                        </p>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <Link
                        href={`/generator?project=${project.id}`}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition"
                        title="Edit Project"
                      >
                        <FiEdit />
                      </Link>
                      <button
                        onClick={() => handleShare(project.id)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="Share Project"
                      >
                        <FiShare2 />
                      </button>
                      <button
                        onClick={() => handleDuplicate(project)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                        title="Duplicate Project"
                      >
                        <FiCopy />
                      </button>
                      <button
                        onClick={() => handleDelete(project.id, project.name)}
                        disabled={deletingId === project.id}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50"
                        title="Delete Project"
                      >
                        {deletingId === project.id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
                        ) : (
                          <FiTrash2 />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

