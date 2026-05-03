import { User, Eraser } from "lucide-react";

type Props = {
  onClear: () => void;
};

export function Header({ onClear }: Props) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between px-5">
        <button
          type="button"
          aria-label="Profile and orders"
          className="flex h-9 w-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground"
        >
          <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </button>

        <div className="flex items-center leading-none">
          <span className="font-serif text-xl tracking-wide text-foreground">
            Aza Fashions
          </span>
        </div>

        <button
          type="button"
          onClick={onClear}
          aria-label="Clear chat"
          className="flex h-9 w-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Eraser className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}