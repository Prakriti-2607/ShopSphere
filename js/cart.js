const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartSubtotal = document.getElementById("cartSubtotal");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display Cart
function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

       cartItems.innerHTML = `
        <div class="empty-cart">

         <i class="fa-solid fa-cart-shopping"></i>

         <h2>Your Cart is Empty</h2>

         <p>Looks like you haven't added anything yet.</p>
         
        </div>
    `;

       cartSubtotal.textContent = "₹0";
       cartTotal.textContent = "₹0";

       return;
    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="cart-card">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-details">

                <h2>${item.name}</h2>

                <div class="cart-info">

                  <p>
                    <strong>Price:</strong>
                    ₹${item.price.toLocaleString()}
                  </p>

                  <p>
                    <strong>Subtotal:</strong>
                    ₹${(item.price * item.quantity).toLocaleString()}
                  </p>

                </div>

                <div class="quantity-box">
                <button onclick="decreaseQuantity(${index})">
                -
                </button>

                <span>
                ${item.quantity}
                </span>

                <button onclick="increaseQuantity(${index})">
                +
                </button>
                </div>

                <button class="remove-btn" onclick="removeItem(${index})">

                  <i class="fa-solid fa-trash"></i>

                  Remove

                </button>
            </div>

        </div>

        `;

    });

    cartSubtotal.textContent = "₹" + total.toLocaleString();
    cartTotal.textContent = "₹" + total.toLocaleString();

}

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    updateCartCounter();

    displayCart();

}

function increaseQuantity(index){

    cart[index].quantity++;

    localStorage.setItem("cart",JSON.stringify(cart));
    updateCartCounter();

    displayCart();

}

function decreaseQuantity(index){

    if(cart[index].quantity>1){

        cart[index].quantity--;

    }

    localStorage.setItem("cart",JSON.stringify(cart));
    updateCartCounter();

    displayCart();

}

displayCart();
// ================= CONTINUE SHOPPING =================

const continueShopping = document.getElementById("continueShopping");

if (continueShopping) {

    continueShopping.addEventListener("click", () => {

        window.location.href = "index.html";

    });

}
// ================= EMPTY CART =================

const emptyCart = document.getElementById("emptyCart");

if (emptyCart) {

    emptyCart.addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Your cart is already empty.");
            return;

        }

        if (confirm("Are you sure you want to empty your cart?")) {

            cart = [];

            localStorage.setItem("cart", JSON.stringify(cart));

            updateCartCounter();

            displayCart();

        }

    });

}
// ================= CHECKOUT =================

const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", () => {

        if (!isLoggedIn()) {

            alert("Please login to proceed to checkout.");

            window.location.href = "login.html";

            return;

        }

        if (cart.length === 0) {

            alert("Your cart is empty.");

            return;

        }

        window.location.href = "checkout.html";

    });

}