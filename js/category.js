// ================= CATEGORY PAGE =================

// Get category from URL
const params = new URLSearchParams(window.location.search);

const category = params.get("category");

// Page Elements
const title = document.getElementById("categoryTitle");

const container = document.getElementById("categoryProducts");

// Set Heading
title.textContent =
    category
        .replace("-", " ")
        .replace(/\b\w/g, c => c.toUpperCase());

// Get Products
const categoryProducts = Object.values(products).filter(product =>
    product.category === category
);

// If no products
if (categoryProducts.length === 0) {

    container.innerHTML = `
        <h3 style="text-align:center;width:100%;">
            No products available in this category.
        </h3>
    `;

}

// Display Products
categoryProducts.forEach(product => {

    container.innerHTML += `

        <div class="product-card">

            <span class="wishlist"
                data-product="${product.id}">
                <i class="fa-${isInWishlist(product.id) ? "solid" : "regular"} fa-heart"></i>
            </span>

            <a href="product.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}">
            </a>

            <h3>
                <a href="product.html?id=${product.id}">
                    ${product.name}
                </a>
            </h3>

            <div class="price">
                ₹${product.price.toLocaleString()}
            </div>

            <button class="cart-btn"
                data-product="${product.id}">
                Add to Cart
            </button>

        </div>

    `;

});

// Add Cart Events
document.querySelectorAll(".cart-btn").forEach(button => {

    button.addEventListener("click", () => {

        addProductToCart(products[button.dataset.product]);

    });

});

// Wishlist Events
document.querySelectorAll(".wishlist").forEach(button => {

    const id = button.dataset.product;

    const icon = button.querySelector("i");

    button.addEventListener("click", () => {

        const added = toggleWishlist(products[id]);

        if (added) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

        } else {

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

        }

    });

});