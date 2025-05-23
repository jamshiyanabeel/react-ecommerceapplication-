import { useState, useEffect } from "react";
import ProductCard from "./productcard/productcard.js";
import './productList.css'
// import FilterContext from '../context/FilterContext.js'
function ProductList(props) {
 const searchText=props.searchText;
  console.log("productlist",searchText )
  const [products, setproducts] = useState([]);

  const LoadProducts =(() => {
    fetch("https://fakestoreapi.com/products").then((Response) => {
      Response.json()
        .then((data) =>
          setproducts(data)
        ).catch((error) => {
            console.log("json convertion error");
          })
       
    }) .catch((error)=>{console.log(error)});;
  });
 
useEffect(()=>{LoadProducts()},[])


        const filteredProducts = products.filter((product) =>
  (product.title || "").toLowerCase().includes((searchText || "").toLowerCase())
);


  return(
  < div className="productlist">
  {
   filteredProducts.map((p) => {
       return <ProductCard   product={p} />
   })
  
  }
   </div>
  ) 
}


export default ProductList;
