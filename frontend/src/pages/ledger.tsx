import { useState, useEffect, useRef } from "react";
import { SendHorizonal } from "lucide-react";
import clsx from "clsx";
import { EventService } from "@/services";

type Message = {
  id: string;
  sender: "user" | "ledger" | "reflection";
  text: React.ReactNode;
};

export function Ledger() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const savedEvents = await EventService.getEvents();
    const formatted: Message[] = savedEvents.reverse().map(e => ({
      id: e.id,
      sender: "user",
      text: e.rawText,
    }));
    setMessages(formatted);
    setTimeout(() => {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleSubmit = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput("");
    setIsLoading(true);

    try {
      const newEvent = await EventService.createEvent(userText, "text");

      const userMsg: Message = {
        id: newEvent.id,
        sender: "user",
        text: newEvent.rawText,
      };

      const botMsg: Message = {
        id: newEvent.id + "_bot",
        sender: "ledger",
        text: (
          <>
            <strong>Recorded.</strong>
            <br />
            <br />
            <span className="text-muted">Event #{newEvent.id.slice(0, 4)} in your ledger.</span>
          </>
        ),
      };

      setMessages((prev) => [...prev, userMsg, botMsg]);
      setTimeout(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString() + "_error",
          sender: "ledger",
          text: <strong className="text-error">Error recording entry.</strong>,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full pt-8 relative">
      <div className="flex-1 space-y-8 pb-32">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-6 animate-fade-in-up">
            <p className="text-secondary text-[15px] leading-relaxed max-w-sm">
              Your ledger is empty.
              <br />
              <br />
              Every meaningful journey starts with a single recorded moment.
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={clsx(
                "flex flex-col max-w-[85%] animate-fade-in-up",
                msg.sender === "user" ? "items-end self-end ml-auto" : "items-start self-start"
              )}
            >
              <div
                className={clsx(
                  "px-5 py-4 text-[15px] leading-relaxed shadow-sm transition-all duration-300 ease-out",
                  msg.sender === "user"
                    ? "bg-surface border border-border text-primary rounded-card rounded-tr-sm"
                    : msg.sender === "reflection"
                    ? "bg-[#7868E6]/10 border border-[#7868E6]/20 text-[#7868E6] rounded-card rounded-tl-sm"
                    : "bg-transparent text-primary pl-0"
                )}
              >
                {msg.text}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input Area */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl px-4 sm:px-6 z-40">
        <div className="relative flex items-center bg-surface border border-border rounded-input shadow-lg focus-within:border-accent transition-colors duration-250 ease-out">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Record an event..."
            className="w-full bg-transparent text-primary placeholder:text-muted px-5 py-4 focus:outline-none rounded-input"
            disabled={isLoading}
          />
          <button 
            onClick={handleSubmit}
            disabled={isLoading}
            className="absolute right-3 p-2 text-muted hover:text-accent transition-colors duration-250 ease-out disabled:opacity-50"
          >
            <SendHorizonal size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
