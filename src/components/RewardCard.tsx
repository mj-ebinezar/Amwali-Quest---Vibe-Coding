import { Ticket, Car } from 'lucide-react';
import { motion } from 'motion/react';

interface RewardCardProps {
  id: string;
  title: string;
  subtitle: string;
  xp: number;
  image: string;
  type: 'cinema' | 'transport';
}

export default function RewardCard({ id, title, subtitle, xp, image, type }: RewardCardProps) {
  const Icon = type === 'cinema' ? Ticket : Car;

  return (
    <motion.div 
      whileTap={{ scale: 0.98 }}
      className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-[0_8px_30px_rgba(0,85,170,0.04)] hover:shadow-xl transition-all duration-300"
    >
      <div className="relative h-48 w-full">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 shadow-sm">
          <span className="text-xs font-bold text-secondary">{xp.toLocaleString()} XP</span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-on-surface tracking-tight">{title}</h3>
            <p className="text-sm text-on-surface-variant">{subtitle}</p>
          </div>
          <Icon className="w-5 h-5 text-secondary" />
        </div>
        <button className="w-full mt-4 py-3.5 bg-secondary hover:bg-primary text-white rounded-2xl font-bold text-sm transition-all shadow-md shadow-secondary/10">
          Redeem
        </button>
      </div>
    </motion.div>
  );
}
