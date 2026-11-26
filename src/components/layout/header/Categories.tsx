import { ChevronDown } from "lucide-react";

const navItems = ['New in', 'Women', 'Men', 'Home & Garden', 'Brands'];
function Categories() {
  return (
    <div className="relative group">
      <button
        type="button"
        className="flex items-center gap-1 text-[16px] font-medium text-ink"
        aria-haspopup="true"
      >
        Categories
        <ChevronDown className="group-hover:rotate-180 transition-all duration-500" size={20} />
      </button>
      <div className="invisible absolute left-0 top-full z-40 w-56 rounded-b-lg border border-line bg-white py-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        {navItems.map((item) => (
          <a
            key={item}
            href="#product"
            className="block px-4 py-2 text-sm text-ink-muted hover:bg-canvas hover:text-ink"
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

export default Categories;
