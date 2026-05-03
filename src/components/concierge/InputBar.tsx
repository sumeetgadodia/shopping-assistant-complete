import { Camera, ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Props = {
  onSend: (text: string) => void;
  disabled?: boolean;
};

export function InputBar({ onSend, disabled }: Props) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
  }, [value]);

  const submit = () => {
    const t = value.trim();
    if (!t || disabled) return;
    onSend(t);
    setValue("");
  };

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <div className="sticky bottom-0 z-20 bg-gradient-to-t from-background via-background/95 to-background/0 pb-[calc(env(safe-area-inset-bottom)+1rem)] pt-6">
      <div className="mx-auto w-full max-w-3xl px-4">
        <div className="flex items-end gap-2 rounded-2xl border border-border/70 bg-card/70 p-2 pl-3 shadow-[0_8px_24px_-12px_rgba(20,20,20,0.12)] backdrop-blur-xl">
          <button
            type="button"
            aria-label="Visual search"
            className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-foreground/60 transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Camera className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </button>
          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask Azafashions…"
            className="max-h-[140px] flex-1 resize-none bg-transparent py-2 text-[15px] leading-relaxed text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={submit}
            disabled={!canSend}
            aria-label="Send"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
              canSend
                ? "bg-primary text-primary-foreground hover:scale-[1.04]"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            <ArrowUp className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] tracking-wide text-muted-foreground">
          Aza Fashions Assistant · shopping & order help
        </p>
      </div>
    </div>
  );
}