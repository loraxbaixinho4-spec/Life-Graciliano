import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LITERARY_QUOTES } from "../data";
import { BookOpen, ChevronLeft, ChevronRight, MessageSquareQuote } from "lucide-react";

export default function QuotesSlider() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % LITERARY_QUOTES.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + LITERARY_QUOTES.length) % LITERARY_QUOTES.length);
  };

  const quote = LITERARY_QUOTES[index];

  return (
    <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 text-zinc-100 rounded-xl p-6 md:p-8 border border-zinc-800 shadow-md relative overflow-hidden">
      {/* Background decorations for a vintage book texture tone */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-zinc-100/5 blur-xl rounded-full" />

      <div className="relative z-10 flex flex-col h-full justify-between gap-6">
        {/* Card Header */}
        <div className="flex justify-between items-center border-b border-zinc-850 pb-4">
          <span className="font-mono text-[10px] tracking-widest text-[#EA580C] uppercase flex items-center gap-1.5 font-bold">
            <MessageSquareQuote size={12} />
            Mural de Citações Proeminentes
          </span>
          <span className="font-mono text-[10px] text-zinc-500">
            {index + 1} de {LITERARY_QUOTES.length}
          </span>
        </div>

        {/* Dynamic transition quote */}
        <div className="min-h-[140px] md:min-h-[120px] flex flex-col justify-center my-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="space-y-4 text-center md:text-left"
            >
              <blockquote className="font-serif text-lg md:text-xl font-medium tracking-tight text-zinc-100 leading-relaxed italic">
                &ldquo;{quote.text}&rdquo;
              </blockquote>
              
              <div>
                <cite className="not-italic font-mono text-xs font-bold text-orange-400 uppercase">
                  {quote.source}
                </cite>
                <p className="text-xs text-zinc-400 font-sans mt-1">
                  🔍 <span className="italic">{quote.context}</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel buttons */}
        <div className="flex justify-between items-center pt-2">
          {/* Quick Select Indicators */}
          <div className="flex gap-1.5">
            {LITERARY_QUOTES.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-orange-500" : "w-1.5 bg-zinc-800"
                }`}
                aria-label={`Ir para citação ${i + 1}`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={prev}
              className="p-1.5 rounded border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-850 hover:border-zinc-700 transition cursor-pointer"
              aria-label="Citação Anterior"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={next}
              className="p-1.5 rounded border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-850 hover:border-zinc-700 transition cursor-pointer"
              aria-label="Próxima citação"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
