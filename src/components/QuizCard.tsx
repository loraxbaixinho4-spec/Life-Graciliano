import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { QUIZ_QUESTIONS, QUIZ_QUESTIONS_LV2 } from "../data";
import { 
  Award, 
  CheckCircle, 
  XCircle, 
  RotateCcw, 
  ArrowRight, 
  HelpCircle, 
  Flame, 
  Sparkles, 
  BookOpen, 
  Lock, 
  Unlock, 
  Compass, 
  Trophy,
  Lightbulb,
  Heart,
  ExternalLink,
  GitCompare,
  Check,
  ShieldCheck
} from "lucide-react";

const LEVEL_1_HINTS: string[] = [
  "O relatório de contas públicas que ele escreveu nesta cidade alagoana possuía tal riqueza estilística que deslumbrou críticos nacionais.",
  "Busque inspiração no trabalho de espremer o excesso de água pelas artesãs das margens de Alagoas.",
  "Esse livro morde o leitor com monólogos ruminando sentimentos rancorosos e uma fúria delirante contra um rival sedutor em Maceió.",
  "Seu apelido 'Graça' era irônico, mas sua honestidade e fidelidade moral aos mais humildes eram inquestionáveis.",
  "Enquanto o russo aponta para os céus em expiação cristã pela dor, o escritor brasileiro mira na exploração latifundiária da terra crua.",
  "A doçura irracional de uma companheira canina de quatro patas sob o sol causticante simboliza a doação desinteressada e pura."
];

const LEVEL_2_HINTS: string[] = [
  "Raskólnikov defendia que heróis de guerra ou homens extraordinários tinham o direito intelectual e utilitário de violar as leis.",
  "Trata-se de dois relatos autobiográficos autobiográficos marcantes sobre as misérias do cárcere sob governos implacáveis (Getúlio Vargas e o czarismo russo).",
  "O sertanejo de Graciliano é tolhido de vocabulário pelo isolamento social, enquanto o ser do subsolo é inundado de discurso e autoanálise profunda.",
  "O assassinato brutal desencadeia perturbações físicas e pesadelos delirantes assombrados pela figura fantasmagórica do falecido rival.",
  "Trata-se da revolta existencial e recusa do homem compassivo em justificar ou aceitar a agonia dos inocentes.",
  "A redenção para Graciliano não reside em milagres ou igrejas, mas sim na lucidez sociopolítica das classes oprimidas na luta pelo próprio destino."
];

