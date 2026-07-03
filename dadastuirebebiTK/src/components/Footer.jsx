import React from 'react';

const Footer = () => {
  return (
    <footer style={{ padding: '1rem', background: '#222', color: '#fff', marginTop: 'auto', textAlign: 'center' }}>
      <p>&copy; {new Date().getFullYear()} ყველა უფლება დაცულია 2026 .</p>
    </footer>
  );
};

export default Footer;