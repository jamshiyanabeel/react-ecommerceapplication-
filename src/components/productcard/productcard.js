import './productcard.css'
 import React, { useContext } from 'react';
import { CartContext } from '../../context/CartContext'
import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Productcard(props) {
   const product=props.product;
   
  const rating = product.rating.rate;

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
   
    const { addToCart } = useContext(CartContext);
    return (
       <Link to={'/products/'+product.id}>
     <div className="product-card">
    <img src={product.image} alt={product.title} />
    <div className="product-info">
      <h2>{product.title}</h2>
     
              <div className="product-rating">
          {Array(fullStars).fill().map((_, i) => (
            <FaStar key={'full-' + i} className="star full" />
          ))}
          {hasHalfStar && <FaStarHalfAlt className="star half" />}
          {Array(emptyStars).fill().map((_, i) => (
            <FaRegStar key={'empty-' + i} className="star empty" />
          ))}
          <span className="rating-count">({product.rating.count})</span>
        </div>

      <strong  className='product-price'>${product.price}</strong>
     <div> <button onClick={() => addToCart(product)}>Add to cart</button></div>
    </div>
  </div>
   



    </Link>  );
}

export default Productcard;