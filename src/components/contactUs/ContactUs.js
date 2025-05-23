import './contactus.css'
function ContactUs() {
    return ( <>
    <h1>{"BigDummy Help Center | 24x7 Customer Care Support"}</h1>
    <p>{"The BigDummy Help Centre page lists out various types of issues that you may have encountered so that there can be quick resolution and you can go back to shopping online. For example, you can get more information regarding order tracking, delivery date changes, help with returns (and refunds), and much more. The BigDummy Help Centre also lists out more information that you may need regarding BigDummy Plus, payment, shopping, and more. The page has various filters listed out on the left-hand side so that you can get your queries solved quickly, efficiently, and without a hassle. You can get the BigDummy Help Centre number or even access BigDummy Help Centre support if you need professional help regarding various topics. The support executive will ensure speedy assistance so that your shopping experience is positive and enjoyable. You can even inform your loved ones of the support page so that they can properly get their grievances addressed as well. Once you have all your queries addressed, you can pull out your shopping list and shop for all your essentials in one place. You can shop during festive sales to get your hands on some unbelievable deals online. This information is updated on 23-May-25"}</p>
   
   
    <div className="container">
   

 <div className="typeOfIssue">
      <strong>{"TYPE OF ISSUE"}</strong>  
     <div> <span>{"Help with your issues"}</span></div>
     <div> <span>{"Help with your order"}</span></div>
     <div> <span>{"Help with other issues"}</span></div>
     <div> <span>{"Delivery relateds"}</span></div>
     <div> <span>{"Refunds related"}</span></div>
    </div>
<div  className="reFundRelated">

    <div>{<img src='https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/help-centre-login_c08f8f.png'/>}</div>
    <div><span>{"Login to get help with your recent orders and issues"}</span></div>
    <div><button>LOGIN</button></div>
    <div className='issues'>
<h2>{"What issue are you facing?"}</h2>
  <ul>
    <li>{"I want to manage my order"}</li>
    <li>{"I want help with returns and refunds"}</li>
    <li>{"I want help with other issues"}</li>
    <li>{"I want to contact with the seller"}</li>



  </ul>
</div>

</div>


    </div>
    
    </> );
}

export default ContactUs;