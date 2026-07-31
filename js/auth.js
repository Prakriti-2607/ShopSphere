// ================= SIGN UP =================

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const name = document.getElementById("signupName").value.trim();

        const email = document.getElementById("signupEmail").value.trim().toLowerCase();

        const password = document.getElementById("signupPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const alreadyExists = users.find(user => user.email === email);

        if (alreadyExists) {

            alert("An account with this email already exists.");

            return;

        }

        users.push({

            name,
            email,
            password

        });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Account created successfully!");

        window.location.href = "login.html";

    });

}
// ================= LOGIN =================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();

        const password = document.getElementById("loginPassword").value;

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(user =>
            user.email === email &&
            user.password === password
        );

        if (!user) {

            alert("Invalid email or password.");

            return;

        }

        localStorage.setItem("loggedInUser", JSON.stringify(user));

        alert(`Welcome back, ${user.name}!`);

        window.location.href = "index.html";

    });

}