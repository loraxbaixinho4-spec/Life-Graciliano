import { motion } from "motion/react";
import { BookOpen, Feather } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-zinc-800 pb-8 pt-6 mb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Editorial Pill */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-xs font-mono tracking-widest text-orange-500 uppercase"
        >
          <Feather size={14} className="stroke-[2.5]" />
          <span>Caderno de Crítica Literária</span>
        </motion.div>
        
        {/* Location & Time Stamp */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-xs font-mono text-zinc-500 flex items-center gap-1"
        >
          <span>Quebrangulo → Palmeira dos Índios → São Petersburgo</span>
        </motion.div>
      </div>

      <div className="mt-8 text-center md:text-left">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-zinc-100 leading-[1.1]"
        >
          Graciliano Ramos
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "100px" }}
          transition={{ delay: 0.4, duration: 1 }}
          className="h-[2px] bg-orange-500 my-6 mx-auto md:mx-0"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mt-4">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-8 font-serif text-xl md:text-2xl text-zinc-400 italic leading-relaxed font-light"
          >
            "A palavra não foi feita para enfeitar, brilhando como ouro falso; a palavra foi feita para dizer."
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="md:col-span-4 flex justify-center md:justify-end"
          >
            <div className="bg-zinc-900/60 border border-zinc-800 p-3 rounded-lg flex items-center gap-3 text-zinc-300 w-full md:w-auto">
              <BookOpen size={20} className="text-orange-500 shrink-0" />
              <div className="text-left font-mono text-[10px] leading-snug">
                <span className="block font-bold text-zinc-100 uppercase">Paralelo Literário</span>
                O Realismo Seco Nordestino e o Subsolo Russo
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
