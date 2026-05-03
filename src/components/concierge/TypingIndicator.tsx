export function TypingIndicator() {
  return (
    <div className="flex w-full justify-start animate-message-in">
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-border/60 bg-card px-4 py-3 shadow-[0_1px_2px_rgba(20,20,20,0.04)]">
        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-dot" style={{ animationDelay: "0ms" }} />
        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-dot" style={{ animationDelay: "150ms" }} />
        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-dot" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  );
}