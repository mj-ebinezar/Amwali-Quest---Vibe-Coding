import { Trophy, CheckCircle2, CircleDashed, Gift } from 'lucide-react';
import { motion } from 'motion/react';

export default function QuestsView() {
  const quests = [
    {
      id: 1,
      title: 'First Login of the Week',
      description: 'Log in to your account',
      progress: 1,
      total: 1,
      xp: 50,
      completed: true,
      icon: CheckCircle2,
      color: 'text-green-500',
      bg: 'bg-green-50',
    },
    {
      id: 2,
      title: 'Coffee Lover',
      description: 'Pay at 3 cafes using your card',
      progress: 1,
      total: 3,
      xp: 150,
      completed: false,
      icon: CircleDashed,
      color: 'text-secondary',
      bg: 'bg-blue-50',
    },
    {
      id: 3,
      title: 'Smart Saver',
      description: 'Transfer AED 200 to savings goal',
      progress: 0,
      total: 1,
      xp: 300,
      completed: false,
      icon: Gift,
      color: 'text-tertiary',
      bg: 'bg-slate-100',
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-6"
    >
      <div className="mb-6 bg-white rounded-[24px] p-6 border border-slate-100 shadow-[0_8px_30px_rgba(0,85,170,0.04)] flex flex-col md:flex-row md:items-center gap-6">
        <div className="flex-1 flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center shadow-inner">
            <Trophy className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-on-surface">Weekly Quests</h2>
            <p className="text-sm text-on-surface-variant font-medium">Ends in 3 days</p>
          </div>
        </div>
        <div className="flex-1 w-full md:max-w-sm">
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-2">
            <div className="bg-primary h-full w-1/3 rounded-full" />
          </div>
          <p className="text-xs text-right text-on-surface-variant font-bold">1 of 3 completed</p>
        </div>
      </div>

      <div className="flex flex-col">
        <h3 className="font-bold text-on-surface px-2 text-lg mb-4">Active Quests</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {quests.map(quest => (
          <div 
            key={quest.id} 
            className="group bg-white rounded-[24px] p-5 border border-slate-100 shadow-[0_4px_20px_-2px_rgba(0,85,170,0.03)] hover:shadow-lg transition-all duration-300 h-full flex flex-col"
          >
            <div className="flex items-start gap-4 flex-1">
              <div className={`w-12 h-12 ${quest.bg} rounded-2xl flex items-center justify-center shrink-0`}>
                <quest.icon className={`w-6 h-6 ${quest.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-[15px] text-on-surface truncate pr-2">{quest.title}</h4>
                  <span className="shrink-0 font-extrabold text-[11px] text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    +{quest.xp} XP
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant mb-4 font-medium">{quest.description}</p>
                
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${quest.completed ? 'bg-green-500' : 'bg-secondary'}`}
                      style={{ width: `${(quest.progress / quest.total) * 100}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-bold text-slate-400">
                    {quest.progress}/{quest.total}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
        </div>
      </div>
    </motion.div>
  );
}
