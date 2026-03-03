import { Link } from "react-router-dom";
import type { Product } from "../api/types";
import { RatingStars } from "./RatingStars";

interface ProductCardProps {
  product: Product;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    currency: "USD",
    style: "currency",
    minimumFractionDigits: 2,
  }).format(price);
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      className="group block rounded-2xl border border-slate-200 bg-white p-4 transition-shadow duration-200 hover:shadow-lg"
      to={`/products/${product.id}`}
    >
      <div className="mb-4 aspect-square overflow-hidden rounded-xl bg-slate-100">
        <img
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          loading="lazy"
          src={product.thumbnail}
        />
      </div>
      <h3 className="mb-3 text-base text-slate-900">{product.title}</h3>
      <div className="mb-6">
        <RatingStars rating={product.rating} />
      </div>
      <p className="text-base md:text-lg font-normal text-slate-900">
        {formatPrice(product.price)}
      </p>
    </Link>
  );
}
