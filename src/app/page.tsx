import Link from 'next/link'
import { Link2, BarChart3, Zap, Shield } from 'lucide-react'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0f0f13]">
      {/* Nav */}
      <nav className="border-b border-white/10 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg">
            <Link2 className="text-violet-400" size={22} />
            <span className="text-white">Link<span className="text-violet-400">Vault</span></span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-white/70 hover:text-white transition-colors px-4 py-2">
              Log in
            </Link>
            <Link href="/signup" className="text-sm bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-lg transition-colors font-medium">
              Get started free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-3xl mx-auto text-center px-6 pt-24 pb-16">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 text-sm text-violet-400 mb-8">
          <Zap size={14} />
          Free · No credit card · Instant setup
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Shorten links.<br />
          <span className="text-violet-400">Track every click.</span>
        </h1>
        <p className="text-lg text-white/60 mb-10 max-w-xl mx-auto">
          Turn long URLs into clean short links. Share them anywhere and watch the clicks roll in — all from your personal dashboard.
        </p>
        <Link href="/signup" className="inline-block bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors">
          Create your first link →
        </Link>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-16 grid sm:grid-cols-3 gap-6">
        {[
          { icon: Link2, title: 'Short links instantly', desc: 'Paste any URL and get a clean short link in one click.' },
          { icon: BarChart3, title: 'Click analytics', desc: 'See exactly how many times each link has been clicked.' },
          { icon: Shield, title: 'Your links, private', desc: 'Sign in to manage your links — only you can see them.' },
        ].map((f) => (
          <div key={f.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-violet-500/30 transition-colors">
            <f.icon className="text-violet-400 mb-4" size={24} />
            <h3 className="font-semibold text-white mb-2">{f.title}</h3>
            <p className="text-sm text-white/55 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-white/40">
        Built by Disha Bisht · bishtdisha9779@gmail.com
      </footer>
    </main>
  )
}
