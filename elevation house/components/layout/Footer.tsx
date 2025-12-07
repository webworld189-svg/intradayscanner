'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 via-accent-purple to-accent-pink rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="text-xl font-bold text-white">HousePlan</span>
            </div>
            <p className="text-sm">
              Professional house plan generator for creating stunning 2D floor plans and 3D models.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-accent-cyan transition transform hover:scale-125">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="hover:text-accent-cyan transition transform hover:scale-125">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="hover:text-accent-pink transition transform hover:scale-125">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="hover:text-accent-cyan transition transform hover:scale-125">
                <FiLinkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent-yellow transition">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/generator" className="hover:text-accent-yellow transition">
                  {t('nav.generator')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent-yellow transition">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-accent-yellow transition">
                  {t('nav.faq')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-accent-yellow transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-accent-yellow transition">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund" className="hover:text-accent-yellow transition">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-accent-yellow transition">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>Email: support@houseplan.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Design St, City, Country</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} HousePlan Generator. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

