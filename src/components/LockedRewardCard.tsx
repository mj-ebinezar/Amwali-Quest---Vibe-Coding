import { Lock } from 'lucide-react';

export default function LockedRewardCard() {
  return (
    <div id="locked-reward" className="group relative bg-white/50 rounded-3xl border border-slate-100 p-6 opacity-60 h-full flex flex-col items-center justify-center gap-4 min-h-[220px] text-center transition-all hover:opacity-80">
      <div className="relative w-16 h-16 rounded-2xl bg-slate-200 overflow-hidden shrink-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDal0boEDGTZbim9ahggLm-ER_1IwwA3UTwl7mYX2__QVRVi9jfjhqjUcuuBc6-R8k4QudrU7Bs99xWKcIe58uk-l8jrXNXl4KfvzRN10BS7EKWnlFjbO7RMw3npgg08Z1XIZkKqFBbuLi8UjSh9MsqFfFaZ8cBO5EVMne9tE5pHd4As0xTqs-_xftdoQatX1CLbQ4NjRxPymBWkeaZVKSuH8-Ct7PL5nfKwDB__cTWIaPqTLWHaDgQjLHWb768QSq_4hZ5Vo3kiXU" 
          alt="Gaming Headset" 
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center">
          <Lock className="w-5 h-5 text-white" />
        </div>
      </div>
      
      <div className="flex-1 w-full flex flex-col items-center mt-2">
        <h3 className="text-[15px] font-bold text-slate-500 mb-1">Gaming Headset</h3>
        <p className="text-slate-400 text-xs font-medium mb-3">Unlocks at Level 20</p>
        
        <div className="flex justify-center items-center gap-3 mt-auto w-full pt-2">
            <span className="text-slate-500 font-bold text-xs bg-slate-100 px-4 py-2 rounded-full">5,000 XP</span>
        </div>
      </div>
    </div>
  );
}
