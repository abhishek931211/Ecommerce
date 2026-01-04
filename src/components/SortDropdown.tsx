"use client"

import { useState } from "react"
import { useProducts } from "../context/ProductContext"

const SORT_OPTIONS = ["Price: Low to High", "Price: High to Low", "Newest", "Oldest"]

export default function SortDropdown() {
  const { sortBy, setSortBy } = useProducts()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 rounded-lg border border-border bg-white text-foreground hover:bg-secondary transition-colors whitespace-nowrap"
      >
        {sortBy}
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-border rounded-lg shadow-lg z-10">
          {SORT_OPTIONS.map((option) => (
            <button
              key={option}
              onClick={() => {
                setSortBy(option)
                setIsOpen(false)
              }}
              className={`w-full text-left px-4 py-2 hover:bg-secondary transition-colors ${
                sortBy === option ? "bg-secondary font-semibold" : ""
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
