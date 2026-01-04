"use client"

import { useProducts } from "../context/ProductContext"

export default function SearchBar() {
  const { searchTerm, setSearchTerm } = useProducts()

  return (
    <div className="flex-1">
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-2 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1"
      />
    </div>
  )
}
