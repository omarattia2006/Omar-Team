// Dark/Light Mode
function toggleTheme() {
    document.body.classList.toggle("dark");
}

// Add to Cart
let totalPrice = 0;
let totalCount = 0;

function addToCart(price) {
    totalPrice += price;
    totalCount += 1;

    document.getElementById("totalPrice").textContent = totalPrice;
    document.getElementById("totalCount").textContent = totalCount;

    alert("Done");
}

// Search Products
function searchProducts() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let products = document.querySelectorAll("td");

    products.forEach(cell => {
        let nameElement = cell.querySelector("p");
        if (!nameElement) return;

        let name = nameElement.innerText.toLowerCase();
        cell.style.display = name.includes(input) ? "" : "none";
    });
}

// Image Hover Animation
const productImages = document.querySelectorAll("td img");

productImages.forEach(img => {
    img.addEventListener("mouseover", () => {
        img.style.transform = "scale(1.08)";
        img.style.transition = "0.3s";
    });
    img.addEventListener("mouseout", () => {
        img.style.transform = "scale(1)";
    });

    // Popup on click
    img.addEventListener("click", () => {
        const cell = img.parentElement;
        const name = cell.querySelector("p").innerText;
        const price = cell.querySelector("p[data-price]").innerText;
        alert(` تفاصيل المنتج \n\nname: ${name}\nprice: ${price}`);
    });
});

// Welcome Message
window.onload = () => {
    console.log("Welcome Omar! ");
};