import { useState } from "react";
import Header from "./components/Header";
import BiographySection from "./components/BiographySection";
import ComparisonSection from "./components/ComparisonSection";
import QuotesSlider from "./components/QuotesSlider";
import QuizCard from "./components/QuizCard";
import { motion, AnimatePresence } from "motion/react";
import { 
  Feather, 
  Landmark, 
  ScrollText, 
  Compass, 
  GitCompare, 
  Award, 
  MessageSquareQuote 
} from "lucide-react";

type MobileTab = "dossie" | "paralelo" | "quiz" | "citacoes";

export default function App() {
  const [activeMobileTab, setActiveMobileTab] = useState<MobileTab>("dossie");

  return (
    <div className="bg-[#0a0a0b] text-zinc-300 min-h-screen font-sans selection:bg-orange-500/20 selection:text-orange-400 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Header */}
        <Header />

        {/* Info Ribbon / Sub-Bar */}
        <div className="mb-6 p-4 bg-zinc-900/60 border border-zinc-800 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-2">
            <ScrollText size={15} className="text-orange-500" />
            <span>Exposição Bibliográfica Virtual: <strong>Graciliano Ramos (1892–1953)</strong></span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-zinc-600">●</span>
            <span>Alagoas, Brasil</span>
            <span className="text-zinc-650 hidden md:inline">|</span>
            <span>Estudo Comparado: Estética e Realismo Psicológico Russo</span>
          </div>
        </div>

        {/* MOBILE INTERACTIVE TAB SELECTOR (Top segment indicator for tablets to small desktops) */}
        <div className="block lg:hidden mb-6">
          <div className="bg-[#121214] border border-zinc-850 p-1.5 rounded-xl grid grid-cols-4 gap-1">
            <button
              onClick={() => setActiveMobileTab("dossie")}
              className={`py-3 px-1 rounded-lg text-xs font-serif font-bold transition flex flex-col items-center justify-center gap-1 min-h-[48px] cursor-pointer ${
                activeMobileTab === "dossie"
                  ? "bg-orange-950/20 text-orange-400 border border-orange-500/20 shadow-sm"
                  : "text-zinc-500 hover:text-zinc-300 border border-transparent"
              }`}
            >
              <Compass size={16} />
              <span className="text-[10px] md:text-xs">Dossiê</span>
            </button>

            <button
              onClick={() => setActiveMobileTab("paralelo")}
              className={`py-3 px-1 rounded-lg text-xs font-serif font-bold transition flex flex-col items-center justify-center gap-1 min-h-[48px] cursor-pointer ${
                activeMobileTab === "paralelo"
                  ? "bg-orange-950/20 text-orange-400 border border-orange-500/20 shadow-sm"
                  : "text-zinc-500 hover:text-zinc-300 border border-transparent"
              }`}
            >
              <GitCompare size={16} />
              <span className="text-[10px] md:text-xs">Paralelo</span>
            </button>

            <button
              onClick={() => setActiveMobileTab("quiz")}
              className={`py-3 px-1 rounded-lg text-xs font-serif font-bold transition flex flex-col items-center justify-center gap-1 min-h-[48px] cursor-pointer ${
                activeMobileTab === "quiz"
                  ? "bg-orange-950/20 text-orange-400 border border-orange-500/20 shadow-sm"
                  : "text-zinc-500 hover:text-zinc-300 border border-transparent"
              }`}
            >
              <Award size={16} />
              <span className="text-[10px] md:text-xs">Quiz</span>
            </button>

            <button
              onClick={() => setActiveMobileTab("citacoes")}
              className={`py-3 px-1 rounded-lg text-xs font-serif font-bold transition flex flex-col items-center justify-center gap-1 min-h-[48px] cursor-pointer ${
                activeMobileTab === "citacoes"
                  ? "bg-orange-950/20 text-orange-400 border border-orange-500/20 shadow-sm"
                  : "text-zinc-500 hover:text-zinc-300 border border-transparent"
              }`}
            >
              <MessageSquareQuote size={16} />
              <span className="text-[10px] md:text-xs">Mural</span>
            </button>
          </div>
        </div>

        {/* RESPONSIVE LAYOUT CONTAINER */}
        <div>
          {/* 1. Desktop Layout of the exhibition: Multi-panel grid */}
          <div className="hidden lg:grid grid-cols-12 gap-8 items-start">
            {/* Main Literary Content Side: Biography & Dostoevsky Parallel */}
            <main className="lg:col-span-8 space-y-8">
              {/* Section 1: Biography & Way of Life */}
              <BiographySection />
              
              {/* Section 2: Dostoevsky Comparison */}
              <ComparisonSection />
            </main>

            {/* Interactive Educational Sandbox: Quiz & Quote wall */}
            <aside className="lg:col-span-4 space-y-8">
              {/* Quiz Interactive Card */}
              <QuizCard />

              {/* Quote of the Day / Carousel slider */}
              <QuotesSlider />

              {/* Decorative Classic Book Info Box */}
              <div className="border border-zinc-800 rounded-xl p-5 bg-zinc-900/40 space-y-3">
                <h4 className="font-serif text-sm font-bold text-zinc-100 flex items-center gap-1.5 border-b border-zinc-800 pb-2">
                  <Landmark size={15} className="text-orange-500" />
                  Ficha Técnica da Curadoria
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans font-light">
                  Este compêndio visa restabelecer o peso existencial da literatura brasileira de 1930. A aproximação entre o sertanejo desumanizado de <em>Vidas Secas</em> e os oprimidos de Dostoiévski revela um grito humano universal que ultrapassa fronteiras imperiais e continentais.
                </p>
                <div className="pt-2 flex justify-between items-center text-[10px] font-mono text-zinc-500">
                  <span>Versão 1.2</span>
                  <span>Foco: Crítica Realista</span>
                </div>
              </div>
            </aside>
          </div>

          {/* 2. Mobile Layout of the exhibition: Animated Fluid Tabbed Content */}
          <div className="block lg:hidden">
            <AnimatePresence mode="wait">
              {activeMobileTab === "dossie" && (
                <motion.div
                  key="mob-dossie"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <BiographySection />
                </motion.div>
              )}

              {activeMobileTab === "paralelo" && (
                <motion.div
                  key="mob-paralelo"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <ComparisonSection />
                </motion.div>
              )}

              {activeMobileTab === "quiz" && (
                <motion.div
                  key="mob-quiz"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <QuizCard />
                </motion.div>
              )}

              {activeMobileTab === "citacoes" && (
                <motion.div
                  key="mob-citacoes"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <QuotesSlider />

                  {/* Curatory notes merged into Citacoes so it's not hidden on mobile */}
                  <div className="border border-zinc-800 rounded-xl p-5 bg-[#121214] space-y-3 shadow-md">
                    <h4 className="font-serif text-sm font-bold text-zinc-100 flex items-center gap-1.5 border-b border-zinc-800 pb-2">
                      <Landmark size={15} className="text-orange-500" />
                      Ficha Técnica da Curadoria
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans font-light">
                      Este compêndio visa restabelecer o peso existencial da literatura brasileira de 1930. A aproximação entre o sertanejo desumanizado de <em>Vidas Secas</em> e os oprimidos de Dostoiévski revela um grito humano universal que ultrapassa fronteiras imperiais e continentais.
                    </p>
                    <div className="pt-2 flex justify-between items-center text-[10px] font-mono text-zinc-500">
                      <span>Versão 1.2</span>
                      <span>Foco: Crítica Realista</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-zinc-850 text-center space-y-3 pb-8 md:pb-0">
          <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest flex justify-center items-center gap-2">
            <Feather size={12} className="text-orange-500" />
            Graciliano Ramos & Dostoiévski — Estética e Angústia
          </p>
          <p className="text-xs font-serif text-zinc-450 max-w-xl mx-auto italic leading-relaxed font-light">
            &ldquo;Escrever é torcer o texto... tirar todo o excesso de água. A palavra não foi feita para enfeitar.&rdquo; — Honrando a memória de dois gigantes da verdade literária e psicológica.
          </p>
        </footer>

      </div>

      {/* MOBILE STICKY BOTTOM NAVIGATION BAR (Extremely touch-friendly, > 44px touch targets) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#121214]/90 backdrop-blur-md border-t border-zinc-800 block lg:hidden shadow-[0_-4px_24px_rgba(0,0,0,0.6)]">
        <div className="max-w-md mx-auto px-6 h-16 flex justify-between items-center">
          <button
            onClick={() => setActiveMobileTab("dossie")}
            className={`flex flex-col items-center justify-center flex-1 h-full font-mono text-[9px] font-bold gap-1 min-w-[50px] min-h-[44px] transition-all relative cursor-pointer ${
              activeMobileTab === "dossie" ? "text-orange-400" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <Compass size={18} className="transition-transform duration-200" />
            <span>Dossiê</span>
            {activeMobileTab === "dossie" && (
              <motion.div layoutId="mobileIndicator" className="absolute bottom-1 w-6 h-1 bg-orange-500 rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveMobileTab("paralelo")}
            className={`flex flex-col items-center justify-center flex-1 h-full font-mono text-[9px] font-bold gap-1 min-w-[50px] min-h-[44px] transition-all relative cursor-pointer ${
              activeMobileTab === "paralelo" ? "text-orange-400" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <GitCompare size={18} className="transition-transform duration-200" />
            <span>Paralelo</span>
            {activeMobileTab === "paralelo" && (
              <motion.div layoutId="mobileIndicator" className="absolute bottom-1 w-6 h-1 bg-orange-500 rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveMobileTab("quiz")}
            className={`flex flex-col items-center justify-center flex-1 h-full font-mono text-[9px] font-bold gap-1 min-w-[50px] min-h-[44px] transition-all relative cursor-pointer ${
              activeMobileTab === "quiz" ? "text-orange-400" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <Award size={18} className="transition-transform duration-200" />
            <span>Quiz</span>
            {activeMobileTab === "quiz" && (
              <motion.div layoutId="mobileIndicator" className="absolute bottom-1 w-6 h-1 bg-orange-500 rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveMobileTab("citacoes")}
            className={`flex flex-col items-center justify-center flex-1 h-full font-mono text-[9px] font-bold gap-1 min-w-[50px] min-h-[44px] transition-all relative cursor-pointer ${
              activeMobileTab === "citacoes" ? "text-orange-400" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <MessageSquareQuote size={18} className="transition-transform duration-200" />
            <span>Mural</span>
            {activeMobileTab === "citacoes" && (
              <motion.div layoutId="mobileIndicator" className="absolute bottom-1 w-6 h-1 bg-orange-500 rounded-full" />
            )}
          </button>
        </div>
      </div>

    </div>
  );
}


