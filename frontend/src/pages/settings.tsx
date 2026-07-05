import { useState, useEffect } from "react";
import { useTheme } from "../components/theme-provider";
import { Moon, Sun, Monitor, Bell, Cloud } from "lucide-react";
import { SignInButton, UserButton, useAuth } from "@clerk/react";
import clsx from "clsx";

const SCHEDULE_OPTIONS = [
  { id: 'morning', label: 'Morning' },
  { id: 'afternoon', label: 'Afternoon' },
  { id: 'evening', label: 'Evening' },
  { id: 'night', label: 'Night' },
];

const HAS_CLERK = !!import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

function CloudSyncSection() {
  const { isSignedIn } = useAuth();
  
  return (
    <section>
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted mb-4 px-2">Cloud Sync & Backup</h2>
      <div className="bg-surface border border-border rounded-card p-6">
        <div className="flex items-center">
          <Cloud className="text-muted mr-4" size={22} strokeWidth={1.5} />
          <div className="flex-1">
            <h3 className="text-primary font-medium text-[15px]">Account</h3>
            <p className="text-muted text-[13px] mt-1">Sign in to sync across devices</p>
          </div>
          <div>
            {isSignedIn ? (
              <UserButton />
            ) : (
              <SignInButton mode="modal">
                <button className="px-4 py-2 bg-primary text-background rounded-full font-medium text-[14px]">
                  Sign In
                </button>
              </SignInButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Settings() {
  const { theme, setTheme } = useTheme();

  const [schedule, setSchedule] = useState<string[]>([]);
  const [isManual, setIsManual] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('reflection_schedule') || '["evening"]';
    try {
      const parsed = JSON.parse(saved);
      if (parsed.includes('manual')) {
        setIsManual(true);
        setSchedule([]);
      } else {
        setIsManual(false);
        setSchedule(parsed);
      }
    } catch {
      setSchedule(['evening']);
    }
  }, []);

  const saveSettings = (newSchedule: string[], manual: boolean) => {
    const toSave = manual ? ['manual'] : newSchedule;
    localStorage.setItem('reflection_schedule', JSON.stringify(toSave));
    // In a real web app with Push API, we would request notification permissions here.
  };

  const toggleOption = (id: string) => {
    if (isManual) return;
    
    let newSchedule = [...schedule];
    if (newSchedule.includes(id)) {
      newSchedule = newSchedule.filter(x => x !== id);
    } else {
      newSchedule.push(id);
    }
    
    if (newSchedule.length === 0) {
      newSchedule = ['evening'];
    }
    
    setSchedule(newSchedule);
    saveSettings(newSchedule, false);
  };

  const toggleManual = (value: boolean) => {
    setIsManual(value);
    if (value) {
      setSchedule([]);
      saveSettings([], true);
    } else {
      const defaultSchedule = ['evening'];
      setSchedule(defaultSchedule);
      saveSettings(defaultSchedule, false);
    }
  };

  const ThemeButton = ({ value, icon: Icon, label }: { value: "light" | "dark" | "system", icon: any, label: string }) => {
    const isActive = theme === value;
    return (
      <button
        onClick={() => setTheme(value)}
        className={clsx(
          "flex items-center gap-4 w-full p-4 rounded-card text-[15px] transition-all duration-300 ease-out",
          isActive 
            ? "bg-surface-secondary text-primary font-medium" 
            : "bg-surface text-secondary hover:text-primary hover:bg-surface-secondary/50"
        )}
      >
        <Icon size={20} strokeWidth={1.5} />
        {label}
      </button>
    );
  };

  return (
    <div className="py-12 px-2 max-w-lg mx-auto h-full space-y-12 pb-24">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-primary mb-3">Settings</h1>
        <p className="text-secondary text-[15px] max-w-sm leading-relaxed">
          Configure your ledger experience.
        </p>
      </header>

      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted mb-4 px-2">Appearance</h2>
        <div className="space-y-2">
          <ThemeButton value="system" icon={Monitor} label="System" />
          <ThemeButton value="light" icon={Sun} label="Light" />
          <ThemeButton value="dark" icon={Moon} label="Dark" />
        </div>
      </section>

      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted mb-4 px-2">Reflection Schedule</h2>
        
        <div className="bg-surface border border-border rounded-card p-6">
          <div className="flex items-center mb-8">
            <Bell className="text-muted mr-4" size={22} strokeWidth={1.5} />
            <div className="flex-1">
              <h3 className="text-primary font-medium text-[15px]">Manual Only</h3>
              <p className="text-muted text-[13px] mt-1">Never send reminders</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={isManual} onChange={(e) => toggleManual(e.target.checked)} />
              <div className="w-11 h-6 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-4">Scheduled Times</h4>
          <div className="flex flex-wrap gap-3">
            {SCHEDULE_OPTIONS.map(opt => {
              const isActive = schedule.includes(opt.id) && !isManual;
              return (
                <button
                  key={opt.id}
                  disabled={isManual}
                  onClick={() => toggleOption(opt.id)}
                  className={clsx(
                    "px-4 py-2 rounded-full border text-[14px] font-medium transition-colors",
                    isActive 
                      ? "bg-primary border-primary text-background"
                      : "bg-transparent border-border text-secondary",
                    isManual && "opacity-40 cursor-not-allowed"
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {HAS_CLERK ? (
        <CloudSyncSection />
      ) : (
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted mb-4 px-2">Cloud Sync & Backup</h2>
          <div className="bg-surface border border-border rounded-card p-6 opacity-60">
            <div className="flex items-center">
              <Cloud className="text-muted mr-4" size={22} strokeWidth={1.5} />
              <div className="flex-1">
                <h3 className="text-primary font-medium text-[15px]">Account</h3>
                <p className="text-muted text-[13px] mt-1">Cloud sync is unavailable (Missing API Key)</p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
