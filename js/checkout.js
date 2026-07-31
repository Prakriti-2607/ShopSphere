const orderItems = document.getElementById("orderItems");
const subtotal = document.getElementById("subtotal");
const grandTotal = document.getElementById("grandTotal");

const cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

if (cart.length === 0) {

    orderItems.innerHTML = `
        <p>Your cart is empty.</p>
    `;

} else {

    cart.forEach(item => {

        total += item.price * item.quantity;

        orderItems.innerHTML += `

        <div class="order-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="order-info">

                <h4>${item.name}</h4>

                <p>Qty : ${item.quantity}</p>

            </div>

            <strong>

                ₹${(item.price * item.quantity).toLocaleString()}

            </strong>

        </div>

        `;

    });

}

subtotal.textContent = "₹" + total.toLocaleString();
grandTotal.textContent = "₹" + total.toLocaleString();
// ================= PLACE ORDER =================

const placeOrder = document.getElementById("placeOrder");

placeOrder.addEventListener("click", () => {

    const form = document.getElementById("checkoutForm");

    if (!form.checkValidity()) {

        form.reportValidity();

        return;

    }

    localStorage.removeItem("cart");

    updateCartCounter();

    window.location.href = "order-success.html";

});