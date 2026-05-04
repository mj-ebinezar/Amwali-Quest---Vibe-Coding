import { TrendingUp, Zap, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface Goal {
  id: number;
  title: string;
  saved: number;
  target: number;
  image: string;
  xpReward: number;
}

interface Props {
  goal: Goal;
  onBack: () => void;
}

export default function GoalDetailView({ goal, onBack }: Props) {
  const progressPercent = Math.min((goal.saved / goal.target) * 100, 100);
  const strokeDasharray = 2 * Math.PI * 120; // r=120
  const strokeDashoffset = strokeDasharray - (progressPercent / 100) * strokeDasharray;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pb-6"
    >
      <div className="flex items-center mb-6">
        <button 
          onClick={onBack} 
          className="flex items-center gap-1 text-secondary font-bold text-sm bg-white border border-slate-100 px-3 py-1.5 rounded-full shadow-[0_4px_10px_rgba(0,85,170,0.05)] hover:bg-slate-50 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> 
          Back to Goals
        </button>
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start md:justify-center gap-8 md:gap-16 max-w-5xl mx-auto mt-4 px-4 w-full">
        {/* Progress Circle & Image */}
        <div className="relative w-72 h-72 mb-6 md:mb-0 shrink-0 mx-auto md:mx-0 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90 drop-shadow-sm absolute inset-0" viewBox="0 0 260 260">
            <circle 
              cx="130" cy="130" r="120" 
              fill="transparent" 
              stroke="#e5eeff" 
              strokeWidth="14" 
            />
            <circle 
              cx="130" cy="130" r="120" 
              fill="transparent" 
              stroke="#005fae"
              strokeWidth="14" 
              strokeLinecap="round"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          
          <div className="relative z-10 w-[210px] h-[210px] rounded-full overflow-hidden border-8 border-transparent shadow-[inset_0_4px_20px_rgba(0,0,0,0.1)] bg-surface">
             <img src={goal.image} alt={goal.title} className="w-full h-full object-cover" />
          </div>

          <div className="absolute top-2 right-4 z-20 bg-[#00c875] text-white px-3 py-1 rounded-full font-bold text-xs shadow-md border-2 border-white tracking-wide">
            {progressPercent.toFixed(0)}% READY
          </div>
        </div>

        <div className="flex-1 w-full text-center md:text-left flex flex-col md:items-start items-center">
        {/* Title and Amounts */}
        <h2 className="text-2xl md:text-4xl font-black text-on-surface uppercase tracking-tight mb-2">
          {goal.title}
        </h2>
        <div className="flex items-baseline gap-2 mb-6">
          <span className="text-[28px] font-bold text-primary">AED {goal.saved.toLocaleString()}</span>
          <span className="text-lg font-medium text-slate-400">/ AED {goal.target.toLocaleString()}</span>
        </div>

        {/* XP Badge */}
        <div className="bg-surface-variant text-primary px-5 py-2 rounded-full font-bold text-sm flex items-center gap-2 mb-8">
          <Zap className="w-4 h-4 fill-primary" />
          +{goal.xpReward} XP REWARD
        </div>

        {/* Action Buttons */}
        <p className="text-xs font-bold text-slate-500 tracking-wider uppercase mb-3">Execute Your Move</p>
        <div className="grid grid-cols-2 gap-4 w-full mb-6">
          <button className="flex flex-col items-center justify-center py-5 bg-white border border-slate-100 rounded-[20px] shadow-[0_8px_30px_rgba(0,85,170,0.04)] hover:border-primary/30 transition-all active:scale-[0.98]">
            <span className="text-[22px] font-bold text-primary tracking-tight mb-1">+ AED 100</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Quick Save</span>
          </button>
          <button className="flex flex-col items-center justify-center py-5 bg-primary text-white rounded-[20px] shadow-[0_8px_20px_rgba(0,85,170,0.25)] hover:bg-primary-container transition-all active:scale-[0.98]">
            <span className="text-[22px] font-bold tracking-tight mb-1">+ AED 200</span>
            <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest">Power Save</span>
          </button>
        </div>

        {/* Streak Item */}
        <div className="w-full bg-white border border-slate-100 rounded-[20px] p-5 flex items-center gap-4 shadow-[0_8px_30px_rgba(0,85,170,0.04)]">
          <div className="w-12 h-12 rounded-[14px] bg-white border border-slate-100 shadow-sm flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6 text-secondary" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-on-surface text-[15px]">Smart Streak</h4>
            <p className="text-xs text-on-surface-variant font-medium">Save for 5 days straight</p>
          </div>
          <div className="font-bold text-[#00c875] text-[15px]">
            +50 XP
          </div>
        </div>
        </div>
      </div>
    </motion.div>
  );
}
