import { LayoutDashboard, ArrowUpFromLine, ArrowDownToLine, FileText, ArrowLeftRight, BarChart3, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/stores/app-store";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { label: "Send", icon: ArrowUpFromLine, path: "/send" },
  { label: "Receive", icon: ArrowDownToLine, path: "/receive" },
  { label: "Invoices", icon: FileText, path: "/invoices" },
  { label: "Transactions", icon: ArrowLeftRight, path: "/transactions" },
  { label: "Analytics", icon: BarChart3, path: "/analytics" },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen, setSidebarOpen } = useAppStore();

  const handleNav = (path: string) => {
    navigate(path);
    setSidebarOpen(false);
  };

  const sidebarContent = (
    <aside className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center justify-between px-6 border-b border-glass-border">
        <button
          onClick={() => { navigate("/"); setSidebarOpen(false); }}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="font-heading text-sm font-bold text-on-primary">IP</span>
          </div>
          <span className="font-heading text-lg font-semibold">InjectPay</span>
        </button>
        {/* Close button (mobile only) */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden h-8 w-8 flex items-center justify-center rounded-lg hover:bg-glass cursor-pointer text-foreground/60 hover:text-foreground transition-colors"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1" role="navigation" aria-label="Main navigation">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 cursor-pointer",
                "hover:bg-glass",
                isActive
                  ? "bg-glass text-primary border-l-2 border-primary"
                  : "text-foreground/60 hover:text-foreground border-l-2 border-transparent"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-glass-border">
        <div className="glass rounded-lg p-3">
          <p className="text-xs text-foreground/40">Network</p>
          <p className="text-xs font-mono text-foreground/60 mt-0.5">Injective Testnet</p>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:h-screen lg:border-r lg:border-glass-border lg:bg-background/80 lg:backdrop-blur-xl">
        {sidebarContent}
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Scrim */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          {/* Drawer */}
          <div
            className="absolute inset-y-0 left-0 w-72 bg-background shadow-xl transition-transform duration-250"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}