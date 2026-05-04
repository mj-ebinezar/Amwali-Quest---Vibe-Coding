import { User, Trophy, Target, Store } from 'lucide-react';

interface Props {
  activeTab: string;
  onSelectTab: (tab: string) => void;
}

export default function DesktopSidebar({ activeTab, onSelectTab }: Props) {
  const tabs = [
    { name: 'Store', icon: Store },
    { name: 'Quests', icon: Trophy },
    { name: 'Goals', icon: Target },
    { name: 'Profile', icon: User },
  ];

  return (
    <aside className="hidden md:flex flex-col w-72 shrink-0 bg-transparent">
      <div className="sticky top-16 flex flex-col h-[calc(100vh-4rem)] bg-white border-r border-slate-100 p-6 z-40 overflow-y-auto">
      <div className="space-y-2 mt-4">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.name;
          return (
            <button
              key={tab.name}
              onClick={() => onSelectTab(tab.name)}
              className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all duration-200 ${
                isActive
                  ? "bg-blue-50/50 text-primary border border-primary/10 shadow-[0_4px_10px_rgba(0,85,170,0.05)]"
                  : "text-slate-400 hover:text-primary hover:bg-slate-50"
              }`}
            >
              <tab.icon className={`w-5 h-5 ${isActive ? "fill-primary/20" : ""}`} />
              <span className="uppercase tracking-widest text-[11px]">{tab.name}</span>
            </button>
          );
        })}
      </div>
      
      <div className="mt-auto pb-4">
         <div className="bg-gradient-to-tr from-primary to-secondary-container rounded-2xl p-5 text-white shadow-xl shadow-primary/20 relative overflow-hidden">
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
            <h4 className="font-bold text-sm mb-1 relative z-10">Amwali Pro</h4>
            <p className="text-xs text-white/80 mb-4 line-clamp-2 relative z-10">Upgrade to unlock exclusive rewards and custom card designs.</p>
            <button className="bg-white text-primary text-xs font-bold py-2.5 px-4 rounded-xl w-full active:scale-95 transition-all relative z-10">Upgrade Now</button>
         </div>
      </div>
      </div>
    </aside>
  );
}
