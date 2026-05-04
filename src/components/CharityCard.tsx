import { Heart } from 'lucide-react';

export default function CharityCard() {
  return (
    <div id="charity-card" className="group bg-blue-50/50 rounded-3xl border-2 border-dashed border-primary-container/20 p-5 flex flex-col md:flex-row items-center gap-4 h-full min-h-[160px]">
      <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center shadow-sm shrink-0">
        <Heart className="w-8 h-8 text-red-500 fill-red-500" />
      </div>
      <div className="flex-1 w-full flex flex-col justify-center text-center md:text-left">
        <h3 className="text-sm font-bold text-on-surface leading-tight">Charity Donation (AED 20)</h3>
        <p className="text-xs text-on-surface-variant mb-3">Support Red Crescent</p>
        <div className="flex justify-between items-center mt-auto">
          <span className="font-bold text-primary text-sm">400 XP</span>
          <button className="px-5 py-2 bg-primary/10 text-primary rounded-full text-xs font-bold hover:bg-primary/20 transition-all">
            Donate
          </button>
        </div>
      </div>
    </div>
  );
}
