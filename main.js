const products = [
  { name:"Cool Product", description:"Description here", price:5000, image:"product.jpg" }
];

function loadProducts(){
  const productDiv = document.getElementById("product-list");
  products.forEach((product,index)=>{
    const card = document.createElement("div");
    card.innerHTML = `<img src="${product.image}"/><h3>${product.name}</h3><p>${product.description}</p><p>₦${product.price}</p><button onclick="pay(${product.price})">Buy Now</button>`;
    card.style.opacity = 0;
    productDiv.appendChild(card);
    setTimeout(()=>{ card.style.transition="opacity 0.5s"; card.style.opacity=1; }, index*100);
  });
}

function pay(amountNaira){
  const email = prompt("Enter your email") || 'customer@example.com';
  var handler = PaystackPop.setup({
    key:'pk_test_1f1c401fadbf76e9bb536fee60af2cf7343127a2',
    email:email,
    amount:amountNaira*100,
    currency:'NGN',
    ref:''+Math.floor((Math.random()*1000000000)+1),
    callback:function(response){
      fetch('https://my-store-backend1.onrender.com',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({ reference:response.reference,email })
      }).then(r=>r.json()).then(data=>{
        if(data.status==='success'){ if(typeof fbq==='function') fbq('track','Purchase',{value:amountNaira,currency:'NGN'}); alert("Payment successful"); }
        else alert('Payment verification failed.');
      }).catch(()=> alert('Network error'));
    },
    onClose:function(){ alert('Payment cancelled.'); }
  });
  handler.openIframe();
}

window.onload = loadProducts;