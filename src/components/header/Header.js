import logoimage from '../../assets/images/logo2.png';
import { FaShoppingCart } from 'react-icons/fa'; 
import { NavLink } from 'react-router-dom';
import './header.css'

function Header (props) {
  function onSearchChange($e){
    props.onSearchChange($e)
  }
    return ( 
      <>
      <nav className= "navbar navbar-expand-lg bg-body-tertiary " >
  <div className="container-fluid">
    <a className="navbar-brand" href="#"><img  src={logoimage} height="100px"/></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className="nav-link " aria-current="page" to ="/">Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to ="/products">Products</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to ="/aboutus">About Us</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className="nav-link" to ="/contactus">Contact Us</NavLink>
        </li>
       
       <li className="nav-item">
          <NavLink className="nav-link" to ="/cart"> <FaShoppingCart size={24} style={{ marginLeft: 'auto' }} />cart</NavLink>
        </li>
      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" onChange={onSearchChange}/>
        <button className="btn btn-outline-success" type="submit" >Search</button>
      </form>
    </div>
  </div>
</nav>
      
      
      </>

     );
}

export default Header ;