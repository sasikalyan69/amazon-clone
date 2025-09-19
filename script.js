// Amazon Clone Professional JS
const products = [
    {
        id: 1,
        title: "Apple iPhone 14 Pro Max (256GB)",
        price: 1299.99,
        image: "https://m.media-amazon.com/images/I/61XO4bORHUL._AC_UL320_.jpg"
    },
    {
        id: 2,
        title: "Samsung Galaxy S23 Ultra (512GB)",
        price: 1199.99,
        image: "https://m.media-amazon.com/images/I/71qZc5b1HPL._AC_UL320_.jpg"
    },
    {
        id: 3,
        title: "Sony WH-1000XM5 Wireless Headphones",
        price: 399.99,
        image: "https://m.media-amazon.com/images/I/71o8Q5XJS5L._AC_UL320_.jpg"
    },
    {
        id: 4,
        title: "Apple MacBook Air M2 (2023)",
        price: 1499.99,
        image: "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_UL320_.jpg"
    },
    {
        id: 5,
        title: "Amazon Echo Dot (5th Gen)",
        price: 49.99,
        image: "https://m.media-amazon.com/images/I/61u48FEsQwL._AC_UL320_.jpg"
    }
];

const cart = [];

function renderProducts() {
    const productsContainer = document.getElementById('products');
    productsContainer.innerHTML = '';
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <div class="product__title">${product.title}</div>
            <div class="product__price">$${product.price.toFixed(2)}</div>
            <button class="product__add" data-id="${product.id}">Add to Cart</button>
        `;
        productsContainer.appendChild(productDiv);
    });
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartCount();

    document.getElementById('products').addEventListener('click', function(e) {
        if (e.target.classList.contains('product__add')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            const product = products.find(p => p.id === id);
            if (product) {
                cart.push(product);
                updateCartCount();
                e.target.textContent = 'Added!';
                setTimeout(() => {
                    e.target.textContent = 'Add to Cart';
                }, 1000);
            }
        }
    });

    // Search functionality
    document.querySelector('.header__search button').addEventListener('click', function() {
        const query = document.querySelector('.header__search input').value.toLowerCase();
        const filtered = products.filter(p => p.title.toLowerCase().includes(query));
        const productsContainer = document.getElementById('products');
        productsContainer.innerHTML = '';
        filtered.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.className = 'product';
            productDiv.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <div class="product__title">${product.title}</div>
                <div class="product__price">$${product.price.toFixed(2)}</div>
                <button class="product__add" data-id="${product.id}">Add to Cart</button>
            `;
            productsContainer.appendChild(productDiv);
        });
        if (filtered.length === 0) {
            productsContainer.innerHTML = '<p>No products found.</p>';
        }
    });
});
