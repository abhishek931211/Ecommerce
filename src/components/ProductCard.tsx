import { Link } from "react-router-dom"
import StarRating from "./StarRating"
import type { Product } from "../types/products"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-white rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
        <div className="aspect-square bg-secondary overflow-hidden">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-semibold text-foreground text-sm line-clamp-2">{product.title}</h3>
          <div className="mt-2 mb-2">
            <StarRating rating={product.rating} />
            {/* <p className="text-xs text-muted-foreground">({product.reviews})</p> */}
          </div>
          <p className="text-lg font-bold text-foreground mt-auto">${product.price.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  )
}
