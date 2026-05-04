const CATEGORIES = ["All Rewards", "Entertainment", "Lifestyle", "Gaming"];

interface CategoryTabsProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function CategoryTabs({ activeCategory, onSelectCategory }: CategoryTabsProps) {
  return (
    <section id="category-tabs" className="mb-6 overflow-x-auto no-scrollbar flex gap-3 pb-2 -mx-5 px-5 md:mx-0 md:px-0">
      {CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button 
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`whitespace-nowrap px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 ${
              isActive 
                ? "bg-primary text-white shadow-lg shadow-primary/20" 
                : "bg-white border border-slate-100 text-on-surface-variant hover:bg-slate-50"
            }`}
          >
            {category}
          </button>
        );
      })}
    </section>
  );
}
