import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux'; 
import { addToCart } from '../context/cartSlice'; 
import { PRODUCTS_DATA } from '../data';

const HomePage = () => {
  const dispatch = useDispatch(); 

  const sortedProducts = useMemo(() => {
    return [...PRODUCTS_DATA].sort((a, b) => b.rating.rate - a.rating.rate);
  }, []);

  return (
    <div style={{ padding: '2rem', flex: 1 }}>
      <h2>პროდუქტები</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        {sortedProducts.map((product) => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px', background: '#fff' }}>
            <h3>{product.title}</h3>
            <p>ფასი: {product.price} $</p>
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <Link to={`/products/${product.id}`} style={{ padding: '5px 10px', background: '#007bff', color: '#fff', textDecoration: 'none', borderRadius: '3px' }}>
                დეტალები
              </Link>
              
             
              <button 
                onClick={() => dispatch(addToCart(product))} 
                style={{ padding: '5px 10px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' }}
              >
                კალათაში დამატება
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;