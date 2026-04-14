import React from 'react';
import { products } from '../../data.js';
import "./Product.css";


const Product = () => {
  return <>
    <div className="product-section">
      <h1 id='products-text'>Our Products</h1>
      <div className="product-container">
        {products.map((prod) => {
          return (
              <div key={prod.id} className="product-card">
                <div className="product-img">
                  <img src={prod.image} />
                </div>
                <h2>
                  Product Name: {prod.name}
                </h2>
                <h3>
                  Price: {prod.price}
                </h3>
                <h3>
                  Category: {prod.category}
                </h3>
                <div className="showmorebtn">
                  <button>
                    <a href={`/products/${prod.id}`}>Details</a></button>
                </div>
              </div>
          );
        })}
      </div>
    </div>
  </>;
}

export default Product
