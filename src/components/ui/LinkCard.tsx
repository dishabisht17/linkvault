'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Copy, Check, Trash2, MousePointerClick, ExternalLink } from 'lucide-react'

interface LinkCardProps {
  link: {
    id: string
    slug: string
    url: string
    title: string | null
    clicks: number
    createdAt: Date
    _count: { clickEvents: number }
  }
}

export default function LinkCard({ link }: LinkCardProps) {
  const router = useRouter()
  const [copied, setCopied] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || ''
  const shortUrl = `${appUrl}/${link.slug}`

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shortUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDelete = async () => {
    if (!confirm('Delete this link? This cannot be undone.')) return
    setDeleting(true)
    try {
      await fetch(`/api/links/${link.id}`, { method: 'DELETE' })
      router.refresh()
    } catch {
      setDeleting(false)
    }
  }

  return (
    <div className="bg-white/5 border border-white/10 hover:border-violet-500/30 rounded-xl p-4 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {link.title && (
            <p className="font-medium text-white text-sm mb-1">{link.title}</p>
          )}
          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-400 hover:text-violet-300 font-mono text-sm flex items-center gap-1"
          >
            {shortUrl.replace('https://', '')}
            <ExternalLink size={12} />
          </a>
          <p className="text-xs text-white/40 mt-1 truncate">{link.url}</p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="flex items-center gap-1 text-xs text-white/50 bg-white/5 rounded-lg px-2.5 py-1.5">
            <MousePointerClick size={13} className="text-violet-400" />
            {link.clicks}
          </div>
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/60 hover:text-white"
            title="Copy short link"
          >
            {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors text-white/60 hover:text-red-400 disabled:opacity-40"
            title="Delete link"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
