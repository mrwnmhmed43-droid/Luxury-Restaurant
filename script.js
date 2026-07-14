let menuBtn = document.getElementById("menuBtn");
let menuSection = document.getElementById("menu");
let navbar = document.querySelector(".navbar");


let modal = document.getElementById("modal");
let modalImage = document.getElementById("modalImage");
let modalName = document.getElementById("modalName");
let modalPrice = document.getElementById("modalPrice");
let closeBtn = document.getElementById("closeBtn");
let searchInput = document.getElementById("searchInput");
let reservationForm = document.querySelector(".reservation-form");

let filterButtons = document.querySelectorAll(".menu-buttons button");

let cartCounter = document.getElementById("cartCounter");


let cartModal = document.getElementById("cartModal");

let cartItems = document.getElementById("cartItems");

let totalPrice = document.getElementById("totalPrice");

let clearCart = document.getElementById("clearCart");

let closeCart = document.getElementById("closeCart");
let checkoutBtn = document.getElementById("checkoutBtn");
let checkoutSuccess = document.getElementById("checkoutSuccess");

let continueBtn = document.getElementById("continueBtn");
let menuIcon = document.getElementById("menuIcon");
let navLinks = document.querySelector(".nav-links");


let menu = [

    {
        name: "Grilled Steak",
        price: "$25",
        image: "images/steak.jpg",
        category: "Steak"
    },

    {
        name: "Luxury Burger",
        price: "$15",
        image: "images/burger.jpg",
        category: "Burger"
    },

    {
        name: "Italian Pasta",
        price: "$18",
        image: "images/pasta.jpg",
        category: "Pasta"
    },

    {
        name: "Chocolate Dessert",
        price: "$12",
        image: "images/dessert.jpg",
        category: "Dessert"
    },

    {
        name: "Fresh Orange Juice",
        price: "$8",
        image: "images/drink.jpg",
        category: "Drink"
    }

];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

cartCounter.textContent = `🛒 Cart (${cart.length})`;

let menuContainer = document.querySelector(".menu-container");



function displayMenu(menuItems = menu) {

    menuContainer.innerHTML = "";

   menuItems.forEach(function(item){

        menuContainer.innerHTML += `

        <div class="menu-card" onclick="showDetails('${item.name}','${item.price}','${item.image}')">

            <img src="${item.image}">

            <h3>${item.name}</h3>

            <span>${item.price}</span>
             <button onclick="addToCart('${item.name}')">
        🛒 Add To Cart
    </button>

        </div>

        `;

    });

}




menuBtn.addEventListener("click", function () {

    menuSection.scrollIntoView({
        behavior: "smooth"
    });

});
window.addEventListener("scroll", function () {

    if (window.scrollY > 100) {

        navbar.style.background = "#000";

    } else {

        navbar.style.background = "rgba(0,0,0,.6)";

    }

});
filterButtons[0].classList.add("active");

filterButtons.forEach(function(button){

    button.addEventListener("click", function(){

        filterButtons.forEach(function(btn){
            btn.classList.remove("active");
        });

        button.classList.add("active");

        let category = button.dataset.category;

        if(category === "All"){

            displayMenu(menu);

        }else{

            let filteredMenu = menu.filter(function(item){

                return item.category === category;

            });

            displayMenu(filteredMenu);

        }

    });

});
function showDetails(name, price, image){

    modal.style.display = "flex";

    modalImage.src = image;

    modalName.textContent = name;

    modalPrice.textContent = price;

}

closeBtn.addEventListener("click", function(){

    modal.style.display = "none";

});

window.addEventListener("click", function(event){

    if(event.target === modal){

        modal.style.display = "none";

    }

});
reservationForm.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Your table has been reserved successfully!");

    reservationForm.reset();

});
searchInput.addEventListener("input", function(){

    let value = searchInput.value.toLowerCase();

    let filteredMenu = menu.filter(function(item){

        return item.name.toLowerCase().includes(value);

    });

    displayMenu(filteredMenu);

});
function addToCart(name){

    let selectedItem = menu.find(function(item){
        return item.name === name;
    });

    cart.push(selectedItem);
    saveCart();

    cartCounter.textContent = `🛒 Cart (${cart.length})`;

}
function displayCart(){

    cartItems.innerHTML = "";

    let total = 0;

   cart.forEach(function(item, index){
cartItems.innerHTML += `
<div class="cart-item">

    <span>${item.name} - ${item.price}</span>

    <button onclick="removeFromCart(${index})">Delete</button>

</div>
`;
        total += Number(item.price.replace("$",""));

    });

    totalPrice.textContent = `Total: $${total}`;

}
cartCounter.addEventListener("click", function(){

    cartModal.style.display = "flex";

    displayCart();

});
closeCart.addEventListener("click", function(){

    cartModal.style.display = "none";

});
clearCart.addEventListener("click", function(){

    cart = [];
    saveCart();

    cartCounter.textContent = "🛒 Cart (0)";

    displayCart();

});
function removeFromCart(index){

    cart.splice(index,1);
    saveCart();

    cartCounter.textContent = `🛒 Cart (${cart.length})`;

    displayCart();

}
function saveCart(){

    localStorage.setItem("cart", JSON.stringify(cart));

}
checkoutBtn.addEventListener("click", function(){

    if(cart.length === 0){

        alert("Your cart is empty!");

        return;

    }

checkoutSuccess.style.display = "flex";

    cart = [];

    saveCart();

    displayCart();

    cartCounter.textContent = "🛒 Cart (0)";

    cartModal.style.display = "none";

});
continueBtn.addEventListener("click", function(){

    checkoutSuccess.style.display = "none";

});

menuIcon.addEventListener("click", function(){

    navLinks.classList.toggle("active");

});
displayMenu();
displayCart();