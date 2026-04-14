import React from 'react';
import { Link } from 'react-router-dom';
import "./NavBar.css";
import { FaCartPlus } from "react-icons/fa6";
import { FaShopify } from "react-icons/fa";



const NavBar = () => {
  return (
    <>
      <header className='header-section'>
        <div className='logo'>
          <h1>Shopify</h1>
          <div className='logo-icon'>
            <FaShopify />
          </div>
        </div>
        <nav className='nav-contents'>
          <ul className='nav-links'>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/Blog">Blog</Link></li>
            <li><Link to="/Categories">Categories</Link></li>
          </ul>
        </nav>
        <div className='cart-icon'>
          <FaCartPlus />
        </div>
      </header>
    </>
  )
}

export default NavBar
