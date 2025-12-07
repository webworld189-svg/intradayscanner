'use client';

import ChatBox from '@/components/chat/ChatBox';

export default function ChatPage() {
  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-gray-800 mb-2">AI Chat Assistant</h1>
          <p className="text-gray-600">Upload a photo and answer questions to generate your 2D/3D plans</p>
        </div>
        <ChatBox />
      </div>
    </div>
  );
}

