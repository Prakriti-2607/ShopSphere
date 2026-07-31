// ================= FLASH SALE =================

const flashSaleContainer = document.getElementById("flashSaleProducts");

if (flashSaleContainer) {

    const dealProducts = Object.values(products)
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);

    dealProducts.forEach(product => {

        const discount = [15, 20, 25, 30, 35, 40, 50][Math.floor(Math.random() * 7)];

        const originalPrice = Math.round(
        product.price / (1 - discount / 100)
        );

        flashSaleContainer.innerHTML += `

            <div class="product-card">

                <span class="badge">${discount}% OFF</span>

                <div class="wishlist" data-product="${product.id}">
                    <i class="fa-regular fa-heart"></i>
                </div>

                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}">
                </a>

                <h3>${product.name}</h3>

                <div class="rating">

                 <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>

                 <span>(4.8)</span>

                </div>

                <div class="price">

                    <span class="old-price">
                        ₹${originalPrice.toLocaleString()}
                    </span>

                    ₹${product.price.toLocaleString()}

                </div>

                <button
                    class="cart-btn"
                    data-product="${product.id}">
                    Add to Cart
                </button>

            </div>

        `;

    });

}
// ================= DEAL OF THE DAY =================

const dealProductsList = Object.values(products);

const dealProduct =
    dealProductsList[Math.floor(Math.random() * dealProductsList.length)];

const dealDiscount =
    [20, 25, 30, 35, 40, 50][Math.floor(Math.random() * 6)];

const dealOriginalPrice = Math.round(
    dealProduct.price / (1 - dealDiscount / 100)
);

document.getElementById("dealDayImage").src = dealProduct.image;

document.getElementById("dealDayName").textContent =
    dealProduct.name;

document.getElementById("dealDayPrice").textContent =
    `₹${dealProduct.price.toLocaleString()}`;

document.getElementById("dealDayOldPrice").textContent =
    `₹${dealOriginalPrice.toLocaleString()}`;

document.getElementById("dealDayBtn").onclick = () => {

    window.location.href = `product.html?id=${dealProduct.id}`;

};
// ================= PERSISTENT COUNTDOWN =================

const countdown = document.getElementById("countdown");

if (countdown) {

    let saleEndTime = localStorage.getItem("saleEndTime");

    // First visit → set sale end time (3 hours from now)
    if (!saleEndTime) {

        saleEndTime = Date.now() + (3 * 60 * 60 * 1000);

        localStorage.setItem("saleEndTime", saleEndTime);

    }

    function updateCountdown() {

        const remaining = saleEndTime - Date.now();

        if (remaining <= 0) {

          // Start a new 3-hour sale
          saleEndTime = Date.now() + (3 * 60 * 60 * 1000);

          localStorage.setItem("saleEndTime", saleEndTime);

          return;

        }
        const hours = Math.floor(remaining / (1000 * 60 * 60));

        const minutes = Math.floor(
            (remaining % (1000 * 60 * 60)) / (1000 * 60)
        );

        const seconds = Math.floor(
            (remaining % (1000 * 60)) / 1000
        );

        countdown.textContent =
            `${String(hours).padStart(2, "0")}:` +
            `${String(minutes).padStart(2, "0")}:` +
            `${String(seconds).padStart(2, "0")}`;

    }

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

}
// ================= NEWSLETTER =================

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const email = newsletterForm.querySelector("input").value.trim();

        alert(`Thank you for subscribing, ${email}!`);

        newsletterForm.reset();

    });

}