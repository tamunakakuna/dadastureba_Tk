import React from 'react';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik'; 
import * as Yup from 'yup'; 


const checkoutValidationSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, 'სახელი უნდა შედგებოდეს მინიმუმ 3 სიმბოლოსგან')
    .required('სახელის ველი სავალდებულოა'),
  email: Yup.string()
    .email('გთხოვთ, მიუთითოთ სწორი ელ-ფოსტის ფორმატი')
    .required('ელ-ფოსტის ველი სავალდებულოა'),
  address: Yup.string()
    .min(5, 'მისამართი უნდა იყოს უფრო კონკრეტული (მინ. 5 სიმბოლო)')
    .required('მისამართის ველი სავალდებულოა'),
});

const CheckoutPage = () => {
  
  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      address: '',
    },
    validationSchema: checkoutValidationSchema, 
    onSubmit: (values, { resetForm }) => {
      
      console.log('გაგზავნილი შეკვეთის მონაცემები:', values);
      alert(`შეკვეთა წარმატებით გაფორმდა! \nმადლობა, ${values.name}!`);
      resetForm(); 
    },
  });

  return (
    <div style={{ padding: '2rem', flex: 1 }}>
      <h2>გაფორმება 💳</h2>
      
    
      <form onSubmit={formik.handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' }}>
        
        {/* ველი 1: სახელი */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <label htmlFor="name">სახელი და გვარი:</label>
          <input
            id="name"
            type="text"
            
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            style={{ padding: '10px', border: formik.touched.name && formik.errors.name ? '1px solid red' : '1px solid #ccc' }}
          />
         
          {formik.touched.name && formik.errors.name && (
            <span style={{ color: 'red', fontSize: '13px' }}>{formik.errors.name}</span>
          )}
        </div>

    
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <label htmlFor="email">ელ-ფოსტა:</label>
          <input
            id="email"
            type="email"
            
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            style={{ padding: '10px', border: formik.touched.email && formik.errors.email ? '1px solid red' : '1px solid #ccc' }}
          />
          {formik.touched.email && formik.errors.email && (
            <span style={{ color: 'red', fontSize: '13px' }}>{formik.errors.email}</span>
          )}
        </div>

      
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <label htmlFor="address">მიწოდების მისამართი:</label>
          <input
            id="address"
            type="text"
           
            name="address"
            value={formik.values.address}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            style={{ padding: '10px', border: formik.touched.address && formik.errors.address ? '1px solid red' : '1px solid #ccc' }}
          />
          {formik.touched.address && formik.errors.address && (
            <span style={{ color: 'red', fontSize: '13px' }}>{formik.errors.address}</span>
          )}
        </div>

        {/* გაგზავნის ღილაკი */}
        <button 
          type="submit" 
          disabled={!formik.isValid || !formik.dirty}
          style={{ 
            padding: '10px', 
            background: formik.isValid && formik.dirty ? '#007bff' : '#cccccc', 
            color: '#fff', 
            border: 'none', 
            cursor: formik.isValid && formik.dirty ? 'pointer' : 'not-allowed',
            fontWeight: 'bold'
          }}
        >
          შეკვეთის გაგზავნა
        </button>
      </form>

      <Link to="/" style={{ display: 'inline-block', marginTop: '20px' }}>უკან დაბრუნება</Link>
    </div>
  );
};

export default CheckoutPage;