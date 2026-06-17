import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BIOGRAPHY_DATA } from "../data";
import { Calendar, Droplets, Quote, UserCheck, Eye, Compass } from "lucide-react";

export default function BiographySection() {
  const [activeTab, setActiveTab] = useState<"vida" | "formaDeVida" | "comoEraVisto">("vida");

  const tabMeta = {
    vida: {
      label: "A Vida & Trajetória",
      icon: Calendar,
      description: "Da terra árida à aclamação nacional"
    },
    formaDeVida: {
      label: "Estilo & Forma de Vida",
      icon: Droplets,
      description: "Austeridade e o espremer literário"
    },
    comoEraVisto: {
      label: "Como Era Visto",
      icon: Eye,
      description: "Pelas lentes dos contemporâneos"
    }
  };

  const activeData = BIOGRAPHY_DATA[activeTab];
  const Icon = tabMeta[activeTab].icon;

  return (
    <div className="bg-[#121214] border border-zinc-800 rounded-xl p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
      {/* Header and explanation */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-zinc-100 flex items-center gap-2">
            <Compass className="text-orange-500" size={24} />
            Dossiê Graciliano Ramos
          </h2>
          <p className="text-sm font-sans text-zinc-450 mt-1">
            Explore a biografia, a ética pessoal e o prestígio público do mestre alagoano.
          </p>
        </div>
      </div>

      {/* Modern custom selector tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
        {(Object.keys(tabMeta) as Array<keyof typeof tabMeta>).map((key) => {
          const tab = tabMeta[key];
          const TabIcon = tab.icon;
          const isSelected = activeTab === key;

          return (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`text-left p-4 rounded-lg border transition-all duration-300 relative overflow-hidden ${
                isSelected
                  ? "bg-zinc-900 border-zinc-700 shadow-md cursor-default text-zinc-100"
                  : "bg-transparent border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/40 text-zinc-405 cursor-pointer"
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded ${isSelected ? "bg-orange-950/40 text-orange-500" : "bg-zinc-800 text-zinc-500"}`}>
                  <TabIcon size={18} />
                </div>
                <div>
                  <h3 className={`font-serif text-sm font-bold ${isSelected ? "text-zinc-100" : "text-zinc-400"}`}>
                    {tab.label}
                  </h3>
                  <p className="text-xs font-mono text-zinc-500 mt-0.5">{tab.description}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Content Display with Drop Cap for literary feel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Prose Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-xl font-bold text-orange-400 italic">
              {activeData.title}
            </h3>
            
            <div className="text-zinc-300 font-serif leading-relaxed text-base md:text-lg whitespace-pre-line font-light">
              {/* Splitting text to render first character as big drop-cap dropcap */}
              {(() => {
                const text = activeData.text;
                const firstChar = text.charAt(0);
                const restText = text.slice(1);
                
                return (
                  <p>
                    <span 
                      className="float-left text-5xl md:text-6xl font-serif font-black text-orange-500 mt-1 mr-2 leading-none bg-orange-950/20 px-2 py-1 rounded"
                    >
                      {firstChar}
                    </span>
                    {restText}
                  </p>
                );
              })()}
            </div>
          </div>

          {/* Dynamic Graphic Side-Panel */}
          <div className="lg:col-span-5 bg-zinc-900/40 border border-zinc-800 rounded-xl p-6 shadow-sm">
            {activeTab === "vida" && (
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-200 border-b border-zinc-800 pb-2 mb-4 flex items-center gap-1.5">
                  <Calendar size={14} className="text-orange-500" />
                  Cronologia Essencial
                </h4>
                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2 scrollbar-thin">
                  {BIOGRAPHY_DATA.vida.highlights.map((h, i) => (
                    <div key={i} className="flex gap-3 border-l border-zinc-800 pl-4 relative">
                      <div className="absolute left-[-4.5px] top-[6px] w-2 h-2 rounded-full bg-orange-500" />
                      <div>
                        <span className="font-mono text-xs font-bold text-orange-400 bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700">
                          {h.year}
                        </span>
                        <p className="text-xs font-sans text-zinc-455 mt-1 leading-relaxed">
                          {h.event}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "formaDeVida" && (
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-200 border-b border-zinc-800 pb-2 mb-4 flex items-center gap-1.5">
                  <Droplets size={14} className="text-orange-500" />
                  Pilares do Seu Caráter
                </h4>
                <div className="space-y-4">
                  {BIOGRAPHY_DATA.formaDeVida.attributes.map((a, i) => (
                    <div key={i} className="p-3 bg-zinc-900/50 border border-zinc-850 rounded-lg">
                      <span className="font-serif text-sm font-bold text-zinc-200 block mb-1">
                        {a.label}
                      </span>
                      <p className="text-xs font-sans text-zinc-450 leading-relaxed">
                        {a.desc}
                      </p>
                    </div>
                  ))}
                  
                  {/* Decorative Box representing his typewriter */}
                  <div className="border-t border-zinc-800 pt-4 mt-2">
                    <p className="text-[11px] font-mono italic text-zinc-500 leading-relaxed bg-zinc-950/20 border border-zinc-850 p-2.5 rounded">
                      ✏️ &ldquo;Escrever é torcer o texto até afogar todo excesso.&rdquo; — Uma ética que moldou a literatura de 30.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "comoEraVisto" && (
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-200 border-b border-zinc-800 pb-2 mb-4 flex items-center gap-1.5">
                  <Quote size={14} className="text-orange-500" />
                  Depoimentos Históricos
                </h4>
                <div className="space-y-5">
                  {BIOGRAPHY_DATA.comoEraVisto.testemonies.map((t, i) => (
                    <div key={i} className="border-b border-zinc-800/60 last:border-0 pb-4 last:pb-0">
                      <p className="font-serif text-xs italic text-zinc-350 leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <span className="font-mono text-[10px] text-orange-400 mt-1.5 block text-right font-bold">
                        — {t.author}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
