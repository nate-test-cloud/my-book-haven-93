import { Search, Bell } from "lucide-react";

const TopSearchBar = () => {
  return (
    <header className="sticky top-0 z-20 bg-card/80 backdrop-blur-md border-b border-border px-6 py-3 flex items-center gap-4">
      <div className="relative flex-1 max-w-xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search books by name, author, or category..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary border-none text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:bg-card transition-all duration-300"
        />
      </div>
      <button className="relative h-10 w-10 rounded-xl bg-secondary flex items-center justify-center hover:bg-muted hover:scale-105 active:scale-95 transition-all duration-300">
        <Bell className="h-[18px] w-[18px] text-muted-foreground" />
        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary" />
      </button>
    </header>
  );
};

export default TopSearchBar;
