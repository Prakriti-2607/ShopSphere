// ================= AUTH HELPER =================

function isLoggedIn() {
    return localStorage.getItem("loggedInUser") !== null;
}