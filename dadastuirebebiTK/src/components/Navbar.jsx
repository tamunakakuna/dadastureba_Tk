import React from 'react';
import { Link } from 'react-router-dom'; // შემოგვაქვს Link

const Navbar = () => {
  return (
    <nav style={{ padding: '1rem', background: '#333', color: '#fff', display: 'flex', justifyContent: 'between', alignItems: 'center' }}>
      <h2 style={{ margin: 0 }}>ჩემი მაღაზია</h2>
      <ul style={{ display: 'flex', gap: '20px', listStyle: 'none', margin: 0 }}>
        <li>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>მთავარი</Link>
        </li>
        <li>
          <Link to="/checkout" style={{ color: '#fff', textDecoration: 'none' }}>შეკვეთის გაფორმება</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;