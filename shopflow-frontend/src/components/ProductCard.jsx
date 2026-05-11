export default function ProductCard({ product }) {
  console.log('render ProductCard', product.id)

  return (
    <div className="border rounded-lg p-4 bg-white">
      <h3 className="font-medium text-sm">{product.name}</h3>
      <p className="text-xs text-gray-500 mt-1">{product.category}</p>
      <p className="text-sm font-medium mt-2">
        R$ {product.price.toLocaleString('pt-BR')}
      </p>
    </div>
  )
}