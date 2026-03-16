let cart=[];
let total=0;

function addToCart(name,price){

cart.push({name,price});

total+=price;

document.getElementById("cart-count").innerText=cart.length;

updateCart();

}

function updateCart(){

let list=document.getElementById("cart-items");

list.innerHTML="";

cart.forEach(item=>{

let li=document.createElement("li");

li.innerText=item.name+" - ₹"+item.price;

list.appendChild(li);

});

document.getElementById("total").innerText=total;

}

function toggleCart(){

document.getElementById("cart-sidebar").classList.add("active");

}

function closeCart(){

document.getElementById("cart-sidebar").classList.remove("active");

}

function checkout(){

if(cart.length===0){

alert("Cart is empty!");

return;

}

alert("🎉 Order placed successfully!\nYour food will arrive soon.");

cart=[];
total=0;

document.getElementById("cart-count").innerText=0;

updateCart();

}