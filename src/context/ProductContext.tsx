"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { Product } from "../types/products"

interface ProductContextType {
  products: Product[]
  filteredProducts: Product[]
  categories: string[]
  loading: boolean
  error: string | null
  searchTerm: string
  selectedCategory: string
  sortBy: string
  setSearchTerm: (term: string) => void
  setSelectedCategory: (category: string) => void
  setSortBy: (sort: string) => void
}

const ProductContext = createContext<ProductContextType | undefined>(undefined)

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Categories")
  const [sortBy, setSortBy] = useState("Price: Low to High")

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch("https://dummyjson.com/products?limit=12")
        const data = await response.json()

        const formattedProducts: Product[] = data.products.map((p: any) => ({
          id: p.id,
          title: p.title,
          description: p.description,
          price: p.price,
          rating: p.rating,
          reviewCount: Math.floor(Math.random() * 100) + 20,
          category: p.category,
          image: p.thumbnail,
          images: p.images,
          stock: p.stock,
          brand: p.brand || "Brand",
          sku: p.sku || `SKU-${p.id}`,
          weight: `${Math.floor(Math.random() * 1000) + 100}g`,
          dimensions: `${Math.floor(Math.random() * 30) + 10} × ${Math.floor(Math.random() * 30) + 10} × ${Math.floor(Math.random() * 30) + 10} cm`,
          warranty: "Lifetime warranty against manufacturing defects",
          shipping: "Free shipping on orders over $50",
          returnPolicy: "30-day money-back guarantee",
        }))

        setProducts(formattedProducts)
        setError(null)
      } catch (err) {
        setError("Failed to load products")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const categories = ["All Categories", ...new Set(products.map((p) => p.category))]

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "All Categories" || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "Price: Low to High":
          return a.price - b.price
        case "Price: High to Low":
          return b.price - a.price
        case "Newest":
          return b.id - a.id
        case "Oldest":
          return a.id - b.id
        default:
          return 0
      }
    })

  return (
    <ProductContext.Provider
      value={{
        products,
        filteredProducts,
        categories,
        loading,
        error,
        searchTerm,
        selectedCategory,
        sortBy,
        setSearchTerm,
        setSelectedCategory,
        setSortBy,
      }}
    >
      {children}
    </ProductContext.Provider>
  )
}

export function useProducts() {
  const context = useContext(ProductContext)
  if (context === undefined) {
    throw new Error("useProducts must be used within a ProductProvider")
  }
  return context
}