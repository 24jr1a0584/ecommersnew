let cart=JSON.parse(localStorage.getItem("cart"))||[];
  function login(e)
  {
  e.preventionDefault();// refresh avvakunda vundataniki
  window.location.href="home.html";
}

 function register(e)
 {
  e.preventionDefault();
  alert("registraztion success");
    window.location.href="home.html";
  

 }

 function addToCart(name,price)
 {
   cart.push({ name,prize});
   localStorage.setItem("cart",JSON.stringify(cart));
   alert("added to cart");

 }
 function loadCart(){
  const cartDiv= DocumentFragment.getElementById("cart");
  if(!cartDiv) return;

    let total =0;
    cartDiv.innerHTML="";
     
    cart.forEach(item => {
       total+= item.price;
       cartDiv.innerHTML+= '<div>${item.name} -  ₹${item.price}</div>';
       });
         
      
       
        document.getElementByElement("total").innerText ="total  = ₹" +total;
      }
      loadCart();