interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

function getVisiblePages(currentPage: number, totalPages: number): number[] {
  const pages = new Set<number>([1, totalPages, currentPage - 1, currentPage, currentPage + 1])
  return Array.from(pages).filter((page) => page >= 1 && page <= totalPages).sort((a, b) => a - b)
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null

  const visiblePages = getVisiblePages(currentPage, totalPages)

  return (
    <nav aria-label="Products pagination" className="mt-8 flex items-center justify-center gap-2">
      <button
        className="rounded-lg px-3 py-2 text-slate-500 transition hover:text-slate-900 disabled:cursor-not-allowed disabled:text-slate-300"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        type="button"
      >
        Previous
      </button>

      {visiblePages.map((page) => (
        <button
          className={`h-9 min-w-9 rounded-lg border px-3 text-sm transition ${
            page === currentPage
              ? 'border-slate-300 bg-white text-slate-900'
              : 'border-transparent text-slate-500 hover:border-slate-200 hover:text-slate-900'
          }`}
          key={page}
          onClick={() => onPageChange(page)}
          type="button"
        >
          {page}
        </button>
      ))}

      <button
        className="rounded-lg px-3 py-2 text-slate-500 transition hover:text-slate-900 disabled:cursor-not-allowed disabled:text-slate-300"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        type="button"
      >
        Next
      </button>
    </nav>
  )
}

