import React from "react";
import Home from './pages/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Blog from "./pages/Blog";
import Categories from './pages/Categories'
import HeroSection from "./components/HeroSection";
import Product from "./components/Product"
import ProductDetailsPage from "./pages/ProductDetailsPage";

function App() {
  return <>
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/Blog' element={<Blog />}></Route>
        <Route path='/Categories' element={<Categories />}></Route>
        <Route path={'/products/:id'} element={<ProductDetailsPage />}></Route>
      </Routes>
      <HeroSection />
    </BrowserRouter>
    <Product />
  </>;
}

export default App
