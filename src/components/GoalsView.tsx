import { useState } from 'react';
import { Plus, Target, Check, Plane, Laptop, Gamepad2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import GoalDetailView from './GoalDetailView';

export default function GoalsView() {
  const [selectedGoal, setSelectedGoal] = useState<any>(null);

  const goals = [
    {
      id: 1,
      title: 'MacBook Pro',
      saved: 4500,
      target: 8000,
      icon: Laptop,
      color: 'text-blue-500',
      bg: 'bg-blue-50',
      image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=650&w=940',
      xpReward: 500,
    },
    {
      id: 2,
      title: 'Summer Trip to Japan',
      saved: 2100,
      target: 12000,
      icon: Plane,
      color: 'text-purple-500',
      bg: 'bg-purple-50',
      image: 'https://images.pexels.com/photos/161164/fuji-mountain-fuji-japan-161164.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      xpReward: 1000,
    },
    {
      id: 3,
      title: 'PlayStation 5',
      saved: 1800,
      target: 2200,
      icon: Gamepad2,
      color: 'text-green-500',
      bg: 'bg-green-50',
      image: 'https://images.pexels.com/photos/13401569/pexels-photo-13401569.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      xpReward: 250,
      completed: false,
    }
  ];

  if (selectedGoal) {
    return <GoalDetailView goal={selectedGoal} onBack={() => setSelectedGoal(null)} />;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-6 h-full"
    >
      <div className="flex justify-between items-end mb-6 px-2">
        <div>
          <h2 className="text-2xl font-bold text-on-surface mb-1 tracking-tight">Your Goals</h2>
          <p className="text-sm font-medium text-on-surface-variant">You have saved <span className="font-bold text-primary">AED 8,400</span></p>
        </div>
        <button className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center shadow-[0_8px_20px_rgba(0,85,170,0.25)] hover:bg-primary-container transition-all active:scale-95 shrink-0">
          <Plus className="w-6 h-6 outline-2" />
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch auto-rows-fr">
        {goals.map(goal => {
          const progress = Math.min((goal.saved / goal.target) * 100, 100);
          
          return (
            <div 
              key={goal.id} 
              onClick={() => setSelectedGoal(goal)}
              className={`cursor-pointer group bg-white rounded-[24px] p-5 border shadow-[0_8px_30px_rgba(0,85,170,0.04)] hover:shadow-lg transition-all duration-300 flex flex-col h-full ${
                goal.completed ? 'border-green-100 shadow-green-500/5' : 'border-slate-100'
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-14 h-14 ${goal.bg} rounded-2xl flex items-center justify-center shrink-0`}>
                  <goal.icon className={`w-7 h-7 ${goal.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[16px] font-bold text-on-surface truncate pr-2">{goal.title}</h3>
                  <p className="text-xs text-on-surface-variant font-semibold mt-0.5">
                    AED {goal.saved.toLocaleString()} <span className="text-slate-300 mx-1 font-normal">/</span> AED {goal.target.toLocaleString()}
                  </p>
                </div>
                {goal.completed && (
                  <div className="w-8 h-8 bg-green-50 rounded-full flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-green-500 outline-2" />
                  </div>
                )}
              </div>
              
              <div className="relative h-2.5 w-full bg-slate-100 rounded-full overflow-hidden mt-auto mb-4">
                <div 
                  className={`absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ${
                    goal.completed ? 'bg-green-500' : 'bg-primary'
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
              
              <div className="flex justify-between items-center text-[11px] font-extrabold tracking-wide uppercase">
                <span className={goal.completed ? 'text-green-600' : 'text-primary'}>
                  {progress.toFixed(0)}% Completed
                </span>
                {!goal.completed && (
                  <span className="text-on-surface-variant">
                    AED {(goal.target - goal.saved).toLocaleString()} left
                  </span>
                )}
                {goal.completed && (
                  <span className="text-green-600">Goal Reached!</span>
                )}
              </div>
            </div>
          );
        })}

        <button className="w-full mt-2 border-2 border-dashed border-slate-200 rounded-[24px] p-6 flex flex-col items-center justify-center gap-3 text-slate-400 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all active:scale-[0.98]">
          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <span className="text-sm font-bold">Create new goal</span>
        </button>
      </div>
    </motion.div>
  );
}
