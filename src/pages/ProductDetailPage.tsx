"use client"

import { useParams, Link } from "react-router-dom"
import { useEffect, useState } from "react"
import StarRating from "../components/StarRating"
import type { ProductDetail, Review } from "../types/products"
import Accordion from "../components/Accordian"

const MOCK_REVIEWS: Review[] = [
  {
    reviewer: "Lisa Anderson",
    email: "lisa@example.com",
    comment: "Keeps my coffee hot all morning!",
    rating: 5,
    date: "October 14, 2025",
  },
  {
    reviewer: "Tom Wilson",
    email: "tom@example.com",
    comment: "Perfect size and great quality.",
    rating: 5,
    date: "October 11, 2025",
  },
]

export default function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState<ProductDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        const response = await fetch(`https://dummyjson.com/products/${id}`)
        const data = await response.json()

        const formattedProduct: ProductDetail = {
          id: data.id,
          title: data.title,
          description: data.description,
          price: data.price,
          rating: data.rating,
          reviewCount: Math.floor(Math.random() * 100) + 20,
          category: data.category,
          image: data.thumbnail,
          images: data.images,
          stock: data.stock,
          brand: data.brand || "Brand",
          sku: data.sku || `SKU-${data.id}`,
          weight: `${Math.floor(Math.random() * 1000) + 100}g`,
          dimensions: `${Math.floor(Math.random() * 30) + 10} × ${Math.floor(Math.random() * 30) + 10} × ${Math.floor(Math.random() * 30) + 10} cm`,
          warranty: "Lifetime warranty against manufacturing defects",
          shipping: "Free shipping on orders over $50",
          returnPolicy: "30-day money-back guarantee",
          reviews: MOCK_REVIEWS,
        }

        setProduct(formattedProduct)
        setError(null)
      } catch (err) {
        setError("Failed to load product")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div>Loading product...</div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-red-600">{error || "Product not found"}</div>
      </div>
    )
  }

  return (
    <main className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-foreground hover:text-muted-foreground mb-6 transition-colors"
        >
          <span>←</span> Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div className="bg-secondary rounded-lg aspect-square overflow-hidden">
            <img src={product.image || "/placeholder.svg"} alt={product.title} className="w-full h-full object-cover" />
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-semibold bg-primary text-primary-foreground px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>
            </div>

            <h1 className="text-3xl font-bold text-foreground mb-4">{product.title}</h1>

            <div className="flex items-center gap-4 mb-6">
              <StarRating rating={product.rating} />
              <span className="text-foreground">{product.reviewCount} reviews</span>
            </div>

            <p className="text-foreground text-sm mb-6 leading-relaxed">{product.description}</p>

            <div className="border-t border-border pt-6 mb-6">
              <p className="text-3xl font-bold text-foreground mb-6">${product.price.toFixed(2)}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">Brand</p>
                  <p className="text-foreground">{product.brand}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">SKU</p>
                  <p className="text-foreground">{product.sku}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">Weight</p>
                  <p className="text-foreground">{product.weight}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">Stock</p>
                  <p className="text-foreground">{product.stock} units available</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs text-muted-foreground font-semibold mb-2">Dimensions</p>
                <p className="text-foreground">{product.dimensions}</p>
              </div>

              <div className="flex gap-3 mb-6">
                {["bottle", "insulated", "eco-friendly"].map((tag) => (
                  <span key={tag} className="text-xs bg-secondary text-foreground px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity mb-3 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                Order Now
              </button>

              <div className="flex gap-4 text-xs text-foreground">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                  Fast Shipping
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 1C6.48 1 2 5.48 2 11s4.48 10 10 10 10-4.48 10-10S17.52 1 12 1zm-2 15l-5-5 1.41-1.41L10 12.17l7.59-7.59L19 6l-9 9z" />
                  </svg>
                  Secure Payment
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">Additional Information</h2>
          <div className="border border-border rounded-lg">
            <Accordion title="Warranty Information" content={product.warranty} />
            <Accordion title="Shipping Information" content={product.shipping} />
            <Accordion title="Return Policy" content={product.returnPolicy} />
          </div>
        </div>

        {/* Customer Reviews */}
        {product.reviews && product.reviews.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Customer Reviews</h2>
            <div className="space-y-6">
              {product.reviews.map((review: any, idx: any) => (
                <div key={idx} className="border-b border-border pb-6">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-foreground">{review.reviewer}</p>
                      <p className="text-xs text-muted-foreground">{review.email}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex gap-1 justify-end mb-2">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={`text-lg ${i < review.rating ? "text-accent" : "text-muted"}`}>
                            ★
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                  </div>
                  <p className="text-foreground">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}