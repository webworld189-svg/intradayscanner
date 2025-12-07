'use client'

import Link from 'next/link'

interface NewsCardProps {
  news: {
    id: string
    title: string
    excerpt: string
    image?: string
    category: string
    date: string
    author?: string
  }
}

export default function NewsCard({ news }: NewsCardProps) {
  return (
    <Link href={`/news/${news.id}`}>
      <div className="glass rounded-xl overflow-hidden transition-all duration-300 h-full flex flex-col cursor-pointer">
        {/* Category Pill - Top Left */}
        <div className="p-4 pb-0">
          <span className="category-pill inline-block">
            {news.category}
          </span>
        </div>

        {/* Content */}
        <div className="p-4 pt-3 flex-1 flex flex-col">
          <h3 className="font-heading font-extrabold text-lg mb-3 text-text-white line-clamp-2 leading-tight">
            {news.title}
          </h3>
          <p className="font-body text-text-muted text-sm mb-4 line-clamp-2 flex-1 leading-relaxed">
            {news.excerpt}
          </p>
          
          {/* Footer - Time + Author */}
          <div className="flex items-center justify-between text-xs text-text-muted pt-2 border-t border-border-default">
            <span className="font-body">{news.date}</span>
            {news.author && (
              <span className="font-body">By {news.author}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
