export interface Product {
    id: number
    title: string
    description: string
    price: number
    rating: number
    reviewCount: number
    category: string
    image: string
    images?: string[]
    stock: number
    brand?: string
    sku?: string
    weight?: string
    dimensions?: string
    warranty?: string
    shipping?: string
    returnPolicy?: string
  }
  
  export interface Review {
    reviewer: string
    email: string
    comment: string
    rating: number
    date: string
  }
  
  export interface ProductDetail extends Product {
    reviews?: Review[]
  }
  