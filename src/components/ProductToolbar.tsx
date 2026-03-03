import { useEffect, useRef, useState } from "react";
import { DropdownMenu, type DropdownOption } from "../components/DropdownMenu";
import filterIcon from "../icons/settings.svg";
import searchIcon from "../icons/search.svg";

export type SortOption = "newest" | "oldest" | "price-asc" | "price-desc";

interface ProductToolbarProps {
  categories: string[];
  searchValue: string;
  selectedCategory: string;
  selectedSort: SortOption;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
}

const sortOptions: Array<{ label: string; value: SortOption }> = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

function formatCategoryLabel(category: string) {
  return category
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function ProductToolbar({
  categories,
  searchValue,
  selectedCategory,
  selectedSort,
  onSearchChange,
  onCategoryChange,
  onSortChange,
}: ProductToolbarProps) {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const toolbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!toolbarRef.current?.contains(event.target as Node)) {
        setIsCategoryOpen(false);
        setIsSortOpen(false);
      }
    }

    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const categoryOptions: DropdownOption[] = [
    { label: "All Categories", value: "" },
    ...categories.map((category) => ({
      label: formatCategoryLabel(category),
      value: category,
    })),
  ];

  const formattedSortOptions: DropdownOption[] = sortOptions.map((option) => ({
      label: option.label,
      value: option.value,
    }));

  return (
    <div
      className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-center"
      ref={toolbarRef}
    >
      <label className="relative block flex-1">
        <img
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 opacity-70"
          src={searchIcon}
        />
        <input
          className="w-full rounded-xl bg-[#F3F3F5] py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-slate-300"
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search products..."
          value={searchValue}
        />
      </label>

      <div className="flex gap-3 lg:w-auto">
        <DropdownMenu
          isOpen={isCategoryOpen}
          leftIconSrc={filterIcon}
          onOpenChange={(open) => {
            setIsCategoryOpen(open);
            if (open) setIsSortOpen(false);
          }}
          onSelect={onCategoryChange}
          options={categoryOptions}
          value={selectedCategory}
        />

        <DropdownMenu
          isOpen={isSortOpen}
          onOpenChange={(open) => {
            setIsSortOpen(open);
            if (open) setIsCategoryOpen(false);
          }}
          onSelect={(value) => onSortChange(value as SortOption)}
          options={formattedSortOptions}
          value={selectedSort}
        />
      </div>
    </div>
  );
}
