import logo from "./logo.svg";
import "./App.css";
import Header from "./components/header/Header";
import Home from "./components/home/Home";
import Footer from "./components/footer/Footer";
import ProductList from "./components/ProductList";
import { CartProvider } from "./context/CartContext.js";
import Cart from "./components/cart/cart.js";
import ProductDetailPage from "./components/productDetailpage/ProductDetails.js";
import AboutUs from "./components/aboutUs/AboutUs.js";
import ContactUs from "./components/contactUs/ContactUs.js";
import { Routes, Route } from "react-router-dom";
import NotFound from "./components/Notfount.js";
import { useState } from "react";
function App() {
   const[searchText,setSearchText] = useState('')

  function onSearchChange($e)
  {
     console.log($e.target.value)
     setSearchText($e.target.value)
  }
  return (
    <>
      <CartProvider>
        <Header  onSearchChange={onSearchChange}/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/products" element={<ProductList  searchText={searchText}/>} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/products/:productid" element={<ProductDetailPage />} />
        </Routes>
        <Footer />
      </CartProvider>
    </>
  );
}

export default App;
