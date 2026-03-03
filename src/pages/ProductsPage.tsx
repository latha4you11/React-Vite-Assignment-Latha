import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { getProductCategories, getProductsCatalog } from "../api/products";
import type { Product } from "../api/types";
import { Pagination } from "../components/Pagination";
import { ProductCard } from "../components/ProductCard";
import { ProductToolbar, type SortOption } from "../components/ProductToolbar";

const PAGE_SIZE = 30;

function useDebouncedValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedValue(value), delay);
    return () => window.clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  const sorted = [...products];

  sorted.sort((left, right) => {
    const leftCreatedAt = Date.parse(left.meta?.createdAt ?? "");
    const rightCreatedAt = Date.parse(right.meta?.createdAt ?? "");
    const leftCreatedValue = Number.isNaN(leftCreatedAt)
      ? left.id
      : leftCreatedAt;
    const rightCreatedValue = Number.isNaN(rightCreatedAt)
      ? right.id
      : rightCreatedAt;

    if (sortBy === "newest") return rightCreatedValue - leftCreatedValue;
    if (sortBy === "oldest") return leftCreatedValue - rightCreatedValue;
    if (sortBy === "price-asc") return left.price - right.price;
    return right.price - left.price;
  });

  return sorted;
}

export function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSort, setSelectedSort] = useState<SortOption>("price-asc");
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearchTerm = useDebouncedValue(searchTerm, 300);

  const categoriesQuery = useQuery({
    queryKey: ["product-categories"],
    queryFn: getProductCategories,
  });

  const productsQuery = useQuery({
    queryKey: ["products-catalog", debouncedSearchTerm, selectedCategory],
    queryFn: () =>
      getProductsCatalog({
        search: debouncedSearchTerm,
        category: selectedCategory,
      }),
  });

  const sortedProducts = sortProducts(
    productsQuery.data?.products ?? [],
    selectedSort,
  );

  const totalProducts = sortedProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalProducts / PAGE_SIZE));

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, selectedCategory, selectedSort]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const start = (currentPage - 1) * PAGE_SIZE;
  const paginatedProducts = sortedProducts.slice(start, start + PAGE_SIZE);

  const shownCount = Math.min(currentPage * PAGE_SIZE, totalProducts);

  return (
    <main className="mx-auto min-h-screen max-w-400 px-4 py-8 md:px-8 lg:px-12">
      <header className="mb-8">
        <h1 className="text-3xl font-medium text-slate-900">Product Catalog</h1>
        <p className="mt-2 text-lg text-slate-600">
          Discover our wide selection of quality products
        </p>
      </header>

      <ProductToolbar
        categories={categoriesQuery.data ?? []}
        onCategoryChange={setSelectedCategory}
        onSearchChange={setSearchTerm}
        onSortChange={setSelectedSort}
        searchValue={searchTerm}
        selectedCategory={selectedCategory}
        selectedSort={selectedSort}
      />

      {productsQuery.isPending ? (
        <div className="py-16 text-center text-slate-500">
          Loading products...
        </div>
      ) : null}

      {productsQuery.isError ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-700">
          Unable to load products. Please try again.
        </div>
      ) : null}

      {!productsQuery.isPending && !productsQuery.isError ? (
        <>
          <p className="mb-6 text-lg text-slate-600">
            Showing {shownCount} of {totalProducts} products
          </p>

          {paginatedProducts.length ? (
            <section className="grid grid-cols-2 gap-2 md:gap-4 md:grid-cols-3 xl:grid-cols-4">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </section>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
              No products found
            </div>
          )}

          <Pagination
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            totalPages={totalPages}
          />
        </>
      ) : null}
    </main>
  );
}
