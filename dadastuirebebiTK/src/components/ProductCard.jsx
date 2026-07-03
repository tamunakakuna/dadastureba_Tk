import React from 'react';


const ProductCard = ({ product, onAddToCart, onSelectProduct }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px', background: '#fff' }}>
      <h3>{product.title}</h3>
      <p>კატეგორია: {product.category}</p>
      <p style={{ fontWeight: 'bold', color: '#28a745' }}>ფასი: {product.price} $</p>
      
      
      <p>რეიტინგი: ⭐ {product.rating.rate} ({product.rating.count} ხმა)</p>
      
      <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
        <button onClick={() => onSelectProduct(product)} style={{ padding: '5px 10px', cursor: 'pointer' }}>
          დეტალები
        </button>
        
      
        <button 
          onClick={() => onAddToCart(product)} 
          style={{ padding: '5px 10px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' }}
        >
          კალათაში დამატება
        </button>
      </div>
    </div>
  );
};

export default ProductCard;