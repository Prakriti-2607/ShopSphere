function updateWishlistCounter() {

    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const count = document.getElementById("wishlistCount");

    if (count) {
        count.textContent = wishlist.length;
    }

}

// Update counter whenever page loads
updateWishlistCounter();