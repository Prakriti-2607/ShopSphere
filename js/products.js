const products = {
    iphone: {
        id: "iphone",
        name: "Apple iPhone 16",
        category: "electronics",
        image: "images/products/iphone-16.jpeg",
        price: 79999,
        rating: 4.9,
        badge: "New",
        description: "Experience next-generation performance, stunning cameras, all-day battery life, and an immersive display."
    },

    headphones: {
        id: "headphones",
        name: "Sony WH-1000XM5 Wireless Headphones",
        category: "electronics",
        image: "images/products/wireless-headphones.jpeg",
        price: 14999,
        rating: 4.8,
        badge: "New",
        description: "Industry-leading noise cancellation with premium sound quality."
    },

    watch: {
        id: "watch",
        name: "Samsung Galaxy Smart Watch",
        category: "electronics",
        image: "images/products/smart-watch.jpeg",
        price: 9999,
        rating: 4.7,
        description: "Fitness tracking, health monitoring, and smart notifications."
    },

    keyboard: {
        id: "keyboard",
        name: "Logitech G Pro Gaming Keyboard",
        category: "electronics",
        image: "images/products/gaming-keyboard.jpeg",
        price: 5499,
        rating: 4.9,
        description: "Mechanical gaming keyboard with RGB lighting and fast response."
    },

    nike: {
        id: "nike",
        name: "Nike Air Max Sneakers",
        category: "fashion",
        image: "images/products/nike-air-max.jpeg",
        price: 8999,
        rating: 4.8,
        badge: "New",
        description: "Comfortable and stylish sneakers designed for everyday wear and sports."
    },

    levis: {
        id: "levis",
        name: "Levi's 511 Slim Jeans",
        category: "fashion",
        image: "images/products/levis-jeans.jpeg",
        price: 3499,
        rating: 4.7,
        description: "Classic slim-fit denim jeans with premium comfort and durability."
    },

    hoodie: {
        id: "hoodie",
        name: "Adidas Essentials Hoodie",
        category: "fashion",
        image: "images/products/adidas-hoodie.jpeg",
        price: 4299,
        rating: 4.8,
        description: "Soft fleece hoodie perfect for casual wear and outdoor activities."
    },

    polo: {
        id: "polo",
        name: "Tommy Hilfiger Polo T-Shirt",
        category: "fashion",
        image: "images/products/tommy-polo.jpeg",
        price: 2999,
        rating: 4.7,
        description: "Premium cotton polo t-shirt with a timeless and elegant design."
    },

        lipstick: {
        id: "lipstick",
        name: "Maybelline Matte Lipstick",
        category: "beauty",
        image: "images/products/maybelline-lipstick.jpeg",
        price: 699,
        rating: 4.8,
        badge: "New",
        description: "Long-lasting matte lipstick with rich color payoff and a smooth finish."
    },

    cleanser: {
        id: "cleanser",
        name: "Cetaphil Gentle Cleanser",
        category: "beauty",
        image: "images/products/cetaphil-cleanser.jpeg",
        price: 549,
        rating: 4.7,
        description: "Gentle daily facial cleanser suitable for all skin types."
    },

    sunscreen: {
        id: "sunscreen",
        name: "Lakmé Sunscreen SPF 50",
        category: "beauty",
        image: "images/products/lakme-sunscreen.jpeg",
        price: 499,
        rating: 4.8,
        description: "Lightweight SPF 50 sunscreen that protects against harmful UV rays."
    },

    serum: {
        id: "serum",
        name: "The Body Shop Vitamin C Serum",
        category: "beauty",
        image: "images/products/bodyshop-serum.jpeg",
        price: 1499,
        rating: 4.9,
        badge: "New",
        description: "Vitamin C facial serum that brightens skin and enhances natural glow."
    },

        atomic: {
        id: "atomic",
        name: "Atomic Habits",
        category: "books",
        image: "images/products/atomic-habits.jpeg",
        price: 599,
        rating: 4.9,
        description: "A bestselling self-improvement book by James Clear that teaches practical strategies for building good habits and breaking bad ones."
    },

    psychology: {
        id: "psychology",
        name: "The Psychology of Money",
        category: "books",
        image: "images/products/psychology-money.jpeg",
        price: 499,
        rating: 4.8,
        description: "Morgan Housel explains how human behavior influences financial decisions and long-term wealth creation."
    },

    deepwork: {
        id: "deepwork",
        name: "Deep Work",
        category: "books",
        image: "images/products/deep-work.jpeg",
        price: 699,
        rating: 4.8,
        badge: "New",
        description: "Cal Newport's guide to developing intense focus and producing high-quality work in a distracted world."
    },

    richdad: {
        id: "richdad",
        name: "Rich Dad Poor Dad",
        category: "books",
        image: "images/products/rich-dad-poor-dad.jpeg",
        price: 549,
        rating: 4.9,
        description: "Robert Kiyosaki shares powerful lessons about money, investing, financial independence, and wealth building."
    },

        airfryer: {
        id: "airfryer",
        name: "Philips Air Fryer",
        category: "home-kitchen",
        image: "images/products/air-fryer.jpeg",
        price: 7999,
        rating: 4.8,
        description: "Healthy cooking with Rapid Air Technology for crispy and delicious meals using little to no oil."
    },

    cooker: {
        id: "cooker",
        name: "Prestige Pressure Cooker",
        category: "home-kitchen",
        image: "images/products/pressure-cooker.jpeg",
        price: 2499,
        rating: 4.7,
        description: "Durable stainless steel pressure cooker designed for fast, safe, and efficient cooking."
    },

    dinnerset: {
        id: "dinnerset",
        name: "Borosil Dinner Set",
        category: "home-kitchen",
        image: "images/products/dinner-set.jpeg",
        price: 3999,
        rating: 4.8,
        badge: "New",
        description: "Elegant and durable dinnerware set perfect for everyday dining and special occasions."
    },

    bottle: {
        id: "bottle",
        name: "Milton Water Bottle",
        category: "home-kitchen",
        image: "images/products/milton-bottle.jpeg",
        price: 899,
        rating: 4.7,
        description: "Leak-proof insulated water bottle that keeps beverages fresh and is ideal for daily use."
    },

        cricket: {
        id: "cricket",
        name: "CEAT Cricket Kit",
        category: "sports",
        image: "images/products/cricket-kit.jpeg",
        price: 4999,
        rating: 4.8,
        description: "Complete cricket kit including a premium bat, protective gear, gloves, and kit bag for practice and matches."
    },

    football: {
        id: "football",
        name: "Adidas Football",
        category: "sports",
        image: "images/products/football.jpeg",
        price: 1499,
        rating: 4.7,
        description: "Durable football with excellent grip and control, suitable for training and competitive matches."
    },

    basketball: {
        id: "basketball",
        name: "Spalding Basketball",
        category: "sports",
        image: "images/products/basketball.jpeg",
        price: 1899,
        rating: 4.8,
        badge: "New",
        description: "Official-size basketball with superior grip and bounce for indoor and outdoor play."
    },

    athletic: {
        id: "athletic",
        name: "Nike Athletic Shoes",
        category: "sports",
        image: "images/products/athletic-shoes.jpeg",
        price: 5999,
        rating: 4.9,
        description: "Lightweight athletic shoes designed for running, training, and all-day comfort with responsive cushioning."
    },

        teddy: {
        id: "teddy",
        name: "Soft Teddy Bear",
        category: "toys",
        image: "images/products/teddy-bear.jpeg",
        price: 999,
        rating: 4.8,
        description: "Ultra-soft plush teddy bear that's perfect for cuddling, gifting, and kids of all ages."
    },

    remotecar: {
        id: "remotecar",
        name: "Remote Control Car",
        category: "toys",
        image: "images/products/remote-car.jpeg",
        price: 1999,
        rating: 4.7,
        badge: "New",
        description: "High-speed remote control car with durable tires and responsive controls for exciting indoor and outdoor fun."
    },

    blocks: {
        id: "blocks",
        name: "Building Blocks Set",
        category: "toys",
        image: "images/products/building-blocks.jpeg",
        price: 1499,
        rating: 4.8,
        description: "Creative building blocks set that encourages imagination, learning, and problem-solving skills."
    },

    doll: {
        id: "doll",
        name: "Fashion Doll",
        category: "toys",
        image: "images/products/fashion-doll.jpeg",
        price: 1299,
        rating: 4.7,
        description: "Beautiful fashion doll with stylish clothing, perfect for imaginative storytelling and role-play."
    },

        rice: {
        id: "rice",
        name: "Daawat Basmati Rice",
        category: "groceries",
        image: "images/products/basmati-rice.jpeg",
        price: 799,
        rating: 4.8,
        description: "Premium long-grain basmati rice with rich aroma and authentic taste, perfect for biryani and everyday meals."
    },

    milk: {
        id: "milk",
        name: "Amul Taaza Milk",
        category: "groceries",
        image: "images/products/amul-milk.jpeg",
        price: 65,
        rating: 4.9,
        description: "Fresh and nutritious toned milk packed with essential vitamins and calcium for a healthy lifestyle."
    },

    coffee: {
        id: "coffee",
        name: "Nescafé Classic Coffee",
        category: "groceries",
        image: "images/products/nescafe-coffee.jpeg",
        price: 399,
        rating: 4.8,
        badge: "New",
        description: "Rich and aromatic instant coffee made from carefully selected coffee beans for a refreshing cup every time."
    },

    oreo: {
        id: "oreo",
        name: "Oreo Original Biscuits",
        category: "groceries",
        image: "images/products/oreo-biscuits.jpeg",
        price: 40,
        rating: 4.8,
        description: "Crunchy chocolate sandwich cookies with a delicious creamy filling, loved by kids and adults alike."
    }
 
};