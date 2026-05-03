import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const hasDiscount =
    product.discountPercent > 0 &&
    product.mrp &&
    product.sellingPrice &&
    product.mrp !== product.sellingPrice;

  const content = (
    <div className="flex h-[405px] w-[190px] shrink-0 flex-col overflow-hidden rounded-[22px] bg-white">
      <div className="relative h-[255px] w-full shrink-0 overflow-hidden rounded-[22px] bg-neutral-100">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : null}

        {product.isOutOfStock ? (
          <div className="absolute inset-0 flex items-center justify-center bg-white/75 text-xs font-medium text-neutral-700">
            Out of stock
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-2">
        <div className="truncate text-[13px] font-semibold text-neutral-950">
          {product.designerName}
        </div>

        <div className="mt-1 line-clamp-2 min-h-[36px] text-[13px] leading-snug text-neutral-600">
          {product.title}
        </div>

        <div className="mt-2 min-h-[18px] text-[13px] leading-none">
          <span className="font-semibold text-neutral-950">
            {product.sellingPrice}
          </span>

          {hasDiscount ? (
            <>
              <span className="ml-1.5 text-xs text-neutral-400 line-through">
                {product.mrp}
              </span>
              <span className="ml-1.5 text-xs font-semibold text-green-600">
                {product.discountPercent}% OFF
              </span>
            </>
          ) : null}
        </div>

        <div className="mt-auto pt-3">
          <span className="flex h-9 items-center justify-center rounded-full border border-neutral-900 text-[13px] font-medium text-neutral-950 transition-colors hover:bg-neutral-950 hover:text-white">
            Shop Now
          </span>
        </div>
      </div>
    </div>
  );

  if (!product.url) return content;

  return (
    <a href={product.url} target="_blank" rel="noreferrer" className="block">
      {content}
    </a>
  );
}