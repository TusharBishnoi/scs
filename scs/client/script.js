const dummyData = [
    {
        id: 1,
        name: "Autonomous ErgoChair Pro",
        price: "$499.00",
        review: "4.8",
        reviewCount: "1,200",
        summary: "Advanced ergonomic chair with dynamic lumbar support, breathable mesh, and full adjustability for all-day comfort.",
        usecase: "Perfect for long hours at a home office, reducing back strain and improving posture.",
        imageUrl: "https://placehold.co/600x400/374151/D1D5DB?text=ErgoChair",
        links: [
            { store: "Autonomous", url: "#" },
            { store: "Amazon", url: "#" }
        ]
    },
    {
        id: 2,
        name: "Sony WH-1000XM5 Headphones",
        price: "$398.00",
        review: "4.7",
        reviewCount: "5,830",
        summary: "Industry-leading noise-canceling headphones with 30-hour battery life and crystal-clear call quality.",
        usecase: "Ideal for noisy commutes, open offices, or immersive music listening without distractions.",
        imageUrl: "https://placehold.co/600x400/3B82F6/FFFFFF?text=Sony+Headphones",
        links: [
            { store: "Best Buy", url: "#" },
            { store: "Amazon", url: "#" },
            { store: "Sony", url: "#" }
        ]
    },
    {
        id: 3,
        name: "Logitech MX Master 3S Mouse",
        price: "$99.99",
        review: "4.9",
        reviewCount: "8,450",
        summary: "An iconic mouse, remastered for performance. Features quiet clicks, 8K DPI tracking, and MagSpeed scrolling.",
        usecase: "A must-have for developers, designers, and productivity enthusiasts who value precision and comfort.",
        imageUrl: "https://placehold.co/600x400/E5E7EB/1F2937?text=MX+Master+3S",
        links: [
            { store: "Logitech", url: "#" },
            { store: "Amazon", url: "#" }
        ]
    },
    {
        id: 4,
        name: "Nespresso VertuoPlus Machine",
        price: "$159.00",
        review: "4.6",
        reviewCount: "3,120",
        summary: "Brews five different cup sizes of coffee and espresso with a single touch. Centrifusion technology ensures a perfect crema.",
        usecase: "For the coffee lover who wants barista-quality drinks at home without the complexity or mess.",
        imageUrl: "https://placehold.co/600x400/EF4444/FFFFFF?text=Nespresso",
        links: [
            { store: "Target", url: "#" },
            { store: "Nespresso", url: "#" }
        ]
    },
    {
        id: 5,
        name: "Apple iPad Air (5th Gen)",
        price: "$549.00",
        review: "4.8",
        reviewCount: "2,900",
        summary: "Powered by the M1 chip, this iPad Air features a 10.9-inch Liquid Retina display and support for Apple Pencil 2.",
        usecase: "Excellent for students, artists, and anyone needing a powerful, portable tablet for notes, drawing, and media.",
        imageUrl: "https://placehold.co/600x400/A78BFA/FFFFFF?text=iPad+Air",
        links: [
            { store: "Apple", url: "#" },
            { store: "Best Buy", url: "#" }
        ]
    },
    {
        id: 6,
        name: "Anker 737 Power Bank",
        price: "$129.99",
        review: "4.7",
        reviewCount: "1,880",
        summary: "A massive 24,000mAh capacity with 140W fast charging. Features a smart digital display to show output and remaining power.",
        usecase: "The ultimate companion for remote workers and travelers who need to power laptops, phones, and more on the go.",
        imageUrl: "https://placehold.co/600x400/34D399/1F2937?text=Anker+737",
        links: [
            { store: "Anker", url: "#" },
            { store: "Amazon", url: "#" }
        ]
    }
];

// --- DOM Elements ---
const searchButton = document.getElementById('search-button');
const searchQuery = document.getElementById('search-query');
const resultsGrid = document.getElementById('results-grid');
const statusMessage = document.getElementById('status-message');

// --- Event Listener ---
searchButton.addEventListener('click', performSearch);
searchQuery.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        performSearch();

    }
});

// --- Functions ---

async function performSearch(){
    const query = searchQuery.value;

    if (!query.trim()) {
        statusMessage.innerHTML = '<p style="color: #F87171;">Please enter a search query.</p>';
        return;
    }


    const response = await fetch('http://localhost:3000/api/generate', {

        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: query})
    });

    const data = await response.json();
    console.log(data) ;


    // 1. Clear old results
    resultsGrid.innerHTML = '';

    // 2. Show loading spinner
    statusMessage.innerHTML = `
                <div class="spinner"></div>
                <p>Finding the best products for "${query}"...</p>
            `;
    statusMessage.style.display = 'block'; // Use display instead of hidden class

    // 3. Simulate API call (2 seconds)
    setTimeout(() => {
        // In a real app, you would fetch data based on the query
        // For this demo, we just return the dummy data
        renderResults(data);
    }, 2000);
}






/**
 * Renders the product data into the grid
 * @param {Array} products - An array of product objects
 */
function renderResults(products) {
    // 1. Hide the status message
    statusMessage.style.display = 'none';

    // 2. Clear grid (in case of re-search)
    resultsGrid.innerHTML = '';

    if (products.length === 0) {
        statusMessage.innerHTML = '<p>No products found for your query.</p>';
        statusMessage.style.display = 'block';
        return;
    }

    // 3. Loop through products and create cards
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';

        // Generate the HTML for the buy links
        // const linksHtml = product.links.map(link => `
        //             <a 
        //                 href="${link.url}" 
        //                 target="_blank" 
        //             >
        //                 Buy at ${link.store}
        //             </a>
        //         `).join('');

        productCard.innerHTML = `
                    <!-- 1. Product Image -->
                    <img 
                        src="${product.image_link}" 
                        alt="${product.title}" 
                        onerror="this.src='https://placehold.co/600x400/374151/9CA3AF?text=Image+Not+Found'"
                    >
                    
                    <div class="card-content">
                        <!-- 2. Product Name -->
                        <h3>${product.title}</h3>
                        
                        <!-- 3. Source -->
                        <span class="price-review">${product.source}</span>
                        
                        <!-- 4. Price and Review -->
                        <div class="price-review">
                            <span class="price">${product.price}</span>
                            <div class="review">
                                <!-- Star Icon SVG -->
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span class="rating">${product.rating}</span>
                                
                            </div>
                        </div>
                        
                        <!-- 5. Summary -->
                        <p class="summary">${product.summary}</p>
                        
                        <!-- 6. Suggestion for Usecase -->
                        <div class="usecase">
                            <h4>Best For:</h4>
                            <p>"${product.usecase}"</p>
                        </div>
                        
                       
                    </div>
                `;

        resultsGrid.appendChild(productCard);
    });
}