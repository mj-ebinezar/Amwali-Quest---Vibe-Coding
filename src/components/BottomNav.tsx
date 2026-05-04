import { User, Trophy, Target, Store } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
}

export default function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  const tabs = [
    { name: 'Store', icon: Store },
    { name: 'Quests', icon: Trophy },
    { name: 'Goals', icon: Target },
    { name: 'Profile', icon: User },
  ];

  return (
    <nav id="bottom-nav" className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-2xl border-t border-slate-100 rounded-t-3xl shadow-[0_-8px_30px_rgba(0,85,170,0.08)] md:hidden">
      <div className="flex justify-around items-center px-4 pt-3 pb-8 max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.name;
          return (
            <button 
              key={tab.name}
              onClick={() => onSelectTab(tab.name)}
              className={`flex flex-col items-center justify-center gap-1 group px-4 py-2 transition-all duration-200 ${
                isActive 
                  ? "text-primary bg-blue-50/50 rounded-2xl" 
                  : "text-slate-400 hover:text-primary"
              }`}
            >
              <tab.icon className={`w-6 h-6 ${isActive ? "fill-primary/10" : ""}`} />
              <span className="text-[10px] font-bold tracking-wider uppercase">{tab.name}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
