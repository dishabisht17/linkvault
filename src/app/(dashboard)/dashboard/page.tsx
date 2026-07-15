import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import CreateLinkForm from '@/components/ui/CreateLinkForm'
import LinkCard from '@/components/ui/LinkCard'
import { BarChart3, Link2, MousePointerClick } from 'lucide-react'

export default async function DashboardPage() {
  const session = await getSession()
  if (!session) return null

  const links = await db.link.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { clickEvents: true } } },
  })

  const totalClicks = links.reduce((sum, l) => sum + l.clicks, 0)

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">
          Welcome back{session.name ? `, ${session.name.split(' ')[0]}` : ''}! 👋
        </h1>
        <p className="text-white/50 text-sm">Manage your short links and track their performance.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        {[
          { icon: Link2, label: 'Total links', value: links.length },
          { icon: MousePointerClick, label: 'Total clicks', value: totalClicks },
          { icon: BarChart3, label: 'Avg clicks/link', value: links.length ? Math.round(totalClicks / links.length) : 0 },
        ].map((stat) => (
          <div key={stat.label} className="bg-white/5 border border-white/10 rounded-xl p-4">
            <stat.icon size={18} className="text-violet-400 mb-2" />
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-white/50 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Create link form */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
        <h2 className="font-semibold text-white mb-4">Shorten a new link</h2>
        <CreateLinkForm />
      </div>

      {/* Links list */}
      <div>
        <h2 className="font-semibold text-white mb-4">Your links ({links.length})</h2>
        {links.length === 0 ? (
          <div className="text-center py-16 bg-white/5 border border-white/10 rounded-2xl">
            <Link2 size={32} className="text-white/20 mx-auto mb-3" />
            <p className="text-white/50 text-sm">No links yet — create your first one above!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {links.map((link) => (
              <LinkCard key={link.id} link={link} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
