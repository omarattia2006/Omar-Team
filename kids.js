
function toggleTheme() {
    document.body.classList.toggle("dark");
}

let totalPrice = 0;
let totalCount = 0;

function addToCart(price) {
    price = Number(price);
    
    totalPrice += price;
    totalCount += 1;

    document.getElementById("totalPrice").textContent = totalPrice;
    document.getElementById("totalCount").textContent = totalCount;

    alert("Item added to cart successfully!");
}

function searchProducts() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let products = document.querySelectorAll("td");

    products.forEach(cell => {
        let nameElement = cell.querySelector("p"); 
        
        if (!nameElement) return;

        let name = nameElement.innerText.toLowerCase();
        
        if (name.includes(input)) {
            cell.style.display = "";
            cell.style.border = "5px solid transparent"; 
        } else {
            cell.style.display = "none";
            cell.style.border = "none";
        }
    });
}

const productImages = document.querySelectorAll("td img");

productImages.forEach(img => {
    img.addEventListener("mouseover", () => {
        img.style.transform = "scale(1.08)";
        img.style.transition = "0.3s";
    });
    img.addEventListener("mouseout", () => {
        img.style.transform = "scale(1)";
    });

    img.addEventListener("click", () => {
        const cell = img.parentElement;
        const name = cell.querySelector("p").innerText;
        const price = cell.querySelector("p[data-price]").innerText;
        
        alert(`Product Details:\n\nName: ${name}\nPrice: ${price}`);
    });
});

window.onload = () => {
    console.log("Welcome to Kids Collection Page!");
};