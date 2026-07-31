// ================= SHOPSPHERE CART MANAGER =================

function addProductToCart(productData, quantity = 1) {

    if (!isLoggedIn()) {

     alert("Please login to add products to your cart.");

     window.location.href = "login.html";

     return;

    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find(item => item.id === productData.id);

    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push({
            id: productData.id,
            name: productData.name,
            price: productData.price,
            image: productData.image,
            quantity: quantity
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCounter();

    alert("Product added to cart!");

}