export default function QuizCard() {
  const [activeLevel, setActiveLevel] = useState<1 | 2>(1);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  
  // Scoring
  const [scoreLevel1, setScoreLevel1] = useState(0);
  const [scoreLevel2, setScoreLevel2] = useState(0);
  
  // Interactive Mechanics
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [hintsUsedCount, setHintsUsedCount] = useState(0);
  
  // Levels Unlocking
  const [unlockedLevel2, setUnlockedLevel2] = useState(false);
  const [showLevelTransition, setShowLevelTransition] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [activeTabReview, setActiveTabReview] = useState<"summary" | "level1" | "level2">("summary");

  const questions = activeLevel === 1 ? QUIZ_QUESTIONS : QUIZ_QUESTIONS_LV2;
  const question = questions[currentIdx];
  const hints = activeLevel === 1 ? LEVEL_1_HINTS : LEVEL_2_HINTS;
  const currentHint = hints[currentIdx];
  
  const score = activeLevel === 1 ? scoreLevel1 : scoreLevel2;

  const handleOptionSelect = (optIndex: number) => {
    if (isAnswered) return;
    setSelectedOpt(optIndex);
  };

  const handleConfirmAnswer = () => {
    if (selectedOpt === null || isAnswered) return;
    
    const isCorrect = selectedOpt === question.correctIndex;
    
    if (isCorrect) {
      if (activeLevel === 1) {
        setScoreLevel1((prev) => prev + 1);
      } else {
        setScoreLevel2((prev) => prev + 1);
      }
      
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > maxStreak) {
        setMaxStreak(newStreak);
      }
    } else {
      setStreak(0);
    }
    
    setIsAnswered(true);
  };

  const handleNext = () => {
    setShowHint(false);
    
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      // Completed current active level!
      if (activeLevel === 1) {
        setUnlockedLevel2(true);
        setShowLevelTransition(true);
      } else {
        setQuizFinished(true);
      }
    }
  };

  const startLevel2 = () => {
    setActiveLevel(2);
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setShowLevelTransition(false);
  };

  const handleResetAll = () => {
    setActiveLevel(1);
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScoreLevel1(0);
    setScoreLevel2(0);
    setStreak(0);
    setMaxStreak(0);
    setHintsUsedCount(0);
    setShowHint(false);
    setUnlockedLevel2(false);
    setShowLevelTransition(false);
    setQuizFinished(false);
    setActiveTabReview("summary");
  };

  const loadLevelSelectedDirectly = (lvl: 1 | 2) => {
    if (lvl === 2 && !unlockedLevel2) return; // Locked
    setActiveLevel(lvl);
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setShowHint(false);
    setShowLevelTransition(false);
    setQuizFinished(false);
  };

  // Get dynamic Archetype based on complete scores
  const getArchetype = () => {
    const totalScore = scoreLevel1 + (unlockedLevel2 ? scoreLevel2 : 0);
    const maxPossible = QUIZ_QUESTIONS.length + (unlockedLevel2 ? QUIZ_QUESTIONS_LV2.length : 0);
    const pct = totalScore / maxPossible;

    if (pct === 1) {
      return {
        badge: "Catedrático do Subsolo Sertanejo",
        desc: "Domínio irretocável! Você alcançou a síntese absoluta entre o realismo bruto nordestino e os abismos psicológicos eslavos.",
        color: "from-orange-500 to-amber-500 text-orange-500 border-orange-500/40",
        rating: "Crítico Universal"
      };
    } else if (pct >= 0.75) {
      return {
        badge: "Intérprete Crítico Dialético",
        desc: "Excelente sensibilidade crítica! Conecta perfeitamente o rigor seco da Geração de 30 com a polifonia literária de São Petersburgo.",
        color: "from-amber-600 to-orange-600 text-amber-400 border-amber-600/30",
        rating: "Leitor Avançado"
      };
    } else if (pct >= 0.5) {
      return {
        badge: "Observador das Vidas Secas",
        desc: "Belo percurso! Já compreende os eixos fundamentais que unem as angústias de Fabiano e os demônios de Dostoiévski.",
        color: "from-zinc-400 to-zinc-600 text-zinc-300 border-zinc-700",
        rating: "Leitor Convicto"
      };
    } else {
      return {
        badge: "Retirante Literário Inicial",
        desc: "Você está recolhendo gravetos nas margens da literatura. Experimente refazer o quiz analisando o material com atenção!",
        color: "from-amber-900 to-zinc-900 text-zinc-400 border-zinc-800",
        rating: "Explorador Iniciante"
      };
    }
  };

  return (
    <div className="bg-[#121214] border border-orange-900/20 rounded-xl p-6 md:p-8 flex flex-col justify-between h-full min-h-[500px] shadow-[0_8px_30px_rgba(0,0,0,0.35)] relative overflow-hidden transition-all duration-300">
      
      {/* Absolute Dynamic Pulse Glow depending on Streak or Level */}
      <div 
        className={`absolute -right-20 -top-20 w-48 h-48 rounded-full blur-3xl opacity-20 transition-all duration-700 pointer-events-none ${
          streak >= 3 
            ? "bg-red-500" 
            : activeLevel === 2 
              ? "bg-orange-500" 
              : "bg-amber-600"
        }`} 
      />

      {/* Header Level Selector and Stats Tracker - Only if quiz is ongoing */}
      {!quizFinished && !showLevelTransition && (
        <div className="flex flex-col gap-4 mb-6 pb-4 border-b border-zinc-850/60">
          
          {/* Phase Switcher Pills */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex gap-1.5 p-1 bg-zinc-950/60 rounded-lg border border-zinc-850">
              <button
                onClick={() => loadLevelSelectedDirectly(1)}
                className={`px-3 py-1 text-[11px] font-mono rounded-md font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeLevel === 1
                    ? "bg-orange-950/30 text-orange-400 border border-orange-500/20 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-300 border border-transparent"
                }`}
              >
                <Compass size={12} />
                Fase 1: O Sertão
              </button>
              
              <button
                disabled={!unlockedLevel2}
                onClick={() => loadLevelSelectedDirectly(2)}
                className={`px-3 py-1 text-[11px] font-mono rounded-md font-bold transition flex items-center gap-1.5 ${
                  !unlockedLevel2 
                    ? "text-zinc-650 cursor-not-allowed" 
                    : activeLevel === 2
                      ? "bg-orange-950/30 text-orange-400 border border-orange-500/20 shadow-sm cursor-pointer"
                      : "text-zinc-500 hover:text-zinc-300 border border-transparent cursor-pointer"
                }`}
              >
                {!unlockedLevel2 ? <Lock size={11} className="text-zinc-700" /> : <Unlock size={11} className="text-orange-500" />}
                Fase 2: O Subsolo
              </button>
            </div>

            {/* Streak Fire Badge */}
            <AnimatePresence mode="popLayout">
              {streak > 0 && (
                <motion.div
                  key="streak-badge"
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                  className="flex items-center gap-1.5 bg-zinc-950/40 border border-orange-500/30 px-2.5 py-0.5 rounded-full text-orange-400 font-mono text-[10px] font-bold shadow-[0_0_10px_rgba(239,68,68,0.1)]"
                >
                  <Flame size={12} className="text-orange-500 fill-orange-500 animate-pulse" />
                  <span>COMBO X{streak}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex justify-between items-center text-xs">
            <span className="font-mono font-semibold text-zinc-450 uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              Pergunta {currentIdx + 1}/{questions.length}
            </span>
            <span className="font-mono text-zinc-500">
              Acertos na Fase {activeLevel}: <span className="text-zinc-300 font-bold">{score}</span>
            </span>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        
        {/* LEVEL UP TRANSITION SCREEN */}
        {showLevelTransition && (
          <motion.div
            key="transition-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center justify-center text-center py-8 h-full"
          >
            {/* Spectacular Unlocked Crest */}
            <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-orange-500/40"
              />
              <motion.div 
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute w-20 h-20 rounded-full bg-orange-950/20 border border-orange-500/30 flex items-center justify-center text-orange-400"
              />
              <Unlock size={38} className="text-orange-500 relative z-10 animate-bounce" />
            </div>

            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <span className="font-mono text-xs font-black uppercase text-orange-400 tracking-widest bg-zinc-950/55 border border-zinc-800 px-3 py-1 rounded-full">
                Sertão Superado com Éxito!
              </span>
              <h3 className="font-serif text-3xl md:text-4xl font-extrabold text-zinc-100 tracking-tight mt-4 leading-tight">
                Fase 2 Desbloqueada:<br />
                <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">O Abismo Existencial</span>
              </h3>
            </motion.div>

            <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-md mt-4 mb-8">
              Você domou a seca do agreste de Graciliano! Agora, a espiral se contrai: os questionamentos sondam os abismos mentais de Raskólnikov e Luís da Silva, o cárcere absoluto e a profundidade ética da injustiça humana.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
              <button
                onClick={startLevel2}
                className="flex-1 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-mono text-xs py-3.5 px-4 rounded-lg font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-orange-700/10 hover:-translate-y-0.5"
              >
                Iniciar Fase 2 <Sparkles size={14} />
              </button>
              
              <button
                onClick={() => {
                  setShowLevelTransition(false);
                  loadLevelSelectedDirectly(1);
                }}
                className="flex-1 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 font-mono text-xs py-3.5 px-4 rounded-lg font-bold transition border border-zinc-800 cursor-pointer"
              >
                Rever Perguntas Fase 1
              </button>
            </div>
          </motion.div>
        )}

        {/* ACTIVE QUIZ QUESTIONS SCREEN */}
        {!quizFinished && !showLevelTransition && (
          <motion.div
            key={`${activeLevel}-${currentIdx}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col justify-between h-full"
          >
            <div>
              {/* Question Text with customized stylistic quote effect for Phase 2 */}
              <div className="relative">
                {activeLevel === 2 && (
                  <span className="absolute -left-3 -top-3 font-serif text-3xl font-extrabold text-orange-950 select-none">
                    &ldquo;
                  </span>
                )}
                <h3 className="font-serif text-lg md:text-[20px] font-bold text-zinc-100 mb-6 leading-relaxed relative z-10">
                  {question.question}
                </h3>
              </div>

              {/* Options Stack */}
              <div className="space-y-3">
                {question.options.map((option, i) => {
                  let borderStyle = "border-zinc-850 hover:border-zinc-700 bg-zinc-900/35 text-zinc-300 hover:bg-zinc-900/85";
                  let selectionAccent = "";
                  
                  if (selectedOpt === i) {
                    borderStyle = "border-orange-500 bg-zinc-800/80 text-zinc-100 ring-1 ring-orange-500/40 shadow-sm";
                    selectionAccent = "text-orange-400";
                  }

                  if (isAnswered) {
                    if (i === question.correctIndex) {
                      // Correct selection
                      borderStyle = "border-emerald-700 bg-emerald-950/20 text-emerald-300 ring-1 ring-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)]";
                      selectionAccent = "text-emerald-400";
                    } else if (selectedOpt === i && selectedOpt !== question.correctIndex) {
                      // Incorrect user option
                      borderStyle = "border-rose-700 bg-rose-950/20 text-rose-300 ring-1 ring-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.05)]";
                      selectionAccent = "text-rose-400";
                    } else {
                      // Untouched options turn translucent/grayed-out
                      borderStyle = "border-zinc-900/60 bg-zinc-950/45 text-zinc-500/90";
                      selectionAccent = "text-zinc-650";
                    }
                  }

                  return (
                    <button
                      key={i}
                      disabled={isAnswered}
                      onClick={() => handleOptionSelect(i)}
                      className={`w-full text-left p-4 rounded-lg border font-sans text-xs md:text-sm transition-all duration-200 flex items-start gap-3 cursor-pointer ${borderStyle}`}
                    >
                      <span className={`font-mono font-bold select-none ${selectionAccent || "text-zinc-500"}`}>
                        {String.fromCharCode(65 + i)})
                      </span>
                      <span className="font-sans leading-relaxed">{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Help & Hints Interactive Area (Chamatório!) */}
              {!isAnswered && (
                <div className="mt-4">
                  <AnimatePresence mode="wait">
                    {showHint ? (
                      <motion.div
                        key="hint-box"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-orange-950/15 border border-orange-500/25 p-3.5 rounded-lg text-xs font-serif text-amber-300 italic leading-relaxed"
                      >
                        <span className="font-mono font-bold text-orange-400 block not-italic mb-1 text-[10px] uppercase">
                          💡 SINAL DA CRÍTICA LITERÁRIA:
                        </span>
                        {currentHint}
                      </motion.div>
                    ) : (
                      <button
                        onClick={() => {
                          setShowHint(true);
                          setHintsUsedCount((c) => c + 1);
                        }}
                        className="flex items-center gap-1.5 text-zinc-500 hover:text-orange-400 text-xs font-mono font-bold transition cursor-pointer"
                      >
                        <Lightbulb size={13} className="text-zinc-600 hover:text-orange-400" />
                        Precisa de uma ajuda crítica? Revelar Dica
                      </button>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Explanation box or Action Button at Footer */}
            <div className="mt-8 pt-4 border-t border-zinc-850/60">
              {isAnswered ? (
                <div className="space-y-4">
                  <div className="bg-[#18181b]/50 border border-zinc-850 p-4 rounded-lg text-xs leading-relaxed text-zinc-350">
                    <span className="font-bold text-orange-400 font-mono block mb-1">
                      💡 SÍNTESE CRÍTICA:
                    </span>
                    {question.explanation}
                  </div>
                  <button
                    onClick={handleNext}
                    className="w-full bg-zinc-800 hover:bg-zinc-750 text-zinc-100 border border-zinc-700/80 hover:border-zinc-600 font-mono text-sm py-3 px-4 rounded-lg font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-sm active:translate-y-0.5"
                  >
                    {currentIdx + 1 < questions.length ? "Próxima Questão" : "Ver Resultados"}
                    <ArrowRight size={16} />
                  </button>
                </div>
              ) : (
                <button
                  disabled={selectedOpt === null}
                  onClick={handleConfirmAnswer}
                  className={`w-full font-mono text-sm py-3 px-4 rounded-lg font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                    selectedOpt !== null
                      ? "bg-orange-600 hover:bg-orange-500 text-white shadow-md active:translate-y-0.5"
                      : "bg-zinc-950 text-zinc-600 border border-zinc-900 cursor-not-allowed"
                  }`}
                >
                  <CheckCircle size={16} />
                  Confirmar Resposta
                </button>
              )}
            </div>
          </motion.div>
        )}

        {/* ULTIMATE VICTORY/FINISH SCOREBOARD SCREEN */}
        {quizFinished && (
          <motion.div
            key="finish-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col h-full justify-between"
          >
            <div>
              {/* Grand Title and badge */}
              <div className="flex flex-col items-center justify-center text-center mt-2 mb-6">
                
                {/* Visual Trophy Crest */}
                <div className="relative w-16 h-16 bg-orange-950/20 border border-orange-500/30 rounded-full flex items-center justify-center text-orange-400 mb-4 shadow-[0_0_15px_rgba(239,68,68,0.06)]">
                  <Trophy size={28} className="text-orange-500 fill-orange-500/10 animate-pulse" />
                </div>

                <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-550 mb-1">
                  Mural de Julgamento
                </span>
                
                <h3 className="font-serif text-2xl md:text-3xl font-extrabold text-zinc-100 leading-tight">
                  Paralelo Completado!
                </h3>
              </div>

              {/* Dynamic Archetype card */}
              <div className={`bg-gradient-to-r ${getArchetype().color} p-4 rounded-xl border mb-6 text-left`}>
                <div className="flex gap-1.5 items-center mb-1">
                  <Award size={16} />
                  <span className="font-mono text-[10px] font-black uppercase tracking-wider">
                    DISTINÇÃO UNLOCKED: {getArchetype().rating}
                  </span>
                </div>
                <h4 className="font-serif font-black text-lg text-zinc-100">
                  {getArchetype().badge}
                </h4>
                <p className="font-sans text-xs mt-1 text-zinc-300 leading-relaxed font-light">
                  {getArchetype().desc}
                </p>
              </div>

              {/* Score Tabs Review Section */}
              <div className="bg-zinc-955/70 border border-zinc-850 rounded-xl p-4 mb-6">
                
                {/* Score stats header row */}
                <div className="grid grid-cols-3 gap-2 text-center pb-3 border-b border-zinc-850 text-zinc-100">
                  <div className="bg-zinc-950/50 p-2 rounded border border-zinc-900">
                    <span className="block font-mono text-[9px] uppercase text-zinc-500">Mód. 1 Sertão</span>
                    <span className="font-mono text-xs font-semibold text-orange-400">
                      {scoreLevel1}/{QUIZ_QUESTIONS.length}
                    </span>
                  </div>
                  <div className="bg-zinc-950/50 p-2 rounded border border-zinc-900">
                    <span className="block font-mono text-[9px] uppercase text-zinc-500">Mód. 2 Abismo</span>
                    <span className="font-mono text-xs font-semibold text-orange-400">
                      {scoreLevel2}/{QUIZ_QUESTIONS_LV2.length}
                    </span>
                  </div>
                  <div className="bg-zinc-950/50 p-2 rounded border border-zinc-900">
                    <span className="block font-mono text-[9px] uppercase text-zinc-500">Max Combo</span>
                    <span className="font-mono text-xs font-semibold text-amber-400">
                      🔥 x{maxStreak}
                    </span>
                  </div>
                </div>

                {/* Interactive Inner Tabs for Review */}
                <div className="flex justify-around border-b border-zinc-850 py-2.5">
                  <button
                    onClick={() => setActiveTabReview("summary")}
                    className={`text-[10px] font-mono font-bold px-2 py-1 rounded transition cursor-pointer ${
                      activeTabReview === "summary"
                        ? "text-orange-400 bg-orange-950/20"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    Resumo
                  </button>
                  <button
                    onClick={() => setActiveTabReview("level1")}
                    className={`text-[10px] font-mono font-bold px-2 py-1 rounded transition cursor-pointer ${
                      activeTabReview === "level1"
                        ? "text-orange-400 bg-orange-950/20"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    Review: Fase 1
                  </button>
                  <button
                    onClick={() => setActiveTabReview("level2")}
                    className={`text-[10px] font-mono font-bold px-2 py-1 rounded transition cursor-pointer ${
                      activeTabReview === "level2"
                        ? "text-orange-400 bg-orange-950/20"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    Review: Fase 2
                  </button>
                </div>

                {/* Tab content renders below */}
                <div className="pt-3 max-h-[170px] overflow-y-auto pr-1 scrollbar-thin">
                  {activeTabReview === "summary" && (
                    <div className="text-left text-xs space-y-2 text-zinc-400">
                      <p>
                        🔍 <strong className="text-zinc-300">Ajuda crítica utilizada:</strong> {hintsUsedCount} vez{hintsUsedCount !== 1 ? "es" : "ez"}. Para um desafio digno do rigor de Graciliano Ramos, tente completar o quiz com zero ajudas!
                      </p>
                      <p>
                        💥 <strong className="text-zinc-300">Aproveitamento Global:</strong> {Math.round(((scoreLevel1 + scoreLevel2) / 12) * 100)}% de respostas exatas em ambos os paralelos históricos. 
                      </p>
                      <p>
                        📚 <strong className="text-zinc-300">Conselho:</strong> Graciliano espremia os sentimentos na prosa seca alagoana, e Dostoiévski esquadrinhava as almas nas estepes e prisões russas. Seus caminhos confluem no escândalo da dor.
                      </p>
                    </div>
                  )}

                  {activeTabReview === "level1" && (
                    <div className="space-y-2 text-left">
                      {QUIZ_QUESTIONS.map((q, idx) => (
                        <div key={idx} className="text-xs border-b border-zinc-900/60 pb-2">
                          <p className="font-serif text-zinc-300 font-semibold mb-1">
                            {idx + 1}. {q.question.slice(0, 50)}...
                          </p>
                          <p className="font-mono text-[10px] text-zinc-550">
                            Gabarito: <span className="text-emerald-500 font-bold">{q.options[q.correctIndex]}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTabReview === "level2" && (
                    <div className="space-y-2 text-left">
                      {QUIZ_QUESTIONS_LV2.map((q, idx) => (
                        <div key={idx} className="text-xs border-b border-zinc-900/60 pb-2">
                          <p className="font-serif text-zinc-300 font-semibold mb-1">
                            {idx + 1}. {q.question.slice(0, 50)}...
                          </p>
                          <p className="font-mono text-[10px] text-zinc-550">
                            Gabarito: <span className="text-emerald-500 font-bold">{q.options[q.correctIndex]}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

            </div>

            {/* Finish action button */}
            <div className="flex flex-col gap-2.5 w-full">
              <button
                onClick={handleResetAll}
                className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-mono text-sm py-3.5 px-4 rounded-lg font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-md active:translate-y-0.5 border-0"
              >
                <RotateCcw size={16} />
                Reiniciar Jornada Completa
              </button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
