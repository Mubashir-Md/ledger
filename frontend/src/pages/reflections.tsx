import { useState, useEffect } from "react";
import { Sparkles, CheckCircle2, Circle, ChevronDown, ChevronUp } from "lucide-react";
import { ReflectionService } from "@/services";
import { Reflection } from "@/db/schema";

const LOADING_MESSAGES = [
  "Ledger is reflecting...",
  "Reviewing today's entries...",
  "Connecting your commitments...",
  "Remembering previous reflections..."
];

export function Reflections() {
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [isReflecting, setIsReflecting] = useState(false);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<string | number | null>(null);

  useEffect(() => {
    fetchReflections();
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isReflecting) {
      interval = setInterval(() => {
        setLoadingMessageIndex(prev => (prev + 1) % LOADING_MESSAGES.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isReflecting]);

  const fetchReflections = async () => {
    try {
      const data = await ReflectionService.getReflections();
      setReflections(data);
    } catch (e) {
      console.error("Failed to load local reflections", e);
    }
  };

  const handleReflect = async () => {
    setIsReflecting(true);
    setLoadingMessageIndex(0);

    try {
      const newReflection = await ReflectionService.reflect();
      setReflections([newReflection, ...reflections]);
    } catch (e) {
      console.error("Reflection failed:", e);
      alert("There was a calm interruption. Could not reflect right now.");
    } finally {
      setIsReflecting(false);
    }
  };

  const toggleExpand = (id: string | number | undefined) => {
    if (id === undefined) return;
    setExpandedId(prev => prev === id ? null : id);
  };

  const latestReflection = reflections.length > 0 ? reflections[0] : null;

  return (
    <div className="pb-24 px-4 sm:px-8 max-w-3xl mx-auto min-h-full">
      <header className="mb-12 pt-12 flex flex-col items-center">
        <h1 className="text-4xl font-semibold tracking-tight text-primary mb-2">Today's Reflection</h1>
        <p className="text-muted text-sm uppercase tracking-wider">
          {latestReflection && latestReflection.createdAt 
            ? `Last reflected: ${new Date(latestReflection.createdAt).toLocaleDateString()} • ${new Date(latestReflection.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
            : "You haven't reflected yet"}
        </p>
      </header>

      {!isReflecting ? (
        <div className="flex justify-center mb-16 animate-fade-in-up">
          <button 
            onClick={handleReflect}
            className="flex items-center gap-3 bg-primary text-background px-8 py-4 rounded-full shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            <Sparkles size={20} strokeWidth={1.5} />
            <span className="font-medium text-lg tracking-wide">Reflect</span>
          </button>
        </div>
      ) : (
        <div className="flex justify-center mb-16 py-4 animate-fade-in">
          <p className="text-secondary italic text-lg tracking-wide animate-pulse transition-all">
            {LOADING_MESSAGES[loadingMessageIndex]}
          </p>
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-muted text-xs font-medium uppercase tracking-widest ml-4">Reflection History</h2>
      </div>

      <div className="space-y-4">
        {reflections.map((reflection, i) => {
          const isExpanded = expandedId === reflection.id;
          return (
            <div 
              key={reflection.id || i}
              className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm hover:border-accent/50 transition-colors duration-300 animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <button 
                onClick={() => toggleExpand(reflection.id)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <div>
                  <p className="text-[10px] text-muted font-medium uppercase tracking-widest mb-1.5">
                    {reflection.createdAt ? new Date(reflection.createdAt).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) : 'Today'}
                  </p>
                  <h3 className="text-lg font-medium text-primary tracking-wide">
                    {reflection.title}
                  </h3>
                </div>
                {isExpanded ? (
                  <ChevronUp className="text-muted" size={20} />
                ) : (
                  <ChevronDown className="text-muted" size={20} />
                )}
              </button>

              {isExpanded && (
                <div className="px-6 pb-8 animate-fade-in">
                  <p className="text-primary text-[15px] leading-relaxed mb-8">
                    {reflection.summary}
                  </p>
                  
                  <div className="h-px w-12 bg-border mb-8" />

                  <div className="space-y-8">
                    {(() => {
                      const honored = (() => { try { return JSON.parse(reflection.honoredCommitments); } catch (e) { return []; } })();
                      return honored.length > 0 && (
                        <div>
                          <h4 className="text-xs text-primary font-medium uppercase tracking-widest mb-3">Honored</h4>
                          <ul className="space-y-2">
                            {honored.map((c: string, idx: number) => (
                              <li key={idx} className="flex items-center gap-3 text-primary text-[15px]">
                                <CheckCircle2 size={16} className="text-success" strokeWidth={2} />
                                {c}
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })()}
                    
                    {(() => {
                      const pending = (() => { try { return JSON.parse(reflection.pendingCommitments); } catch (e) { return []; } })();
                      return pending.length > 0 && (
                        <div>
                          <h4 className="text-xs text-muted font-medium uppercase tracking-widest mb-3">Waiting</h4>
                          <ul className="space-y-2">
                            {pending.map((c: string, idx: number) => (
                              <li key={idx} className="flex items-center gap-3 text-muted text-[15px]">
                                <Circle size={16} className="text-muted" strokeWidth={2} />
                                {c}
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
