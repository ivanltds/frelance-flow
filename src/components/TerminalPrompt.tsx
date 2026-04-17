"use client";

import { useState } from "react";
import RequirementEditor from "./RequirementEditor";
import { Cpu } from "lucide-react";

const MODELS = [
  { id: "gemini", label: "Gemini 1.5 Flash", icon: "G" },
  { id: "openai", label: "GPT-4o Mini", icon: "O" },
];

export default function TerminalPrompt() {
  const [input, setInput] = useState("");
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [selectedModel, setSelectedModel] = useState("gemini");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isExtracting) return;

    setIsExtracting(true);
    
    try {
      const response = await fetch("/api/extract", {
        method: "POST",
        body: JSON.stringify({ 
          briefing: input,
          provider: selectedModel 
        }),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Falha na extração");

      const data = await response.json();
      setExtractedData(data);
      setInput("");
    } catch (error) {
      console.error("Error extracting briefing:", error);
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <>
      <div className="w-full max-w-4xl bg-[#21252b] rounded-lg border border-[#3e4451] overflow-hidden shadow-2xl transition-all duration-300 focus-within:border-[#61afef]">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#282c34] border-b border-[#3e4451]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#e06c75]" />
              <div className="w-3 h-3 rounded-full bg-[#d19a66]" />
              <div className="w-3 h-3 rounded-full bg-[#98c379]" />
            </div>
            <span className="text-xs text-slate-500 font-mono italic ml-2">freelance-flow --briefing</span>
          </div>
          {isExtracting && (
            <span className="text-[10px] text-[#61afef] font-mono animate-pulse">
              [AI] EXTRACTING_WITH_{selectedModel.toUpperCase()}...
            </span>
          )}
        </div>

        {/* Form and Input Area */}
        <form onSubmit={handleSubmit} className="relative p-4">
          <div className="flex gap-3">
            <span className="text-[#c678dd] font-mono font-bold mt-1">$</span>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              placeholder={isExtracting ? "IA está processando..." : "Paste job briefing or type command..."}
              disabled={isExtracting}
              className="flex-1 bg-transparent border-none outline-none text-[#abb2bf] font-mono resize-none h-40 placeholder:text-slate-600 disabled:opacity-50"
              autoFocus
            />
          </div>

          {/* LLM Selector Dropdown - Bottom Right */}
          <div className="absolute bottom-4 right-4 flex items-center gap-2 px-2 py-1 bg-[#1e2127] rounded-md border border-[#3e4451] shadow-inner focus-within:border-[#61afef] transition-colors">
            <Cpu className="w-3 h-3 text-[#61afef]" />
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              disabled={isExtracting}
              className="bg-transparent border-none outline-none text-[10px] font-mono font-bold text-[#abb2bf] cursor-pointer appearance-none pr-1 disabled:opacity-50"
            >
              {MODELS.map((model) => (
                <option key={model.id} value={model.id} className="bg-[#282c34] text-[#abb2bf]">
                  {model.label.toUpperCase()}
                </option>
              ))}
            </select>
            <div className="pointer-events-none text-slate-600">
              <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </form>
      </div>

      {extractedData && (
        <RequirementEditor 
          initialData={extractedData} 
          onClose={() => setExtractedData(null)}
          provider={selectedModel}
        />
      )}
    </>
  );
}
