import './aboutus.css'
function AboutUs() {
    
    return ( <>
    
    <div  className="bigdummyGroup"><div className="image"><img src="	https://corporate.flipkart.net/assets/images/flipkart-group.jpg"/></div>
    <div className="description" ><h1>{"The BigDummy Group"}</h1><p>{"The BigDummy Group is one of India's leading digital commerce entities and includes group companies Flipkart, Myntra, Flipkart Wholesale, Flipkart Health+, Cleartrip and ANS Commerce."}</p> <button className='button'>{"ABOUT US"}</button></div>
   
   
    </div>
    <div className="Ethics"><h1>{"Ethics & Compliance"}</h1><img src='https://corporate.flipkart.net/assets/images/Homepage_ethics.jpg'/>
    <p>{"Building trust with Integrity. At Flipkart, every decision made is based on ethical and moral principles - no success is meaningful if it's not achieved the right way."}</p> <button className='button'>KNOW MORE</button>
   
  </div>
    


    
   
    
    </> );
}

export default AboutUs;