// ==========================
// CART SYSTEM (LOCAL STORAGE)
// ==========================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
    document.getElementById("cart-count").textContent = cart.length;
}

updateCartCount();


// ==========================
// ORDER BUTTON → ADD TO CART
// ==========================
const orderButtons = document.querySelectorAll('.btn-primary');

orderButtons.forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();

        let box = this.closest('.food-menu-box');
        let name = box.querySelector('h4').textContent;
        let price = box.querySelector('.food-price').textContent;

        let item = { name, price };

        let exists = cart.find(i => i.name === name);

        if (!exists) {
            cart.push(item);
        } else {
            showToast("Item already in cart!");
            return;
        }
        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        showToast(name + " added to cart!");
    });
});


// ==========================
// SEARCH BUTTON FUNCTIONALITY
// ==========================
const searchForm = document.querySelector('.food-search form');
const searchInput = document.querySelector('input[name="search"]');
const foodItems = document.querySelectorAll('.food-menu-box');
searchInput.addEventListener('keyup', function () {
    let value = searchInput.value.toLowerCase();

    foodItems.forEach(item => {
        let name = item.querySelector('h4').textContent.toLowerCase();
        item.style.display = name.includes(value) ? "block" : "none";
    });
});

// ==========================
// CATEGORY CLICK FILTER
// ==========================
const categories = document.querySelectorAll('.box-3');

categories.forEach(category => {
    category.addEventListener('click', function () {

        let text = this.innerText.toLowerCase();

        foodItems.forEach(item => {
            let name = item.querySelector('h4').textContent.toLowerCase();

            if (
                (text.includes("street") && name.includes("pav")) ||
                (text.includes("rasoi") && name.includes("paneer")) ||
                (text.includes("sweet") && (name.includes("lassi") || name.includes("gulab")))
            ) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});


// ==========================
// SMOOTH SCROLL NAVBAR
// ==========================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});


// ==========================
// TOAST NOTIFICATION (BETTER THAN ALERT)
// ==========================
function showToast(message) {
    let toast = document.createElement("div");
    toast.textContent = message;

    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "black";
    toast.style.color = "white";
    toast.style.padding = "10px 20px";
    toast.style.borderRadius = "5px";
    toast.style.zIndex = "1000";
    toast.classList.add("toast");

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 2000);
}
