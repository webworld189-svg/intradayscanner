'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { FiUsers, FiDollarSign, FiFile, FiBarChart2, FiSettings } from 'react-icons/fi';

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    users: 0,
    projects: 0,
    revenue: 0,
    downloads: 0,
  });


  useEffect(() => {
    if (user?.role === 'admin') {
      loadStats();
    }
  }, [user]);

  const loadStats = async () => {
    try {
      const usersSnapshot = await getDocs(collection(db, 'users'));
      const projectsSnapshot = await getDocs(collection(db, 'projects'));
      
      setStats({
        users: usersSnapshot.size,
        projects: projectsSnapshot.size,
        revenue: 0, // TODO: Calculate from payments
        downloads: 0, // TODO: Calculate from downloads
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };


  const menuItems = [
    { icon: FiUsers, label: 'Users', href: '/admin/users' },
    { icon: FiFile, label: 'Projects', href: '/admin/projects' },
    { icon: FiDollarSign, label: 'Payments', href: '/admin/payments' },
    { icon: FiBarChart2, label: 'Analytics', href: '/admin/analytics' },
    { icon: FiSettings, label: 'Settings', href: '/admin/settings' },
  ];

  return (
    <ProtectedRoute requireAdmin>
      <div className="pt-16 min-h-screen bg-gradient-to-br from-primary-50 via-accent-purple/5 to-accent-pink/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-6 rounded-lg shadow-lg text-white transform hover:scale-105 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-primary-100 mb-2">Total Users</p>
                <p className="text-3xl font-bold">{stats.users}</p>
              </div>
              <FiUsers className="text-white" size={32} />
            </div>
          </div>
          <div className="bg-gradient-to-br from-accent-purple to-accent-pink p-6 rounded-lg shadow-lg text-white transform hover:scale-105 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-100 mb-2">Total Projects</p>
                <p className="text-3xl font-bold">{stats.projects}</p>
              </div>
              <FiFile className="text-white" size={32} />
            </div>
          </div>
          <div className="bg-gradient-to-br from-accent-orange to-accent-yellow p-6 rounded-lg shadow-lg text-white transform hover:scale-105 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-100 mb-2">Revenue</p>
                <p className="text-3xl font-bold">${stats.revenue}</p>
              </div>
              <FiDollarSign className="text-white" size={32} />
            </div>
          </div>
          <div className="bg-gradient-to-br from-accent-green to-accent-cyan p-6 rounded-lg shadow-lg text-white transform hover:scale-105 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-100 mb-2">Downloads</p>
                <p className="text-3xl font-bold">{stats.downloads}</p>
              </div>
              <FiBarChart2 className="text-white" size={32} />
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {menuItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-xl transition transform hover:scale-105 flex items-center space-x-4 border-2 border-gray-200 hover:border-primary-400"
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center shadow-md ${
                index === 0 ? 'bg-gradient-to-br from-primary-500 to-primary-700' :
                index === 1 ? 'bg-gradient-to-br from-accent-purple to-accent-pink' :
                index === 2 ? 'bg-gradient-to-br from-accent-orange to-accent-yellow' :
                index === 3 ? 'bg-gradient-to-br from-accent-cyan to-accent-green' :
                'bg-gradient-to-br from-primary-600 to-accent-purple'
              }`}>
                <item.icon className="text-white" size={24} />
              </div>
              <span className="text-lg font-semibold text-gray-900">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
      </div>
    </ProtectedRoute>
  );
}

