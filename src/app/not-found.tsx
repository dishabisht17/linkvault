import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0f0f13] flex items-center justify-center px-6">
      <div className="text-center">
        <p className="text-6xl font-extrabold text-violet-400 mb-4">404</p>
        <h1 className="text-2xl font-bold text-white mb-2">Link not found</h1>
        <p className="text-white/50 text-sm mb-8">This short link doesn't exist or has been deleted.</p>
        <Link href="/" className="bg-violet-600 hover:bg-violet-500 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm">
          Go to LinkVault
        </Link>
      </div>
    </div>
  )
}
