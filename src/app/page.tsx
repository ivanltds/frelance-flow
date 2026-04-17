"use client";

import { Github } from "lucide-react";
import { createClient } from "@/lib/supabase";

export default function Home() {
  const supabase = createClient();

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#282c34] text-[#abb2bf]">
      <div className="flex flex-col items-center gap-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          FreelanceFlow
        </h1>
        <p className="max-w-md text-lg text-slate-400">
          Transforme briefings em propostas e gerencie seus projetos com uma interface dev-first.
        </p>
        
        <button 
          onClick={handleLogin}
          className="flex items-center gap-2 rounded-md bg-[#61afef] px-6 py-3 font-semibold text-[#282c34] transition-colors hover:bg-[#528bff]"
          aria-label="Entrar com GitHub"
        >
          <Github className="h-5 w-5" />
          Entrar com GitHub
        </button>
      </div>
      
      <div className="mt-20 text-sm text-slate-500">
        Pronto para codar e lucrar? 🚀
      </div>
    </div>
  );
}
