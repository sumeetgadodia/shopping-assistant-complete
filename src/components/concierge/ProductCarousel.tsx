import type { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

type ProductCarouselProps = {
  products: Product[];
};

export function ProductCarousel({ products }: ProductCarouselProps) {
  if (!products.length) return null;

  return (
    <div className="mt-5 w-full overflow-x-auto pb-4">
      <div className="flex w-max gap-4 pr-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}