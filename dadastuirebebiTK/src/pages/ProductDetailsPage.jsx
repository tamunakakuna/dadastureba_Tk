import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../context/cartSlice';
import { PRODUCTS_DATA } from '../data';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  
  const product = PRODUCTS_DATA.find((item) => item.id === Number(id));

  if (!product) return <div style={{ padding: '2rem' }}>პროდუქტი ვერ მოიძებნა!</div>;

  return (
    <div style={{ padding: '2rem', flex: 1 }}>
      <Link to="/" style={{ display: 'inline-block', marginBottom: '20px' }}>⬅ მთავარზე დაბრუნება</Link>
      <h2>{product.title}</h2>
      <p style={{ fontSize: '22px', color: '#28a745', fontWeight: 'bold' }}>ფასი: {product.price} $</p>
      
      <button 
        onClick={() => dispatch(addToCart(product))} 
        style={{ padding: '10px 20px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }}
      >
        კალათაში დამატება
      </button>
    </div>
  );
};

export default ProductDetailsPage;