import { Link } from "react-router-dom"

export default function Header() {
  return (
    <header className="bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link to="/" className="text-2xl font-bold text-foreground">
          Product Catalog
        </Link>
        <p className="text-muted-foreground text-sm mt-1">Discover our wide selection of quality products</p>
      </div>
    </header>
  )
}
