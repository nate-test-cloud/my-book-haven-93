import {
  LayoutDashboard,
  BookOpen,
  BookCheck,
  Clock,
  Monitor,
  ShoppingCart,
  Settings,
  LogOut,
} from "lucide-react";

const mainItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: BookOpen, label: "Browse Books" },
  { icon: BookCheck, label: "Issued Books" },
  { icon: Clock, label: "Return Deadlines" },
  { icon: Monitor, label: "Online Reading" },
  { icon: ShoppingCart, label: "My Purchases" },
];

const toolItems = [
  { icon: Settings, label: "Settings" },
  { icon: LogOut, label: "Logout" },
];

const DashboardSidebar = () => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-card border-r border-border flex flex-col z-30 max-lg:hidden">
      <div className="p-6 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-foreground tracking-tight">BookShelf</span>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {mainItems.map((item) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-300 ${
              item.active
                ? "sidebar-item-active"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground hover:translate-x-1"
            }`}
          >
            <item.icon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-110" />
            <span>{item.label}</span>
          </button>
        ))}

        <div className="pt-6 pb-2 px-4">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Tools
          </span>
        </div>

        {toolItems.map((item) => (
          <button
            key={item.label}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-muted-foreground hover:bg-secondary hover:text-foreground hover:translate-x-1 transition-all duration-300"
          >
            <item.icon className="h-[18px] w-[18px]" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-2">
          <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">John Doe</p>
            <p className="text-xs text-muted-foreground truncate">john@email.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
