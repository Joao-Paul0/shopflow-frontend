# ShopFlow Frontend

Plataforma de e-commerce da ShopFlow. Catálogo de produtos com filtro
por categoria, carrinho de compras e checkout.

## Stack

- React 18
- Vite
- TailwindCSS

## Como rodar

```bash
npm install
npm run dev
```

Acesse http://localhost:5173

## Estrutura do projeto

```
src/
  components/
    ProductList.jsx   # listagem de produtos com filtro por categoria
    ProductCard.jsx   # card individual de produto
    FilterBar.jsx     # barra de filtros
    Cart.jsx          # carrinho de compras
    Header.jsx        # cabeçalho da aplicação
  api/
    products.js       # integração com API de produtos
  App.jsx
```

## Componentes principais

### ProductList

Renderiza a listagem de produtos e gerencia o filtro por categoria.

Props:
- `filterValue` (string) — categoria selecionada para filtrar os produtos

### ProductCard

Exibe um produto individual com nome, categoria e preço formatado.

Props:
- `product` (object) — objeto com id, name, category e price

## Time

- Felipe Silva — frontend developer
- Lucas Faria — tech lead
- Carla Mendes — product manager
