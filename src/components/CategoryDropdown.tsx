"use client"

import { useState } from "react"
import { useProducts } from "../context/ProductContext"

export default function CategoryDropdown() {
  const { categories, selectedCategory, setSelectedCategory } = useProducts()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 rounded-lg border border-border bg-white text-foreground hover:bg-secondary transition-colors flex items-center gap-2 whitespace-nowrap"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        {selectedCategory}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-border rounded-lg shadow-lg z-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category)
                setIsOpen(false)
              }}
              className={`w-full text-left px-4 py-2 hover:bg-secondary transition-colors ${
                selectedCategory === category ? "bg-secondary font-semibold" : ""
              }`}
            >
              {selectedCategory === category && <span className="mr-2">✓</span>}
              {category}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
