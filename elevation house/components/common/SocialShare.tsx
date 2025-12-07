'use client';

import { FiShare2, FiFacebook, FiTwitter, FiLinkedin, FiMail, FiLink } from 'react-icons/fi';
import toast from 'react-hot-toast';

interface Props {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
}

export default function SocialShare({ title = 'My House Plan', description, url, image }: Props) {
  const shareUrl = url || window.location.href;
  const shareText = description || `Check out my house plan: ${title}`;

  const handleShare = (platform: string) => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedText = encodeURIComponent(shareText);

    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, '_blank');
        break;
      case 'email':
        window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodedText}%20${encodedUrl}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(shareUrl);
        toast.success('Link copied to clipboard!');
        break;
    }
  };

  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm text-gray-600 mr-2">Share:</span>
      <button
        onClick={() => handleShare('facebook')}
        className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        title="Share on Facebook"
      >
        <FiFacebook size={18} />
      </button>
      <button
        onClick={() => handleShare('twitter')}
        className="p-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition"
        title="Share on Twitter"
      >
        <FiTwitter size={18} />
      </button>
      <button
        onClick={() => handleShare('linkedin')}
        className="p-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition"
        title="Share on LinkedIn"
      >
        <FiLinkedin size={18} />
      </button>
      <button
        onClick={() => handleShare('email')}
        className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
        title="Share via Email"
      >
        <FiMail size={18} />
      </button>
      <button
        onClick={() => handleShare('copy')}
        className="p-2 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-110"
        title="Copy Link"
      >
        <FiLink size={18} />
      </button>
    </div>
  );
}

