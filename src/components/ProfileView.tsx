import { Settings, ChevronRight, Flame, Shield, Award, CreditCard, HelpCircle, History, User } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProfileView() {
  const stats = [
    { label: 'Day Streak', value: '14', icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'Explorer', value: 'Lvl 12', icon: Award, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Security', value: 'High', icon: Shield, color: 'text-green-500', bg: 'bg-green-50' },
  ];

  const menuItems = [
    { icon: User, label: 'Personal Information', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: CreditCard, label: 'Cards & Accounts', color: 'text-purple-500', bg: 'bg-purple-50' },
    { icon: History, label: 'Reward History', color: 'text-teal-500', bg: 'bg-teal-50' },
    { icon: Settings, label: 'Settings & Preferences', color: 'text-slate-500', bg: 'bg-slate-100' },
    { icon: HelpCircle, label: 'Help & Support', color: 'text-rose-500', bg: 'bg-rose-50' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
      {/* Profile Header section */}
      <div className="md:col-span-4 flex flex-col items-center bg-white rounded-[32px] p-8 mb-6 md:mb-0 border border-slate-100 shadow-[0_8px_30px_rgba(0,85,170,0.04)] relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-primary/5 to-transparent"></div>
        
        <div className="relative w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-primary to-secondary-container mb-4 shadow-lg shadow-primary/20">
          <div className="w-full h-full rounded-full border-4 border-white overflow-hidden bg-white">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXT2zUlaUD7QLmLAbc3NdQZmW0AcM4QAwzoiFIQ2FZy7N_4ZXhkp08nJP1Zl2C5_AnZDLGvIV7u4_aHqNK5efhJ9BgVWC4OLI5UgE2oiTC4X4OQljrj_vwxW-8Xsz96Pj3tvdhu7k1RPfvo7Iw-EApMn3Nx6YbpQSdToK3EMzHqO512WCtUbc_jKwad_J6Y7AGRYPoh-5px1TeKQVc2jqegY7x0pzXlyVAfAPvFoC4ZzMeUmKoIQZY-sIZQQuR8fMsPB1RDSBAIs4" 
              alt="User Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-on-surface mb-1">Amwali</h2>
        <p className="text-sm font-semibold text-on-surface-variant bg-slate-100 px-3 py-1 rounded-full">@amwali_explorer</p>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 w-full mt-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center bg-surface py-4 px-2 rounded-[20px] border border-slate-50">
              <div className={`w-12 h-12 ${stat.bg} rounded-full flex items-center justify-center mb-3`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className="text-lg font-bold text-on-surface leading-none mb-1.5 text-center">{stat.value}</span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 text-center leading-tight break-words">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="md:col-span-8 flex flex-col gap-6">
      {/* Settings Menu */}
      <div className="bg-white rounded-[32px] p-3 border border-slate-100 shadow-[0_8px_30px_rgba(0,85,170,0.04)]">
        {menuItems.map((item, i) => (
          <button 
            key={i} 
            className={`w-full flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-all active:scale-[0.98] ${i !== menuItems.length - 1 ? 'border-b border-slate-50/50' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-11 h-11 ${item.bg} rounded-[14px] flex items-center justify-center`}>
                <item.icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <span className="font-bold text-[15px] text-on-surface">{item.label}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300" />
          </button>
        ))}
      </div>
      
      {/* Log Out Button */}
      <div className="mt-2 px-2">
        <button className="w-full py-4 text-error bg-error/5 hover:bg-error/10 font-bold rounded-2xl transition-colors active:scale-[0.98]">
          Log Out
        </button>
      </div>
      </div>
      </div>
    </motion.div>
  );
}
