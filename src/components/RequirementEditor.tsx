"use client";

import { useState } from "react";
import { Copy, Sparkles, Check } from "lucide-react";

interface RequirementEditorProps {
  initialData: {
    title: string;
    tech_stack: string[];
    estimated_budget?: string;
    requirements: string[];
    milestones: { title: string; description: string }[];
  };
  onClose: () => void;
  provider?: string;
}

export default function RequirementEditor({ initialData, onClose, provider = "gemini" }: RequirementEditorProps) {
  const [data, setData] = useState(initialData);
  const [proposal, setProposal] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerateProposal = async () => {
    setIsGenerating(true);
    setProposal("");
    
    try {
      const response = await fetch("/api/generate-proposal", {
        method: "POST",
        body: JSON.stringify({ 
          requirements: data,
          provider: provider
        }),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Falha ao gerar proposta");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          setProposal((prev) => prev + decoder.decode(value));
        }
      }
    } catch (error) {
      console.error("Error generating proposal:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(proposal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-6xl h-[85vh] bg-[#282c34] rounded-xl border border-[#3e4451] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#21252b] border-b border-[#3e4451]">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#61afef]" />
            <h2 className="text-lg font-bold text-white">Revisão de Requisitos & Proposta</h2>
            <span className="text-[10px] font-mono bg-[#3e4451] px-2 py-0.5 rounded text-slate-400 uppercase tracking-wider">
              AI_ENGINE: {provider}
            </span>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            Esc para fechar
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Pane: Editor */}
          <div className="w-1/2 border-r border-[#3e4451] p-6 overflow-y-auto custom-scrollbar">
            <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-6">Campos Extraídos</h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-mono text-[#61afef]">PROJETO_TITULO</label>
                <input 
                  value={data.title}
                  onChange={(e) => setData({ ...data, title: e.target.value })}
                  className="w-full bg-[#21252b] border border-[#3e4451] rounded px-3 py-2 text-white font-mono focus:border-[#61afef] outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-[#98c379]">STACK_TECNOLOGICA</label>
                <div className="flex flex-wrap gap-2">
                  {data.tech_stack.map((tech, i) => (
                    <span key={i} className="px-2 py-1 bg-[#2c313a] border border-[#3e4451] rounded text-[10px] font-mono text-[#abb2bf]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-[#e06c75]">REQUISITOS_CHAVE</label>
                <ul className="space-y-2">
                  {data.requirements.map((req, i) => (
                    <li key={i} className="flex gap-2 text-sm text-slate-400">
                      <span className="text-[#61afef]">•</span>
                      <p>{req}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 flex justify-end">
              <button 
                onClick={handleGenerateProposal}
                disabled={isGenerating}
                className="flex items-center gap-2 bg-[#61afef] hover:bg-[#528bff] text-[#282c34] px-6 py-2 rounded font-bold transition-all disabled:opacity-50"
              >
                {isGenerating ? "GERANDO..." : "GERAR PROPOSTA"}
              </button>
            </div>
          </div>

          {/* Right Pane: Proposal */}
          <div className="w-1/2 bg-[#21252b] p-6 flex flex-col overflow-hidden relative">
            <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-6">Proposta Gerada (Plain Text)</h3>
            
            <div className="flex-1 bg-[#282c34] rounded border border-[#3e4451] p-4 font-mono text-sm text-[#abb2bf] overflow-y-auto whitespace-pre-wrap leading-relaxed select-text">
              {proposal || (isGenerating ? "" : "Clique em 'Gerar Proposta' para iniciar...")}
              {isGenerating && <span className="inline-block w-2 h-4 bg-[#61afef] animate-pulse ml-1 align-middle" />}
            </div>

            {proposal && (
              <button 
                onClick={handleCopy}
                className="absolute top-10 right-10 flex items-center gap-2 bg-[#2c313a] hover:bg-[#3e4451] border border-[#3e4451] text-white px-3 py-1.5 rounded text-xs transition-all"
              >
                {copied ? <Check className="w-4 h-4 text-[#98c379]" /> : <Copy className="w-4 h-4" />}
                {copied ? "COPIADO!" : "COPIAR"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
