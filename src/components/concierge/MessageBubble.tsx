type Props = {
  role: "user" | "assistant";
  children: React.ReactNode;
};

export function MessageBubble({ role, children }: Props) {
  if (role === "user") {
    return (
      <div className="flex w-full justify-end animate-message-in">
        <div className="max-w-[80%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-[15px] leading-relaxed text-primary-foreground">
          {children}
        </div>
      </div>
    );
  }
  return (
    <div className="flex w-full justify-start animate-message-in">
      <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-border/60 bg-card px-4 py-2.5 text-[15px] leading-relaxed text-card-foreground shadow-[0_1px_2px_rgba(20,20,20,0.04)]">
        {children}
      </div>
    </div>
  );
}