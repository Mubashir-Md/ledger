import { useState, useEffect } from "react";
import { Plus, Trash2, Edit2, X, Check } from "lucide-react";
import { CommitmentService } from "@/services";
import { Commitment } from "@/db/schema";

export function Commitments() {
  const [commitments, setCommitments] = useState<Commitment[]>([]);
  const [isAddingType, setIsAddingType] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const fetchCommitments = async () => {
    try {
      const data = await CommitmentService.getCommitments();
      setCommitments(data);
    } catch (e) {
      console.error("Failed to fetch commitments", e);
    }
  };

  useEffect(() => {
    fetchCommitments();
  }, []);

  const addCommitment = async (frequency: Commitment['frequency']) => {
    if (!newTitle.trim()) {
      setIsAddingType(null);
      return;
    }
    try {
      await CommitmentService.createCommitment(newTitle, "", frequency);
      await fetchCommitments();
      setNewTitle("");
      setIsAddingType(null);
    } catch (e) {
      console.error(e);
    }
  };

  // Note: Local toggling is no longer supported directly via a status boolean.
  // We remove the toggleStatus function for now since we're matching the mobile's schema,
  // which only has string 'description', not a boolean status. We can skip that or just dummy it.
  
  const deleteCommitment = async (id: string) => {
    try {
      await CommitmentService.deleteCommitment(id);
      await fetchCommitments();
    } catch (e) {
      console.error(e);
    }
  };

  const saveEdit = async (id: string, frequency: Commitment['frequency']) => {
    if (!editTitle.trim()) return setEditingId(null);
    
    setEditingId(null);
    try {
      await CommitmentService.updateCommitment(id, editTitle, "", frequency);
      await fetchCommitments();
    } catch (e) {
      console.error(e);
    }
  };

  const sections = [
    { title: "Daily Focus", type: "daily" as const },
    { title: "Weekly Goals", type: "weekly" as const },
    { title: "Monthly Targets", type: "monthly" as const },
    { title: "Yearly Visions", type: "yearly" as const },
  ];

  return (
    <div className="pb-12 px-2 mx-auto">
      <header className="mb-12 mt-4 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-primary mb-3">Commitments</h1>
        <p className="text-secondary text-[15px] max-w-md mx-auto leading-relaxed">
          Promises you've made to yourself. No gamification, just clarity.
        </p>
      </header>

      <div className="max-w-2xl mx-auto">
        {sections.map(({ title, type }) => {
          const items = commitments.filter(c => c.frequency === type);
          const isAdding = isAddingType === type;

          return (
            <section key={type} className="mb-10 bg-surface border border-border rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:shadow-md">
              <div className="flex items-center justify-between px-6 py-5 border-b border-border/50 bg-background/50">
                <h2 className="text-[16px] font-medium text-primary tracking-wide">{title}</h2>
                <button 
                  onClick={() => { setIsAddingType(type); setNewTitle(""); }}
                  className="flex items-center gap-1.5 text-xs font-medium text-muted hover:text-primary transition-colors duration-250 ease-out px-3 py-1.5 rounded-full hover:bg-border/50"
                >
                  <Plus size={14} strokeWidth={2} />
                  <span>Add</span>
                </button>
              </div>
              
              <div className="p-2">
                {items.length === 0 && !isAdding && (
                  <div className="px-4 py-8 text-center">
                      <p className="text-muted text-[14px]">No {title.toLowerCase()} commitments yet.</p>
                  </div>
                )}

                {items.map((c) => (
                  <li 
                    key={c.id}
                    className="group flex items-center justify-between p-3.5 bg-surface hover:bg-surface-hover rounded-xl border border-border/40 shadow-sm transition-all"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      {editingId === c.id ? (
                        <div className="flex-1 flex items-center gap-3">
                          <input 
                            autoFocus
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') saveEdit(c.id, c.frequency);
                              if (e.key === 'Escape') setEditingId(null);
                            }}
                            className="flex-1 bg-background border border-accent/50 rounded-lg outline-none text-[15px] px-3 py-1.5 text-primary shadow-sm"
                          />
                          <button 
                            onClick={() => saveEdit(c.id, c.frequency)}
                            className="p-1.5 text-success hover:bg-success/10 rounded-md transition-colors"
                          >
                            <Check size={18} />
                          </button>
                          <button onClick={() => setEditingId(null)} className="p-1.5 text-muted hover:text-error hover:bg-error/10 rounded-md transition-colors"><X size={16} strokeWidth={2} /></button>
                        </div>
                      ) : (
                        <span className="text-base text-text">{c.title}</span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-4">
                      {editingId !== c.id && (
                        <>
                          <button
                            onClick={() => {
                              setEditingId(c.id);
                              setEditTitle(c.title);
                            }}
                            className="p-1.5 text-muted hover:text-text hover:bg-secondary rounded-md transition-colors"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => deleteCommitment(c.id)}
                            className="p-1.5 text-muted hover:text-danger hover:bg-danger/10 rounded-md transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </li>
                ))}

                {isAdding && (
                  <div className="flex items-center gap-4 animate-fade-in-up px-4 py-3.5 bg-background/30 rounded-xl mt-1 border border-accent/20">
                    <div className="flex-shrink-0">
                      <div className="w-5 h-5 rounded-full border-2 border-border opacity-50" />
                    </div>
                    <input
                      autoFocus
                      type="text"
                      placeholder="What's your commitment?"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') addCommitment(type);
                        if (e.key === 'Escape') setIsAddingType(null);
                      }}
                      onBlur={() => {
                        if(newTitle.trim()) {
                          addCommitment(type);
                        } else {
                          setIsAddingType(null);
                        }
                      }}
                      className="flex-1 bg-transparent border-none focus:outline-none text-[15px] text-primary placeholder:text-muted font-medium"
                    />
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
