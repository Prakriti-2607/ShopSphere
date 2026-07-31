// ================= LOAD PRODUCT =================

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const product = products[id];

// If an invalid product ID is entered
if (!product) {
  window.location.href = "index.html";
}

// Display product details
document.getElementById("mainImage").src = product.image;
document.getElementById("productName").textContent = product.name;
document.getElementById("productPrice").textContent =
    `₹${product.price.toLocaleString("en-IN")}`;
document.getElementById("productRating").innerHTML = product.rating;
document.getElementById("productDescription").textContent = product.description;

// ================= QUANTITY =================

const minus = document.getElementById("minus");
const plus = document.getElementById("plus");
const qty = document.getElementById("qty");

plus.onclick = () => {
  qty.value++;
};

minus.onclick = () => {
  if (qty.value > 1) {
    qty.value--;
  }
};

// ================= ADD TO CART =================

const addToCartBtn = document.getElementById("addToCart");

addToCartBtn.addEventListener("click", () => {
  addProductToCart(
    {
      id: id,
      name: product.name,
      price: product.price,
      image: product.image
    },
    Number(qty.value)
  );
});
// ================= RELATED PRODUCTS =================

const relatedContainer = document.getElementById("relatedProducts");

if (relatedContainer) {

    const relatedProducts = Object.values(products)
        .filter(item =>
            item.category === product.category &&
            item.id !== product.id
        )
        .slice(0, 3);

    relatedContainer.innerHTML = "";

    relatedProducts.forEach(item => {

        relatedContainer.innerHTML += `
            <div class="product-card">

                <span class="wishlist" data-product="${item.id}">
                    <i class="fa-regular fa-heart"></i>
                </span>

                <a href="product.html?id=${item.id}">
                    <img src="${item.image}" alt="${item.name}">
                </a>

                <h3>
                    <a href="product.html?id=${item.id}">
                        ${item.name}
                    </a>
                </h3>

                <div class="rating">
                    ${item.rating}
                </div>

                <div class="price">
                    ₹${item.price.toLocaleString()}
                </div>

                <button class="cart-btn" data-product="${item.id}">
                    Add to Cart
                </button>

            </div>
        `;

    });

}
// ================= RELATED PRODUCTS - ADD TO CART =================

document.querySelectorAll(".related-products .cart-btn").forEach(button => {

    button.addEventListener("click", () => {

        const id = button.dataset.product;

        addProductToCart(products[id]);

    });

});
// ================= RELATED PRODUCTS - WISHLIST =================

document.querySelectorAll(".related-products .wishlist").forEach(button => {

    const id = button.dataset.product;

    const icon = button.querySelector("i");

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