// ================= SHOPSPHERE WISHLIST MANAGER =================

function getWishlist() {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
}

function saveWishlist(wishlist) {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistCounter();
}

function isInWishlist(productId) {
    const wishlist = getWishlist();
    return wishlist.some(item => item.id === productId);
}

function addToWishlist(productData) {

    if (!isLoggedIn()) {

     alert("Please login to add products to your wishlist.");

     window.location.href = "login.html";

     return;

    }
    let wishlist = getWishlist();

    if (!isInWishlist(productData.id)) {
        wishlist.push(productData);
        saveWishlist(wishlist);
    }
}

function removeFromWishlist(productId) {
    let wishlist = getWishlist();

    wishlist = wishlist.filter(item => item.id !== productId);

    saveWishlist(wishlist);
}

function toggleWishlist(productData) {

    if (isInWishlist(productData.id)) {

        removeFromWishlist(productData.id);

        return false;

    } else {

        addToWishlist(productData);

        return true;

    }

}