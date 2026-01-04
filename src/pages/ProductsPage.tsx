"use client"

import { useState } from "react"
import { useProducts } from "../context/ProductContext"
import SearchBar from "../components/SearchBar"
import CategoryDropdown from "../components/CategoryDropdown"
import SortDropdown from "../components/SortDropdown"
import ProductCard from "../components/ProductCard"
import Pagination from "../components/Pagination"

const ITEMS_PER_PAGE = 8

export default function ProductsPage() {
  const { filteredProducts, loading, error } = useProducts()
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedProducts = filteredProducts.slice(startIdx, startIdx + ITEMS_PER_PAGE)

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-red-600">Error: {error}</div>
      </div>
    )
  }

  return (
    <main className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <SearchBar />
          <CategoryDropdown />
          <SortDropdown />
        </div>

        {/* Results Count */}
        {!loading && (
          <p className="text-sm text-muted-foreground mb-6">
            Showing {paginatedProducts.length} of {filteredProducts.length} products
          </p>
        )}

        {/* Products Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-muted-foreground">Loading products...</div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            )}
          </>
        )}
      </div>
    </main>
  )
}
