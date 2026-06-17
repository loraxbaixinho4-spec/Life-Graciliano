import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DOSTOIEVSKY_COMPARISON } from "../data";
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";

export default function ComparisonSection() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const selectedPoint = DOSTOIEVSKY_COMPARISON[selectedIndex];

  return (
    <div className="bg-[#121214] border border-zinc-800 rounded-xl p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
      <div className="border-b border-zinc-800 pb-5 mb-6">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-zinc-100 flex items-center gap-2">
          <Sparkles className="text-orange-500" size={24} />
          Paralelo Literário: Graciliano & Dostoiévski
        </h2>
        <p className="text-sm font-sans text-zinc-400 mt-1">
          Apesar da distância geográfica e temporal, ambos os autores mergulharam nos abismos humanos e dividiram ricas simetrias temáticas com estilos opostos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Comparison Topics Selector */}
        <div className="lg:col-span-4 flex flex-col gap-2">
          <span className="font-mono text-[10px] uppercase font-bold text-zinc-500 mb-2 tracking-widest">
            Pontos de Convergência & Divergência
          </span>
          {DOSTOIEVSKY_COMPARISON.map((point, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={index}
                onClick={() => setSelectedIndex(index)}
                className={`text-left p-3.5 rounded-lg text-sm transition-all duration-300 flex items-center justify-between border cursor-pointer ${
                  isSelected
                    ? "bg-zinc-800 text-zinc-100 border-zinc-750 font-bold shadow-md"
                    : "bg-zinc-900/40 text-zinc-400 border-zinc-850/80 hover:bg-zinc-900 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                <span className="font-serif text-xs md:text-sm">{point.title}</span>
                <ArrowRight size={14} className={`opacity-85 transition-transform ${isSelected ? "translate-x-1 text-orange-500" : ""}`} />
              </button>
            );
          })}
        </div>

        {/* Detailed Dual-Writing Dashboard */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Cards row: Graciliano vs Dostoievski */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Graciliano Frame */}
                <div className="border border-zinc-850 rounded-xl p-5 bg-zinc-900/30 relative overflow-hidden">
                  <div className="absolute right-3 top-3 font-mono text-[9px] uppercase font-bold text-zinc-600">
                    Sertão & Realidade
                  </div>
                  <h4 className="font-serif text-base font-bold text-orange-400 mb-3 flex items-center gap-1.5 border-b border-zinc-850 pb-1.5">
                    Graciliano Ramos
                  </h4>
                  <p className="text-xs md:text-sm font-serif italic text-zinc-300 leading-relaxed font-light">
                    &ldquo;{selectedPoint.graciliano}&rdquo;
                  </p>
                </div>

                {/* Dostoiévski Frame */}
                <div className="border border-zinc-850 rounded-xl p-5 bg-zinc-900/60 relative overflow-hidden">
                  <div className="absolute right-3 top-3 font-mono text-[9px] uppercase font-bold text-zinc-600">
                    Sibéria & Subsolo
                  </div>
                  <h4 className="font-serif text-base font-bold text-zinc-200 mb-3 flex items-center gap-1.5 border-b border-zinc-850 pb-1.5">
                    Fiódor Dostoiévski
                  </h4>
                  <p className="text-xs md:text-sm font-serif italic text-zinc-300 leading-relaxed font-light">
                    &ldquo;{selectedPoint.dostoievsky}&rdquo;
                  </p>
                </div>
              </div>

              {/* Synthesis Panel */}
              <div className="bg-orange-950/15 border border-orange-900/30 rounded-xl p-5 relative overflow-hidden">
                <div className="absolute right-4 top-4 text-orange-900/20">
                  <ShieldCheck size={40} className="stroke-[1.2]" />
                </div>
                <div className="relative z-10">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
                    A Teia Crítica (Síntese Temática)
                  </h4>
                  <p className="font-serif text-sm md:text-base text-zinc-300 leading-relaxed font-light">
                    {selectedPoint.synthesis}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
