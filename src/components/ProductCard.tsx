import React from 'react';
import { Product } from '../types/product';

type Props = {
  product: Product;
};

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: 8,
      padding: 16,
      marginBottom: 16,
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      backgroundColor: '#fff',
    }}>
      <h2 style={{ margin: '0 0 8px 0' }}>{product.name}</h2>
      <p style={{ margin: 0 }}><strong>Цена:</strong> {product.price} ₽</p>
      <p style={{ margin: 0 }}><strong>В наличии:</strong> {product.available ? 'Да' : 'Нет'}</p>
      <p style={{ margin: 0 }}><strong>Категория:</strong> {product.category}</p>
      <p style={{ margin: 0 }}><strong>Теги:</strong> {product.tags.join(', ')}</p>
      <p style={{ margin: 0, fontSize: 12, color: '#666' }}>
        Склад: широта {product.coordinates[0]}, долгота {product.coordinates[1]}
      </p>
    </div>
  );
};

export default ProductCard;
