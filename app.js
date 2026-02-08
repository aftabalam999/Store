const API_URL = 'https://fakestoreapi.com/products';
const productContainer = document.getElementById('product-container');
const loader = document.getElementById('loader');
const endMessage = document.getElementById('end-message');

let allProducts = [];
let displayedCount = 0;
const BATCH_SIZE = 8;
let isLoading = false;

// Initialize app
async function init() {
    await fetchProducts();
    loadMoreProducts();
    setupScrollListener();
}

// Fetch all products from API
async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        allProducts = await response.json();
        console.log(`Fetched ${allProducts.length} products.`);
    } catch (error) {
        console.error('Error fetching products:', error);
        loader.innerHTML = '<p style="color: red;">Failed to load products. Please refresh.</p>';
    }
}

// Function to render a batch of products
function loadMoreProducts() {
    if (isLoading) return;
    if (displayedCount >= allProducts.length) {
        handleEndOfList();
        return;
    }

    isLoading = true;
    loader.classList.remove('hidden'); // Show loader if it was hidden

    // Simulate network delay for realistic "infinite scroll" feel
    setTimeout(() => {
        const nextBatch = allProducts.slice(displayedCount, displayedCount + BATCH_SIZE);

        nextBatch.forEach(product => {
            const card = createProductCard(product);
            productContainer.appendChild(card);
        });

        displayedCount += nextBatch.length;
        isLoading = false;

        // Check if we reached the end immediately after loading
        if (displayedCount >= allProducts.length) {
            handleEndOfList();
        }
    }, 800); // 800ms simulated delay
}

// Create HTML for a product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.classList.add('product-card');

    // Formatting price
    const price = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(product.price);

    card.innerHTML = `
        <div class="card-image-container">
            <img src="${product.image}" alt="${product.title}" loading="lazy">
        </div>
        <div class="card-category">${product.category}</div>
        <h2 class="card-title" title="${product.title}">${product.title}</h2>
        <div class="card-price">${price}</div>
    `;

    return card;
}

// Handle end of list state
function handleEndOfList() {
    loader.classList.add('hidden');
    endMessage.classList.remove('hidden');
    window.removeEventListener('scroll', handleScroll); // cleanup
}

// Scroll Event Handler
function handleScroll() {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;

    // Check if scrolled 80% down the page
    // (scrollTop + clientHeight) is the current bottom position
    // scrollHeight is the total height
    if ((scrollTop + clientHeight) >= (scrollHeight * 0.8)) {
        loadMoreProducts();
    }
}

function setupScrollListener() {
    window.addEventListener('scroll', handleScroll);
}

// Run init
init();
