"use client"

interface PaginationProps {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
    const canGoPrevious = currentPage > 1
    const canGoNext = currentPage < totalPages

    return (
        <div className="pagination">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={!canGoPrevious}
                className="pagination-btn prev-btn"
            >
                ← Previous
            </button>

            <div className="pagination-info">
                <span className="current-page">{currentPage}</span>
                <span className="page-separator">of</span>
                <span className="total-pages">{totalPages}</span>
            </div>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={!canGoNext}
                className="pagination-btn next-btn"
            >
                Next →
            </button>
        </div>
    )
} 