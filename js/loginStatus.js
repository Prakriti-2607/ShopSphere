console.log("Line 1");
const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
// ================= LOGIN STATUS =================

const loginLink = document.querySelector(".login-link");

const profileDropdown = document.querySelector(".profile-dropdown");

const logoutBtn = document.getElementById("logoutBtn");
console.log("2");
const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (loginLink && loggedInUser){

    loginLink.innerHTML = `
        <i class="fa-regular fa-user"></i>
        ${loggedInUser.name}
    `;

    loginLink.href = "#";

}

if(profileDropdown && !loggedInUser){

    profileDropdown.style.display="none";

}

if(logoutBtn){

    logoutBtn.addEventListener("click",(e)=>{

        e.preventDefault();

        localStorage.removeItem("loggedInUser");

        alert("Logged out successfully.");

        window.location.href="index.html";

    });

}
// ================= PROFILE MENU =================
console.log("3");
const profileMenu = document.querySelector(".profile-menu");

if (profileMenu && loggedInUser) {

    loginLink.addEventListener("click", (e) => {

        e.preventDefault();

        profileDropdown.classList.toggle("show");

    });

    document.addEventListener("click", (e) => {

        if (!profileMenu.contains(e.target)) {

            profileDropdown.classList.remove("show");

        }

    });

}
