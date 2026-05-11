import { useState, useEffect } from 'react'
import { fetchProducts } from '../api/products'
import ProductCard from './ProductCard'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState('')

  useEffect(() => {
    fetchProducts().then(data => setProducts(data))
  }, [])

  function handleFilter(cat) {
    setCategory(cat)

    if (cat === '') {
      fetchProducts().then(data => setProducts(data))
      return
    }

    for (let i = products.length - 1; i >= 0; i--) {
      if (products[i].category !== cat) {
        products.splice(i, 1)
      }
    }
    setProducts([...products])
  }

  return (
    <div className="p-4">
      <select
        onChange={e => handleFilter(e.target.value)}
        className="mb-4 p-2 border rounded"
      >
        <option value="">Todas as categorias</option>
        <option value="Eletrônicos">Eletrônicos</option>
        <option value="Roupas">Roupas</option>
        <option value="Casa">Casa</option>
      </select>
      <div className="grid grid-cols-3 gap-4">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}