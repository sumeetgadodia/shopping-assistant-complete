import type { AgentReviewContact } from "./api";

const hasValue = (value?: string) => Boolean(value && value.trim());

type Props = {
  contact: AgentReviewContact;
};

export function ContactCard({ contact }: Props) {
  const hasContact =
    hasValue(contact.whatsapp) ||
    hasValue(contact.india_call) ||
    hasValue(contact.international_call) ||
    hasValue(contact.email);

  if (!hasContact) return null;

  const whatsappHref = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`
    : "";
  const emailHref = contact.email ? `mailto:${contact.email}` : "";

  return (
    <div className="flex w-full justify-start animate-card-in">
      <div className="max-w-[92%] rounded-2xl border border-border/70 bg-card p-4 shadow-[0_8px_24px_-16px_rgba(20,20,20,0.18)] sm:max-w-[520px]">
        <p className="text-sm font-semibold text-foreground">Need more help? Contact Customer Care</p>
        <div className="mt-3 grid gap-2 text-sm text-foreground/80">
          {hasValue(contact.whatsapp) && (
            <a className="rounded-xl bg-secondary px-3 py-2 hover:bg-secondary/80" href={whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp chat: {contact.whatsapp}
            </a>
          )}
          {hasValue(contact.india_call) && (
            <div className="rounded-xl bg-secondary px-3 py-2">India call: {contact.india_call}</div>
          )}
          {hasValue(contact.international_call) && (
            <div className="rounded-xl bg-secondary px-3 py-2">International call: {contact.international_call}</div>
          )}
          {hasValue(contact.email) && (
            <a className="rounded-xl bg-secondary px-3 py-2 hover:bg-secondary/80" href={emailHref}>
              Email: {contact.email}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
