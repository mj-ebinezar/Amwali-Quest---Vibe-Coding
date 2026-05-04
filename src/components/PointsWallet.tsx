import { Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function PointsWallet() {
  return (
    <section id="points-wallet" className="mb-8">
      <div className="relative overflow-hidden rounded-[28px] bg-primary p-6 shadow-xl shadow-primary/20">
        {/* Decorative background elements */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-secondary-container/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        
        <div className="relative z-10">
          <p className="text-[10px] text-white/70 mb-1 uppercase tracking-widest font-bold">Available Balance</p>
          <div className="flex items-end gap-2 mb-4">
            <span className="text-4xl font-bold text-white tracking-tight">2,450</span>
            <span className="text-xl font-semibold text-white/80 pb-1">XP</span>
          </div>
          
          <div className="h-1.5 w-full bg-white/20 rounded-full mb-3 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '75%' }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-secondary-container rounded-full"
            />
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-white/70 text-xs font-semibold">Level 12 • Explorer</span>
            <div className="flex items-center gap-1 bg-white/15 px-3 py-1 rounded-full backdrop-blur-md border border-white/10 shadow-sm">
              <Zap className="w-3.5 h-3.5 text-white" fill="currentColor" />
              <span className="text-white text-[11px] font-bold">Store Active</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
