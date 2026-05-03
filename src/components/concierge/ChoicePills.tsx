type Props = {
  options: string[];
  onPick: (value: string) => void;
};

export function ChoicePills({ options, onPick }: Props) {
  return (
    <div className="-mx-5 px-5 sm:mx-0 sm:px-0 animate-message-in">
      <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-1">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onPick(opt)}
            className="shrink-0 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/80 transition-all hover:border-champagne hover:bg-champagne/10 hover:text-foreground"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}