import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { CartContext } from "../../context/CartContext";
import { useContext } from "react";
import "./productdetails.css";
function ProductDetailPage() {
  const params = useParams();
  const productid = params.productid;
  const [product, setproduct] = useState({});
  const { addToCart } = useContext(CartContext);

  function productload() {
    fetch("https://fakestoreapi.com/products/" + productid)
      .then((Response) => {
        Response.json()
          .then((data) => {
            setproduct(data);
          })
          .catch((error) => {
            console.log(error);
          });
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    productload();
  }, productid);
  return (
    <>
      {
        <div>
          <img src={product.image} alt={product.title} />
          <div className="product-info">
            <h2>{product.title}</h2>
            <p>{product.description}</p>

            <strong className="product-price">${product.price}</strong>
            <div>
              {" "}
              <button onClick={() => addToCart(product)}>Add to cart</button>
            </div>
          </div>
        </div>
      }
    </>
  );
}

export default ProductDetailPage;
