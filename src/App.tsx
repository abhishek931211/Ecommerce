import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ProductProvider } from "./context/ProductContext"
import Header from "./components/Header"
import ProductsPage from "./pages/ProductsPage"
import ProductDetailPage from "./pages/ProductDetailPage"

function App() {
  return (
    <ProductProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
      </Router>
    </ProductProvider>
  )
}

export default App
