// ===================================
// Product Data
// ===================================

const products = [
    {
        id: 1,
        name: "Ethiopian Yirgacheffe",
        category: "brewed",
        price: 18.99,
        icon: "☕",
        description: "A bright and floral coffee with notes of bergamot, lemon, and jasmine. This single-origin coffee from Ethiopia's Yirgacheffe region is light-bodied with a clean finish.",
        features: [
            "Origin: Tarrazu Valley, Costa Rica",
            "Roast Level: Medium",
            "Flavor Notes: Honey, Citrus, Tropical Fruits",
            "Best Brewing Method: Pour Over, Aeropress"
        ]
    },
    {
        id: 5,
        name: "Double Shot Espresso",
        category: "espresso",
        price: 22.99,
        icon: "🎯",
        description: "An intense and bold espresso blend with a thick crema. Perfect balance of sweetness and bitterness with notes of dark chocolate and caramel.",
        features: [
            "Blend: Brazilian, Colombian, Indonesian",
            "Roast Level: Dark",
            "Flavor Notes: Dark Chocolate, Caramel, Bold",
            "Best For: Espresso Machine, Moka Pot"
        ]
    },
    {
        id: 6,
        name: "Italian Roast Espresso",
        category: "espresso",
        price: 21.49,
        icon: "🎯",
        description: "A traditional Italian dark roast with smoky, intense flavors. Creates a robust shot with full body and lingering finish.",
        features: [
            "Origin: Multi-Region Blend",
            "Roast Level: Very Dark",
            "Flavor Notes: Smoky, Intense, Robust",
            "Best For: Espresso Machine, Cappuccino"
        ]
    },
    {
        id: 7,
        name: "Single Origin Guatemala",
        category: "espresso",
        price: 23.99,
        icon: "🎯",
        description: "A unique single-origin espresso with complex flavors of cocoa, spice, and dried fruit. Medium-dark roast perfect for straight shots.",
        features: [
            "Origin: Antigua, Guatemala",
            "Roast Level: Medium-Dark",
            "Flavor Notes: Cocoa, Spice, Dried Fruit",
            "Best For: Espresso Machine, Straight Shots"
        ]
    },
    {
        id: 8,
        name: "Ristretto Blend",
        category: "espresso",
        price: 24.99,
        icon: "🎯",
        description: "Specially crafted for ristretto shots. Delivers concentrated sweetness with notes of honey, berries, and dark chocolate.",
        features: [
            "Blend: Ethiopian, Brazilian, Colombian",
            "Roast Level: Medium-Dark",
            "Flavor Notes: Honey, Berries, Chocolate",
            "Best For: Ristretto, Espresso Shots"
        ]
    },
    {
        id: 9,
        name: "French Press",
        category: "accessories",
        price: 34.99,
        icon: "🛍️",
        description: "Premium stainless steel French press with double-filter system. Brews rich, full-bodied coffee with ease. 34oz capacity.",
        features: [
            "Material: Stainless Steel",
            "Capacity: 34oz (1 Liter)",
            "Features: Double-Filter, Heat Resistant",
            "Care: Dishwasher Safe"
        ]
    },
    {
        id: 10,
        name: "Pour Over Dripper Set",
        category: "accessories",
        price: 29.99,
        icon: "🛍️",
        description: "Complete pour over coffee set including ceramic dripper, carafe, and 40 paper filters. Perfect for craft coffee brewing.",
        features: [
            "Material: Ceramic Dripper, Glass Carafe",
            "Includes: 40 Paper Filters",
            "Capacity: 20oz (600ml)",
            "Features: Spiral Ribs for Even Extraction"
        ]
    },
    {
        id: 11,
        name: "Burr Coffee Grinder",
        category: "accessories",
        price: 89.99,
        icon: "🛍️",
        description: "Professional-grade conical burr grinder with 18 grind settings. Ensures consistent particle size for optimal extraction.",
        features: [
            "Type: Conical Burr",
            "Settings: 18 Grind Levels",
            "Capacity: 8oz Bean Hopper",
            "Features: Low-Speed Motor, Minimal Heat"
        ]
    },
    {
        id: 12,
        name: "Milk Frother",
        category: "accessories",
        price: 24.99,
        icon: "🛍️",
        description: "Electric milk frother for creating café-quality foam. Perfect for lattes, cappuccinos, and hot chocolate.",
        features: [
            "Type: Electric Handheld",
            "Power: Battery Operated (2 AA)",
            "Speed: Dual Speed Settings",
            "Features: Stainless Steel Whisk, Easy Clean"
        ]
    }
];

