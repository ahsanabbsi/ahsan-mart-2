let products = JSON.parse(localStorage.getItem("products")) || [

{
name:"Fresh Apples",
price:"250",
image:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=600&q=80"
},

{
name:"Milk",
price:"180",
image:"https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80"
},

{
name:"Rice",
price:"350",
image:"https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80"
}

];

function displayProducts(){

let list=document.getElementById("productList");

list.innerHTML="";

products.forEach((product,index)=>{

list.innerHTML+=`

<div class="product">

<img src="${product.image}" alt="${product.name}">

<div class="product-content">

<h3>${product.name}</h3>

<p class="price">Rs. ${product.price}</p>

<button onclick="buyProduct('${product.name}')">
Buy Now
</button>

<br><br>

<button onclick="deleteProduct(${index})">
Delete
</button>

</div>

</div>

`;

});

localStorage.setItem("products",JSON.stringify(products));

}

function addProduct(){

let name=document.getElementById("productName").value;

let price=document.getElementById("productPrice").value;

let image=document.getElementById("productImage").value;

if(name==""||price==""||image==""){

alert("Please fill all fields.");

return;

}

products.push({

name:name,

price:price,

image:image

});

displayProducts();

document.getElementById("productName").value="";

document.getElementById("productPrice").value="";

document.getElementById("productImage").value="";

}

function deleteProduct(index){

products.splice(index,1);

displayProducts();

}

function buyProduct(name){

alert("Thank you for buying "+name);

}

function registerCustomer(){

let name=document.getElementById("customerName").value;

let phone=document.getElementById("customerPhone").value;

let email=document.getElementById("customerEmail").value;

if(name==""||phone==""||email==""){

alert("Please complete registration.");

return;

}

document.getElementById("message").innerHTML=

"✅ Thank you <b>"+name+"</b>, you are successfully registered.";

document.getElementById("customerName").value="";

document.getElementById("customerPhone").value="";

document.getElementById("customerEmail").value="";

}

function scrollProducts(){

document.getElementById("products").scrollIntoView({

behavior:"smooth"

});

}

displayProducts();