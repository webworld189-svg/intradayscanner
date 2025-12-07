'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useTranslation } from 'react-i18next';
import { FiMenu, FiX, FiUser, FiLogOut } from 'react-icons/fi';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-lg border-b-2 border-primary-600' : 'bg-gradient-to-r from-primary-800 via-primary-700 to-primary-800 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 via-accent-purple to-accent-pink rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">H</span>
            </div>
            <span className={`text-xl font-bold ${scrolled ? 'text-gray-900' : 'text-white'}`}>HousePlan</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className={`font-medium transition hover:scale-105 ${scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-accent-yellow'}`}>
              {t('nav.home')}
            </Link>
            <Link href="/generator" className={`font-medium transition hover:scale-105 ${scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-accent-yellow'}`}>
              {t('nav.generator')}
            </Link>
            <Link href="/about" className={`font-medium transition hover:scale-105 ${scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-accent-yellow'}`}>
              {t('nav.about')}
            </Link>
            <Link href="/faq" className={`font-medium transition hover:scale-105 ${scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-accent-yellow'}`}>
              {t('nav.faq')}
            </Link>
            <Link href="/contact" className={`font-medium transition hover:scale-105 ${scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-accent-yellow'}`}>
              {t('nav.contact')}
            </Link>
            <Link href="/pricing" className={`font-medium transition hover:scale-105 ${scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-accent-yellow'}`}>
              Pricing
            </Link>
            <Link href="/photo-to-elevation" className={`font-medium transition hover:scale-105 ${scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-accent-yellow'}`}>
              Photo to 3D
            </Link>
            <Link href="/chat" className={`font-medium transition hover:scale-105 ${scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-accent-yellow'}`}>
              AI Chat
            </Link>
            <Link href="/templates" className={`font-medium transition hover:scale-105 ${scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-accent-yellow'}`}>
              Templates
            </Link>
            <Link href="/help" className={`font-medium transition hover:scale-105 ${scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-accent-yellow'}`}>
              Help
            </Link>
            
            {user ? (
              <>
                <Link href="/profile" className="text-gray-700 hover:text-primary-600 transition">
                  Profile
                </Link>
                <Link href="/downloads" className="text-gray-700 hover:text-primary-600 transition">
                  Downloads
                </Link>
              </>
            ) : null}
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link 
                  href="/dashboard" 
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition"
                >
                  <FiUser />
                  <span>{t('nav.dashboard')}</span>
                </Link>
                {user.role === 'admin' && (
                  <Link 
                    href="/admin" 
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                  >
                    {t('nav.admin')}
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition"
                >
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link 
                  href="/login" 
                  className="text-gray-700 hover:text-primary-600 transition"
                >
                  {t('nav.login')}
                </Link>
                <Link 
                  href="/register" 
                  className={`px-4 py-2 rounded-lg font-medium transition shadow-lg hover:shadow-xl ${
                    scrolled 
                      ? 'bg-gradient-to-r from-primary-600 to-accent-purple text-white hover:from-primary-700 hover:to-accent-purple/90' 
                      : 'bg-white text-primary-700 hover:bg-accent-yellow hover:text-white'
                  }`}
                >
                  {t('nav.register')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-4">
            <Link href="/" className="block text-gray-700 hover:text-primary-600">
              {t('nav.home')}
            </Link>
            <Link href="/generator" className="block text-gray-700 hover:text-primary-600">
              {t('nav.generator')}
            </Link>
            <Link href="/about" className="block text-gray-700 hover:text-primary-600">
              {t('nav.about')}
            </Link>
            <Link href="/faq" className="block text-gray-700 hover:text-primary-600">
              {t('nav.faq')}
            </Link>
            <Link href="/contact" className="block text-gray-700 hover:text-primary-600">
              {t('nav.contact')}
            </Link>
            <Link href="/photo-to-elevation" className="block text-gray-700 hover:text-primary-600">
              Photo to 3D
            </Link>
            <Link href="/chat" className="block text-gray-700 hover:text-primary-600">
              AI Chat
            </Link>
            <Link href="/templates" className="block text-gray-700 hover:text-primary-600">
              Templates
            </Link>
            <Link href="/help" className="block text-gray-700 hover:text-primary-600">
              Help
            </Link>
            {user ? (
              <>
                <Link href="/profile" className="block text-gray-700 hover:text-primary-600">
                  Profile
                </Link>
                <Link href="/downloads" className="block text-gray-700 hover:text-primary-600">
                  Downloads
                </Link>
              </>
            ) : null}
            {user ? (
              <>
                <Link href="/dashboard" className="block text-gray-700 hover:text-primary-600">
                  {t('nav.dashboard')}
                </Link>
                {user.role === 'admin' && (
                  <Link href="/admin" className="block text-gray-700 hover:text-primary-600">
                    {t('nav.admin')}
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="block text-gray-700 hover:text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="block text-gray-700 hover:text-primary-600">
                  {t('nav.login')}
                </Link>
                <Link href="/register" className="block px-4 py-2 bg-primary-600 text-white rounded-lg text-center">
                  {t('nav.register')}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

