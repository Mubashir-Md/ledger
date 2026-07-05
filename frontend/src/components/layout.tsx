import { NavLink, Outlet } from "react-router-dom";
import { Book, CheckSquare, Clock, Sparkles, Settings, Network } from "lucide-react";
import clsx from "clsx";

export function Layout() {
  const navItems = [
    { name: "Ledger", path: "/", icon: Book },
    { name: "Commitments", path: "/commitments", icon: CheckSquare },
    { name: "Timeline", path: "/timeline", icon: Clock },
    { name: "Memory", path: "/memory", icon: Network },
    { name: "Reflections", path: "/reflections", icon: Sparkles },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <div className="flex flex-col h-[100dvh] bg-background text-foreground overflow-hidden">
      <main className="flex-1 overflow-y-auto pt-32 pb-8">
        <div className="max-w-3xl mx-auto h-full px-4 sm:px-6">
          <Outlet />
        </div>
      </main>

      {/* Floating Top Navbar */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-3xl bg-surface border border-border rounded-2xl px-6 py-4 shadow-xl z-50 backdrop-blur-sm bg-surface/95">
        <nav className="flex justify-between items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  clsx(
                    "flex flex-col items-center gap-1.5 transition-colors duration-200",
                    isActive ? "text-primary" : "text-muted hover:text-foreground"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={22} strokeWidth={isActive ? 1.75 : 1.5} />
                    <span className="text-[10px] font-medium tracking-wide">{item.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
