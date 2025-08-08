import React, { useState, useMemo, useCallback } from 'react';
import ProductCard from './components/ProductCard';
import { Product, Category } from './types/product';

const initialProducts: Product[] = [
  {
    id: 1,
    name: 'Смартфон',
    price: 25000,
    available: true,
    tags: ['Android', '5G'],
    coordinates: [55.751244, 37.618423],
    category: Category.Electronics,
  },
  {
    id: 2,
    name: 'Книга "TypeScript для начинающих"',
    price: 1200,
    available: false,
    tags: ['программирование', 'TypeScript'],
    coordinates: [59.934280, 30.335099],
    category: Category.Books,
  },
  {
    id: 3,
    name: 'Футболка',
    price: 700,
    available: true,
    tags: ['одежда', 'лето'],
    coordinates: [56.838926, 60.605702],
    category: Category.Clothing,
  },
];

function App() {
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  const filteredProducts = useMemo(() => {
    return showAvailableOnly
      ? initialProducts.filter(p => p.available)
      : initialProducts;
  }, [showAvailableOnly]);

  const toggleAvailable = useCallback(() => {
    setShowAvailableOnly(prev => !prev);
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Каталог товаров</h1>
      <label style={{ display: 'block', marginBottom: 16 }}>
        <input
          type="checkbox"
          checked={showAvailableOnly}
          onChange={toggleAvailable}
          style={{ marginRight: 8 }}
        />
        Показать только доступные
      </label>

      {filteredProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default App;