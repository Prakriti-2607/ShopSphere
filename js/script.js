// ================= SHOPSPHERE JAVASCRIPT =================

console.log("Welcome to ShopSphere");

// ================= HOMEPAGE ADD TO CART =================

document.querySelectorAll(".cart-btn").forEach(button => {

    button.addEventListener("click", () => {

        const id = button.dataset.product;

        addProductToCart(products[id]);

    });

});

// ================= HOMEPAGE WISHLIST =================

document.querySelectorAll(".wishlist").forEach(button => {

    const id = button.dataset.product;

    const icon = button.querySelector("i");

    // Keep heart filled after refresh
    if (isInWishlist(id)) {
        icon.classList.remove("fa-regular");
        icon.classList.add("fa-solid");
    }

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

// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

if(menuBtn && navLinks){

    menuBtn.addEventListener("click",()=>{

        navLinks.classList.toggle("show-menu");

        const icon = menuBtn.querySelector("i");

        if(navLinks.classList.contains("show-menu")){

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        }

        else{

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    });

}

// Close menu after clicking a navigation link

document.querySelectorAll("#navLinks a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("show-menu");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    });

});
console.log(menuBtn);
console.log(navLinks);
// ================= RANDOM FEATURED PRODUCTS =================

const featuredContainer = document.getElementById("featuredProducts");

if (featuredContainer) {

    const allProducts = Object.values(products);

    // Shuffle products
    const shuffled = [...allProducts].sort(() => Math.random() - 0.5);

    // Pick first 4
    const featured = shuffled.slice(0, 4);

    featuredContainer.innerHTML = "";

    featured.forEach(product => {

        featuredContainer.innerHTML += `

        <div class="product-card">

            ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}

            <span class="wishlist" data-product="${product.id}">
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

            <div class="rating">

             <i class="fa-solid fa-star"></i>
             <i class="fa-solid fa-star"></i>
             <i class="fa-solid fa-star"></i>
             <i class="fa-solid fa-star"></i>
             <i class="fa-solid fa-star"></i>

             <span>(${product.rating})</span>

            </div>

            <div class="price">
                ₹${product.price.toLocaleString("en-IN")}
            </div>

            <button
                class="cart-btn"
                data-product="${product.id}">
                Add to Cart
            </button>

        </div>

        `;

    });

    // Wishlist buttons
    featuredContainer.querySelectorAll(".wishlist").forEach(button => {

        const id = button.dataset.product;
        const icon = button.querySelector("i");

        button.addEventListener("click", () => {

            const added = toggleWishlist(products[id]);

            icon.classList.toggle("fa-solid", added);
            icon.classList.toggle("fa-regular", !added);

        });

    });

    // Cart buttons
    featuredContainer.querySelectorAll(".cart-btn").forEach(button => {

        button.addEventListener("click", () => {

            addProductToCart(products[button.dataset.product]);

        });

    });

}
// ================= BACK TO TOP =================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}