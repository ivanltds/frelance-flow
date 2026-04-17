import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import TerminalPrompt from '@/components/TerminalPrompt'
import SyncReposButton from '@/components/SyncReposButton'

export default async function Dashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  /* if (!user) {
    redirect('/')
  } */

  return (
    <div className="min-h-screen bg-[#282c34] text-[#abb2bf]">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-6 py-3 bg-[#21252b] border-b border-[#3e4451]">
        <div className="flex items-center gap-4">
          <span className="text-white font-bold tracking-tight">FreelanceFlow</span>
          <nav className="flex gap-4 text-xs font-mono">
            <span className="text-[#61afef] border-b border-[#61afef] cursor-pointer">dashboard</span>
            <span className="hover:text-white cursor-pointer transition-colors">leads</span>
            <span className="hover:text-white cursor-pointer transition-colors">projects</span>
          </nav>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <SyncReposButton />
          <span className="text-slate-500">v1.0.0</span>
          <div className="w-8 h-8 rounded-full bg-[#61afef] flex items-center justify-center text-[#282c34] font-bold">
            {user?.email?.[0]?.toUpperCase() || "B"}
          </div>
        </div>
      </header>

      <main className="p-8 flex flex-col items-center gap-12">
        {/* Terminal Hero */}
        <TerminalPrompt />

        {/* Quick Stats */}
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#21252b] rounded-lg border border-[#3e4451] group hover:border-[#61afef] transition-colors">
            <h2 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-2">Active Leads</h2>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">0</span>
              <span className="text-xs text-[#98c379] font-mono">+0%</span>
            </div>
          </div>
          <div className="p-6 bg-[#21252b] rounded-lg border border-[#3e4451] group hover:border-[#98c379] transition-colors">
            <h2 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-2">Projects</h2>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">0</span>
              <span className="text-xs text-[#61afef] font-mono">stable</span>
            </div>
          </div>
          <div className="p-6 bg-[#21252b] rounded-lg border border-[#3e4451] group hover:border-[#e06c75] transition-colors">
            <h2 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-2">Revenue (MTD)</h2>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">$0</span>
              <span className="text-xs text-[#d19a66] font-mono">target: $10k</span>
            </div>
          </div>
        </div>
      </main>

      {/* Status Bar */}
      <footer className="fixed bottom-0 w-full px-4 py-1 bg-[#21252b] border-t border-[#3e4451] flex justify-between text-[10px] font-mono text-slate-500">
        <div className="flex gap-4">
          <span>STATUS: READY</span>
          <span className="text-[#98c379]">BRANCH: main*</span>
        </div>
        <div className="flex gap-4">
          <span>UTF-8</span>
          <span>TypeScript</span>
          <span className="text-[#61afef]">Next.js 16</span>
        </div>
      </footer>
    </div>
  )
}
