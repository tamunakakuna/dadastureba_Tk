import React, { useMemo } from 'react';
import ProductCard from './ProductCard'; // შვილი 


const MOCK_API_DATA = [
  { id: 1, title: 'სმარტფონი', price: 700, category: 'ელექტრონიკა', rating: { rate: 4.2, count: 120 } },
  { id: 2, title: 'ლეპტოპი', price: 1500, category: 'ელექტრონიკა', rating: { rate: 4.8, count: 85 } },
  { id: 3, title: 'ყურსასმენები', price: 100, category: 'აქსესუარები', rating: { rate: 3.9, count: 200 } },
  { id: 4, title: 'ჭკვიანი საათი', price: 300, category: 'ელექტრონიkა', rating: { rate: 4.5, count: 60 } },
];

const ProductList = ({ onAddToCart, onSelectProduct }) => {
  

  const sortedProducts = useMemo(() => {
    
    return [...MOCK_API_DATA].sort((a, b) => b.rating.rate - a.rating.rate);
  }, []);

  return (
    <div style={{ flex: 1, padding: '1rem' }}>
      <h2>პროდუქტები (დალაგებული რეიტინგის კლებადობით)</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        
        {sortedProducts.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={onAddToCart} 
            onSelectProduct={onSelectProduct} 
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;