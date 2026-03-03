import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/products";
import { CustomerReviews } from "../components/CustomerReviews";
import arrowIcon from "../icons/arrow.svg";
import boxIcon from "../icons/box.svg";
import chevronIcon from "../icons/chevron.svg";
import securePaymentsIcon from "../icons/secure-payments.svg";
import truckIcon from "../icons/truck.svg";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    currency: "USD",
    style: "currency",
    minimumFractionDigits: 2,
  }).format(price);
}

function formatDimension(value: number) {
  return Number.isInteger(value)
    ? String(value)
    : value.toFixed(2).replace(/\.?0+$/, "");
}

function StarRow({ rating }: { rating: number }) {
  const filledStars = Math.round(rating);

  return (
    <div className="flex items-center gap-0.5 text-amber-400">
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index}>{index < filledStars ? "★" : "☆"}</span>
      ))}
    </div>
  );
}

export function ProductDetailsPage() {
  const { productId } = useParams();
  const numericId = Number(productId);
  const [expandedSection, setExpandedSection] = useState<
    "warranty" | "shipping" | "return" | null
  >("warranty");

  const productQuery = useQuery({
    queryKey: ["product", numericId],
    queryFn: () => getProductById(numericId),
    enabled: Number.isFinite(numericId),
  });

  const product = productQuery.data;

  const accordionSections = product
    ? [
        {
          id: "warranty" as const,
          label: "Warranty Information",
          content:
            product.warrantyInformation || "No warranty information available.",
        },
        {
          id: "shipping" as const,
          label: "Shipping Information",
          content:
            product.shippingInformation || "No shipping information available.",
        },
        {
          id: "return" as const,
          label: "Return Policy",
          content: product.returnPolicy || "No return policy available.",
        },
      ]
    : [];

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-8 md:px-8 lg:px-12">
      <Link
        className="mb-2 md:mb-8 inline-flex items-center gap-3 text-base text-product-primary md:text-lg"
        to="/"
      >
        <img alt="" aria-hidden="true" className="h-5 w-5" src={arrowIcon} />
        <span>Back to Products</span>
      </Link>

      {productQuery.isPending ? (
        <div className="py-16 text-center text-slate-500">
          Loading product...
        </div>
      ) : null}

      {productQuery.isError ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-700">
          Unable to load product details.
        </div>
      ) : null}

      {product ? (
        <>
          <section className="mb-10 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(540px,1fr)]">
            <div className="aspect-square overflow-hidden rounded-xl bg-slate-200">
              <img
                alt={product.title}
                className="h-full w-full object-cover"
                src={product.thumbnail}
              />
            </div>

            <div>
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#ECEDEF] px-3 py-1 text-xs text-product-primary">
                  {product.category
                    .split("-")
                    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
                    .join(" ")}
                </span>
                <span className="rounded-full bg-[#00031A] px-3 py-1 text-xs text-white">
                  {product.availabilityStatus}
                </span>
              </div>

              <h1 className="mb-3 text-sm font-normal text-product-primary md:text-lg">
                {product.title}
              </h1>
              <p className="mb-5 text-sm md:text-base text-product-secondary">
                {product.description}
              </p>

              <div className="mb-3 flex items-center gap-3 text-base text-product-secondary md:text-xl">
                <StarRow rating={product.rating} />
                <p>
                  {product.rating.toFixed(1)} out of 5{" "}
                  <span className="inline">stars</span>
                </p>
              </div>

              <p className="text-base text-product-secondary md:text-lg">
                Price
              </p>
              <p className="mb-6 text-xl text-product-primary md:text-4xl">
                {formatPrice(product.price)}
              </p>

              <div className="mb-6 border-t border-slate-300 pt-6">
                <div className="grid gap-4 text-xs md:grid-cols-2 md:text-sm">
                  <div>
                    <p className="text-product-secondary">Brand</p>
                    <p className="text-product-primary">
                      {product.brand ?? "Unknown"}
                    </p>
                  </div>
                  <div>
                    <p className="text-product-secondary">SKU</p>
                    <p className="text-product-primary">{product.sku}</p>
                  </div>
                  <div>
                    <p className="text-product-secondary">Stock</p>
                    <p className="text-product-primary">
                      {product.stock} units available
                    </p>
                  </div>
                  <div>
                    <p className="text-product-secondary">Weight</p>
                    <p className="text-product-primary">{product.weight}g</p>
                  </div>
                  <div>
                    <p className="text-product-secondary">Dimensions</p>
                    <p className="text-product-primary">
                      {formatDimension(product.dimensions.width)} ×{" "}
                      {formatDimension(product.dimensions.height)} ×{" "}
                      {formatDimension(product.dimensions.depth)} cm
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="mb-2 text-product-secondary text-xs md:text-sm">
                    Tags
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-sm text-slate-700"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                className="mb-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#00031A] py-3 text-base text-white"
                type="button"
              >
                <img
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4"
                  src={boxIcon}
                />
                <span>Order Now</span>
              </button>

              <div className="flex flex-wrap items-center gap-6 border-t border-slate-300 pt-4 text-xs md:text-sm text-product-secondary">
                <div className="flex items-center gap-2">
                  <img
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5"
                    src={truckIcon}
                  />
                  <span>Fast Shipping</span>
                </div>
                <div className="flex items-center gap-2">
                  <img
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5"
                    src={securePaymentsIcon}
                  />
                  <span>Secure Payment</span>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="mb-5 text-3xl text-product-primary md:text-2xl">
              Additional Information
            </h2>
            <div>
              {accordionSections.map((section) => {
                const isExpanded = expandedSection === section.id;
                return (
                  <div className="border-b border-slate-300" key={section.id}>
                    <button
                      className="flex w-full items-center justify-between py-4 text-left text-sm text-product-primary md:text-base"
                      onClick={() =>
                        setExpandedSection(isExpanded ? null : section.id)
                      }
                      type="button"
                    >
                      <span>{section.label}</span>
                      <img
                        alt=""
                        aria-hidden="true"
                        className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                        src={chevronIcon}
                      />
                    </button>
                    {isExpanded ? (
                      <p className="pb-4 text-lg text-product-secondary md:text-base">
                        {section.content}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </section>

          <CustomerReviews reviews={product.reviews} />
        </>
      ) : null}
    </main>
  );
}
