import { Heart } from 'lucide-react';

export default function CharityCard() {
  return (
    <div id="charity-card" className="group bg-blue-50/50 rounded-3xl border-2 border-dashed border-primary-container/20 p-6 flex flex-col items-center justify-center gap-4 h-full min-h-[220px] text-center transition-all hover:bg-blue-50/80">
      <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm shrink-0">
        <Heart className="w-7 h-7 text-red-500 fill-red-500" />
      </div>
      <div className="flex-1 w-full flex flex-col items-center mt-2">
        <h3 className="text-[15px] font-bold text-on-surface leading-tight mb-1 line-clamp-2">Charity Donation (AED 20)</h3>
        <p className="text-xs text-on-surface-variant mb-4">Support Red Crescent</p>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-auto w-full pt-2">
          <span className="font-bold text-primary text-sm whitespace-nowrap">400 XP</span>
          <button className="px-5 py-2 bg-primary/10 text-primary rounded-full text-xs font-bold hover:bg-primary/20 transition-all active:scale-[0.98]">
            Donate
          </button>
        </div>
      </div>
    </div>
  );
}
