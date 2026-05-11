export const fetchProducts = () =>
  Promise.resolve([
    { id: 1, name: 'Notebook Pro', category: 'Eletrônicos', price: 3499 },
    { id: 2, name: 'Fone Bluetooth', category: 'Eletrônicos', price: 299 },
    { id: 3, name: 'Camiseta Dev', category: 'Roupas', price: 79 },
    { id: 4, name: 'Moletom Clean', category: 'Roupas', price: 149 },
    { id: 5, name: 'Caneca Code', category: 'Casa', price: 49 },
    { id: 6, name: 'Mousepad XL', category: 'Casa', price: 89 },
  ])