import { Bell } from 'lucide-react';

export default function TopAppBar() {
  return (
    <header id="top-app-bar" className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 shadow-[0_4px_20px_-2px_rgba(0,85,170,0.05)]">
      <div className="flex justify-between items-center px-5 md:px-8 h-16 w-full max-w-md md:max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXT2zUlaUD7QLmLAbc3NdQZmW0AcM4QAwzoiFIQ2FZy7N_4ZXhkp08nJP1Zl2C5_AnZDLGvIV7u4_aHqNK5efhJ9BgVWC4OLI5UgE2oiTC4X4OQljrj_vwxW-8Xsz96Pj3tvdhu7k1RPfvo7Iw-EApMn3Nx6YbpQSdToK3EMzHqO512WCtUbc_jKwad_J6Y7AGRYPoh-5px1TeKQVc2jqegY7x0pzXlyVAfAPvFoC4ZzMeUmKoIQZY-sIZQQuR8fMsPB1RDSBAIs4" 
              alt="User Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-xl font-extrabold tracking-tighter text-primary-container">Amwali Quest</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-blue-50 transition-all active:scale-95">
          <Bell className="w-6 h-6 text-primary-container" />
        </button>
      </div>
    </header>
  );
}
