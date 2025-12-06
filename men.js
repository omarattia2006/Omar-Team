// Dark/Light Mode
function toggleTheme() {
    document.body.classList.toggle("dark");
}

// Cart System
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let totalPrice = 0;
let totalCount = 0;

// Update cart count on load
updateCartCount();

// Add to Cart
document.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", function () {
        // Get product data
        let card = this.parentElement;
        let name = card.querySelector("h3").innerText;
        let priceText = card.querySelector("p strong").innerText;
        let price = parseInt(priceText.replace(/[^0-9]/g, ''));
        let img = card.querySelector("img").src;

        // Add to cart
        let product = {
            name: name,
            price: price,
            img: img
        };

        cart.push(product);
        
        // Update totals
        totalPrice += price;
        totalCount += 1;

        // Save to localStorage
        localStorage.setItem("cart", JSON.stringify(cart));

        // Update display
        document.getElementById("totalPrice").textContent = totalPrice;
        document.getElementById("totalCount").textContent = totalCount;
        updateCartCount();

        // Show popup
        showPopup(name);
    });
});

// Update cart counter
function updateCartCount() {
    let countSpan = document.getElementById("cart-count");
    if (countSpan) {
        countSpan.innerText = cart.length;
    }
}

// Show popup message
function showPopup(productName) {
    let popup = document.createElement("div");
    popup.className = "popup";
    popup.innerText = `${productName} added to cart!`;

    document.body.appendChild(popup);

    setTimeout(() => {
        popup.remove();
    }, 2000);
}

// Search Products
function searchProducts() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let products = document.querySelectorAll("td");

    products.forEach(cell => {
        let nameElement = cell.querySelector("h3");
        if (!nameElement) return;

        let name = nameElement.innerText.toLowerCase();
        cell.style.display = name.includes(input) ? "" : "none";
    });
}

// Image Hover and Click Animation
const productImages = document.querySelectorAll("td img");

productImages.forEach(img => {
    // Click to show details
    img.addEventListener("click", () => {
        const cell = img.parentElement;
        const name = cell.querySelector("h3").innerText;
        const price = cell.querySelector("p strong").innerText;
        alert(`تفاصيل المنتج\n\nاسم المنتج: ${name}\n${price}`);
    });
});

// Welcome Message
window.onload = () => {
    console.log("Welcome to Omar Shopping - Men Section!");
};