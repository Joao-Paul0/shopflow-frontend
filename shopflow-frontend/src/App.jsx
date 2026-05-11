import ProductList from './components/ProductList'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4">
        <h1 className="text-lg font-medium">ShopFlow</h1>
      </header>
      <main className="px-6 py-6">
        <ProductList />
      </main>
    </div>
  )
}