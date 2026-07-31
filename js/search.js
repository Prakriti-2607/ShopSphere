// ================= LIVE SEARCH =================

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

if (searchInput && searchResults && typeof products !== "undefined") {

    searchInput.addEventListener("input", () => {

        const value = searchInput.value.trim().toLowerCase();

        searchResults.innerHTML = "";

        if (value === "") {

            searchResults.style.display = "none";
            return;

        }

        const matchedProducts = Object.values(products).filter(product =>
            product.name.toLowerCase().includes(value)
        );

        if (matchedProducts.length === 0) {

            searchResults.innerHTML = `
                <div class="search-item">
                    <h4>No products found.</h4>
                </div>
            `;

            searchResults.style.display = "block";
            return;

        }

        matchedProducts.forEach(product => {

            searchResults.innerHTML += `
                <a class="search-item" href="product.html?id=${product.id}">

                    <img src="${product.image}" alt="${product.name}">

                    <div>

                        <h4>${product.name}</h4>

                        <p>₹${product.price.toLocaleString("en-IN")}</p>

                    </div>

                </a>
            `;

        });

        searchResults.style.display = "block";

    });

    document.addEventListener("click", (e) => {

        if (
            !searchResults.contains(e.target) &&
            e.target !== searchInput
        ) {

            searchResults.style.display = "none";

        }

    });

}