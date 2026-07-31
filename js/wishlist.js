// ================= DISPLAY WISHLIST =================

const wishlistContainer = document.getElementById("wishlistItems");

if (wishlistContainer) {

    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (wishlist.length === 0) {

      wishlistContainer.innerHTML = `
        <div class="empty-wishlist">

         <i class="fa-regular fa-heart"></i>

         <h2>Your Wishlist is Empty</h2>

         <p>Save your favorite products here for later.</p>

        </div>
    `;

      return;

    }else {

        wishlist.forEach(product => {

            wishlistContainer.innerHTML += `
                <div class="wishlist-item">

                    <a href="product.html?id=${product.id}">

                      <img src="${product.image}" alt="${product.name}">

                    </a>

                    <div class="wishlist-info">

                      <a href="product.html?id=${product.id}" class="wishlist-title">

                        <h3>${product.name}</h3>

                      </a>

                      <div class="wishlist-rating">

                         ${product.rating}

                        </div>

                        <p class="wishlist-price">

                          ₹${Number(product.price).toLocaleString()}

                        </p>

                    </div>

                    <div class="wishlist-buttons">

                      <button class="move-btn"
                         onclick="moveToCart('${product.id}')">

                         <i class="fa-solid fa-cart-shopping"></i>

                         Move to Cart

                        </button>

                        <button class="remove-btn"
                          onclick="removeItem('${product.id}')">

                          <i class="fa-solid fa-trash"></i>

                          Remove

                        </button>

                    </div>

                </div>
            `;

        });

    }

}

// ================= REMOVE =================

function removeItem(id) {

    removeFromWishlist(id);

    location.reload();

}

function moveToCart(id) {

    const wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

    const product =
        wishlist.find(item => item.id === id);

    if (!product) return;

    addProductToCart(product);

    removeFromWishlist(id);

    location.reload();

}