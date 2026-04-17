"use client";

import { useState } from "react";
import { RefreshCcw } from "lucide-react";

export default function SyncReposButton() {
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const response = await fetch("/api/sync-repos", { method: "POST" });
      if (!response.ok) throw new Error("Sync failed");
      alert("GitHub sincronizado com sucesso! Perfil técnico atualizado.");
    } catch (error) {
      console.error(error);
      alert("Erro ao sincronizar repositórios.");
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <button 
      onClick={handleSync}
      disabled={isSyncing}
      className="flex items-center gap-2 px-3 py-1.5 bg-[#2c313a] hover:bg-[#3e4451] border border-[#3e4451] rounded text-[#abb2bf] transition-colors disabled:opacity-50"
    >
      <RefreshCcw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} />
      <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
        {isSyncing ? "Syncing..." : "Sync GitHub"}
      </span>
    </button>
  );
}
