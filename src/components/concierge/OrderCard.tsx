import type { OrderCardData } from "./conversation";

const hasValue = (value?: string) => Boolean(value && value.trim());

type Props = {
  card: OrderCardData;
};

export function OrderCard({ card }: Props) {
  if (
    !hasValue(card.image_url) &&
    !hasValue(card.product_name) &&
    !hasValue(card.designer_name) &&
    !hasValue(card.order_no) &&
    !hasValue(card.sub_id) &&
    !hasValue(card.tracking_link)
  ) {
    return null;
  }

  return (
    <div className="flex w-full justify-start animate-card-in">
      <div className="flex max-w-[92%] gap-3 rounded-2xl border border-border/70 bg-card p-3 shadow-[0_8px_24px_-16px_rgba(20,20,20,0.18)] sm:max-w-[520px]">
        {hasValue(card.image_url) && (
          <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-secondary">
            <img
              src={card.image_url}
              alt={card.product_name || "Order item"}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        )}

        <div className="min-w-0 flex-1 py-0.5">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {hasValue(card.order_no) && (
              <span className="rounded-full bg-secondary px-2 py-1 text-[10px] font-medium tracking-wide text-foreground/70">
                Order {card.order_no}
              </span>
            )}
            {hasValue(card.sub_id) && (
              <span className="rounded-full bg-secondary px-2 py-1 text-[10px] font-medium tracking-wide text-foreground/70">
                Sub-order {card.sub_id}
              </span>
            )}
          </div>

          {hasValue(card.designer_name) && (
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              {card.designer_name}
            </p>
          )}
          {hasValue(card.product_name) && (
            <p className="mt-1 line-clamp-2 text-sm font-medium leading-snug text-foreground">
              {card.product_name}
            </p>
          )}
          {hasValue(card.tracking_link) && (
            <a
              href={card.tracking_link}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground/80 hover:border-champagne hover:bg-champagne/10"
            >
              Track order
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
