import { useState,useEffect,useContext } from "react";
import productcard from "../productcard/productcard";
import { CartContext } from "../../context/CartContext";
import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar
} from 'react-icons/fa';
import './cart.css'

function Cart() {
     

     const { cartItems,removeFromCart } = useContext(CartContext);
      if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your Cart is Empty</h2>
       
      </div>
    );
  }
     
    return ( 
     <>
     <h1>Cart Items</h1>
     
      {
     cartItems.map((item)=>{
        const rating = item.rating.rate;

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        return (<div className="item-card">
            <img src={item.image} alt={item.title} />
            <div className="item-info">
              <h2>{item.title}</h2>
             
                      <div className="item-rating">
                  {Array(fullStars).fill().map((_, i) => (
                    <FaStar key={'full-' + i} className="star full" />
                  ))}
                  {hasHalfStar && <FaStarHalfAlt className="star half" />}
                  {Array(emptyStars).fill().map((_, i) => (
                    <FaRegStar key={'empty-' + i} className="star empty" />
                  ))}
                  <span className="rating-count">({item.rating.count})</span>
                </div>
        
              <strong  className='item-price'>${item.price}</strong>
             <div> <button onClick={() => removeFromCart(item.id)}>Remove From Cart</button></div>
            </div>
          </div>)
           
     })
      }

    
      <button>CHECKOUT</button>
     </>


     );
}


export default Cart;