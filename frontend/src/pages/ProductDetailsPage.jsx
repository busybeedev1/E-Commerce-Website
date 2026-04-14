import React from 'react'
import NavBar from '../components/NavBar';
import { useParams } from 'react-router-dom';
import { products } from '../../data.js';

const ProductDetailsPage = () => {
  const { id } = useParams();

  let product = products.find((prod) => prod.id === parseInt(id));

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div>
      <NavBar />
      <div className="products-details-section">
        <img src={product.image} alt={product.name} />
        <h2>Product Name: {product.name}</h2>
        <h3>Price: {product.price}</h3>
        <h3>Description: {product.description}</h3>
      </div>
    </div>
  );
};

export default ProductDetailsPage;