import Link from 'next/link'
import { Link2 } from 'lucide-react'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0f0f13] flex flex-col">
      <nav className="px-6 py-4 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg w-fit">
          <Link2 className="text-violet-400" size={20} />
          <span className="text-white">Link<span className="text-violet-400">Vault</span></span>
        </Link>
      </nav>
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        {children}
      </div>
    </div>
  )
}
