'use client'

import GlassCard from './GlassCard'

interface ShareButtonsProps {
  matchId?: string
  teams?: string[]
  title?: string
  type?: 'match' | 'article'
}

export default function ShareButtons({ matchId, teams, title, type = 'match' }: ShareButtonsProps) {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const shareText = type === 'article' && title
    ? `Check out this article: ${title} on Cricket AI!`
    : teams && teams.length >= 2
    ? `Check out ${teams[0]} vs ${teams[1]} predictions on Cricket AI!`
    : title
    ? `Check out ${title} on Cricket AI!`
    : 'Check this out on Cricket AI!'

  const handleShare = async (platform: string) => {
    const url = encodeURIComponent(shareUrl)
    const text = encodeURIComponent(shareText)

    const shareLinks: { [key: string]: string } = {
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    }

    if (shareLinks[platform]) {
      window.open(shareLinks[platform], '_blank', 'width=600,height=400')
    }
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl)
    alert('Link copied to clipboard!')
  }

  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 gradient-text">
        📤 Share {type === 'article' ? 'Article' : 'Predictions'}
      </h3>
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => handleShare('twitter')}
          className="flex items-center space-x-2 glass border border-neon-blue/30 text-neon-blue px-4 py-2 rounded-lg hover:bg-neon-blue/10 transition-all duration-300"
        >
          <span>🐦</span>
          <span className="font-body font-semibold">Twitter</span>
        </button>
        <button
          onClick={() => handleShare('facebook')}
          className="flex items-center space-x-2 glass border border-neon-blue/30 text-neon-blue px-4 py-2 rounded-lg hover:bg-neon-blue/10 transition-all duration-300"
        >
          <span>📘</span>
          <span className="font-body font-semibold">Facebook</span>
        </button>
        <button
          onClick={() => handleShare('whatsapp')}
          className="flex items-center space-x-2 glass border border-neon-green/30 text-neon-green px-4 py-2 rounded-lg hover:bg-neon-green/10 transition-all duration-300"
        >
          <span>💬</span>
          <span className="font-body font-semibold">WhatsApp</span>
        </button>
        <button
          onClick={handleCopyLink}
          className="flex items-center space-x-2 glass border border-neon-purple/30 text-neon-purple px-4 py-2 rounded-lg hover:bg-neon-purple/10 transition-all duration-300"
        >
          <span>📋</span>
          <span className="font-body font-semibold">Copy Link</span>
        </button>
      </div>
    </GlassCard>
  )
}

