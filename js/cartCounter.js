// ================= CART COUNTER =================

function updateCartCounter() {

    const cartCount = document.getElementById("cartCount");

    if (!cartCount) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalItems = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
    });

    cartCount.textContent = totalItems;
}

// Run immediately
updateCartCounter();