// ===================================
// DOM Elements
// ===================================

let productsGrid;
let filterButtons;
let modal;
let modalOverlay;
let modalClose;

// ===================================
// Initialize on Page Load
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the products page
    productsGrid = document.getElementById('productsGrid');
    
    if (productsGrid) {
        initializeProductsPage();
    }
});

// ===================================
// Initialize Products Page
// ===================================

function initializeProductsPage() {
    // Get DOM elements
    filterButtons = document.querySelectorAll('.filter-btn');
    modal = document.getElementById('productModal');
    modalOverlay = document.getElementById('modalOverlay');
    modalClose = document.getElementById('modalClose');
    
    // Display all products initially
    displayProducts('all');
    
    // Add event listeners to filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get category and display products
            const category = this.getAttribute('data-category');
            displayProducts(category);
        });
    });
    
    // Add event listeners for modal
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }
    
    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// ===================================
// Display Products Function
// ===================================

function displayProducts(category) {
    // Clear the grid
    productsGrid.innerHTML = '';
    
    // Filter products based on category
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    // Check if there are products to display
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">No products found in this category.</p>';
        return;
    }
    
    // Create and append product cards
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// ===================================
// Create Product Card
// ===================================

function createProductCard(product) {
    // Create card element
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-product-id', product.id);
    
    // Add click event to open modal
    card.addEventListener('click', function() {
        openModal(product);
    });
    
    // Build card HTML
    card.innerHTML = `
        <div class="product-image-placeholder">${product.icon}</div>
        <div class="product-info">
            <p class="product-category">${getCategoryName(product.category)}</p>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">${product.price.toFixed(2)}</p>
        </div>
    `;
    
    return card;
}

// ===================================
// Get Category Display Name
// ===================================

function getCategoryName(category) {
    const categoryNames = {
        'brewed': 'Brewed Coffee',
        'espresso': 'Espresso',
        'accessories': 'Accessories'
    };
    return categoryNames[category] || category;
}

// ===================================
// Open Modal
// ===================================

function openModal(product) {
    // Populate modal with product data
    document.getElementById('modalImage').innerHTML = product.icon;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalCategory').textContent = getCategoryName(product.category);
    document.getElementById('modalPrice').textContent = `${product.price.toFixed(2)}`;
    document.getElementById('modalDescription').textContent = product.description;
    
    // Populate features
    const featuresContainer = document.getElementById('modalFeatures');
    featuresContainer.innerHTML = '<h3>Features:</h3><ul></ul>';
    const featuresList = featuresContainer.querySelector('ul');
    
    product.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

// ===================================
// Close Modal
// ===================================

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

// ===================================
// Smooth Scroll for Navigation
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});: [
            "Origin: Yirgacheffe, Ethiopia",
            "Roast Level: Light",
            "Flavor Notes: Floral, Citrus, Bergamot",
            "Best Brewing Method: Pour Over, Drip"
        ]
    },
    {
        id: 2,
        name: "Colombian Supremo",
        category: "brewed",
        price: 16.99,
        icon: "☕",
        description: "A well-balanced medium roast with nutty undertones and caramel sweetness. Perfect for everyday brewing with a smooth, rich body.",
        features: [
            "Origin: Huila, Colombia",
            "Roast Level: Medium",
            "Flavor Notes: Caramel, Nuts, Chocolate",
            "Best Brewing Method: French Press, Drip"
        ]
    },
    {
        id: 3,
        name: "Brazilian Santos",
        category: "brewed",
        price: 15.49,
        icon: "☕",
        description: "A classic Brazilian coffee with low acidity and a heavy body. Features chocolate and nutty flavors with a creamy texture.",
        features: [
            "Origin: Minas Gerais, Brazil",
            "Roast Level: Medium-Dark",
            "Flavor Notes: Chocolate, Nuts, Cream",
            "Best Brewing Method: Cold Brew, French Press"
        ]
    },
    {
        id: 4,
        name: "Costa Rican Tarrazu",
        category: "brewed",
        price: 19.99,
        icon: "☕",
        description: "A sophisticated coffee with bright acidity and full body. Delivers complex flavors of honey, citrus, and tropical fruits.",
        features