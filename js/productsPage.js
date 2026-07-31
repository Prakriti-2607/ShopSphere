// ================= CATEGORY FILTER =================

const params = new URLSearchParams(window.location.search);

const selectedCategory = params.get("category");
const pageTitle = document.getElementById("pageTitle");

if (pageTitle && selectedCategory) {

    pageTitle.textContent =
        selectedCategory.charAt(0).toUpperCase() +
        selectedCategory.slice(1);

}
// ================= DISPLAY ALL PRODUCTS =================

const productsContainer = document.getElementById("productsContainer");

if (productsContainer) {

    Object.values(products).forEach(product => {
        if (selectedCategory && product.category !== selectedCategory) {

           return;

        }

        productsContainer.innerHTML += `

        <div class="product-card">

            ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}

            <div class="wishlist" data-product="${product.id}">
                <i class="fa-regular fa-heart"></i>
            </div>

            <a href="product.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}">
            </a>

            <h3>${product.name}</h3>

            <div class="rating">

             <i class="fa-solid fa-star"></i>
             <i class="fa-solid fa-star"></i>
             <i class="fa-solid fa-star"></i>
             <i class="fa-solid fa-star"></i>
             <i class="fa-solid fa-star"></i>

             <span>(${product.rating})</span>

             </div>

            <div class="price">
                ₹${product.price.toLocaleString()}
            </div>

            <button
                class="cart-btn"
                data-product="${product.id}">
                Add to Cart
            </button>

        </div>

        `;

    });

}
// ================= ADD TO CART =================

document.querySelectorAll(".cart-btn").forEach(button => {

    button.addEventListener("click", () => {

        const id = button.dataset.product;

        addProductToCart(products[id]);

    });

});

// ================= WISHLIST =================

document.querySelectorAll(".wishlist").forEach(button => {

    const id = button.dataset.product;

    const icon = button.querySelector("i");

    if (isInWishlist(id)) {

        icon.classList.remove("fa-regular");
        icon.classList.add("fa-solid");

    }

    button.addEventListener("click", () => {

        const added = toggleWishlist(products[id]);
        console.log("Added:", added);

        if (added) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

        } else {

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

        }

    });

});