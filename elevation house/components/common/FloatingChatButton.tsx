'use client';

import Link from 'next/link';
import { FiMessageCircle } from 'react-icons/fi';

export default function FloatingChatButton() {
  return (
    <Link
      href="/chat"
      className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-primary-600 via-accent-purple to-accent-pink text-white rounded-full shadow-lg hover:shadow-xl transition flex items-center justify-center z-50 group transform hover:scale-110"
      title="Chat with AI Assistant"
    >
      <FiMessageCircle size={24} />
      <span className="absolute -top-2 -right-2 w-3 h-3 bg-gradient-to-r from-accent-green to-accent-cyan rounded-full border-2 border-white animate-pulse"></span>
    </Link>
  );
}

