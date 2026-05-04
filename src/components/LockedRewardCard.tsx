import { Lock } from 'lucide-react';

export default function LockedRewardCard() {
  return (
    <div id="locked-reward" className="group relative bg-white/50 rounded-3xl overflow-hidden border border-slate-100 p-5 opacity-60 h-full flex items-center min-h-[160px]">
      <div className="flex flex-col md:flex-row items-center gap-4 w-full h-full text-center md:text-left">
        <div className="relative w-20 h-20 rounded-2xl bg-slate-200 overflow-hidden shrink-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDal0boEDGTZbim9ahggLm-ER_1IwwA3UTwl7mYX2__QVRVi9jfjhqjUcuuBc6-R8k4QudrU7Bs99xWKcIe58uk-l8jrXNXl4KfvzRN10BS7EKWnlFjbO7RMw3npgg08Z1XIZkKqFBbuLi8UjSh9MsqFfFaZ8cBO5EVMne9tE5pHd4As0xTqs-_xftdoQatX1CLbQ4NjRxPymBWkeaZVKSuH8-Ct7PL5nfKwDB__cTWIaPqTLWHaDgQjLHWb768QSq_4hZ5Vo3kiXU" 
            alt="Gaming Headset" 
            className="w-full h-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center">
            <Lock className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="flex-1 w-full flex flex-col justify-center">
          <div className="flex justify-between items-center mb-1">
            <h3 className="text-sm font-bold text-slate-400">Gaming Headset</h3>
            <span className="text-slate-400 font-bold text-[10px]">5,000 XP</span>
          </div>
          <p className="text-slate-400 text-xs">Unlocks at Level 20</p>
          <div className="mt-4 md:mt-3 h-1 bg-slate-200 rounded-full w-full">
            <div className="h-full bg-slate-300 w-1/3 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
