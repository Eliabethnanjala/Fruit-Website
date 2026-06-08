// Product Data
const products = [
    {
        id: 1,
        name: "Fresh Apples",
        category: "stone",
        price: 45,
        image: "pexels-pixabay-36736.jpg",
        inStock: true,
        description: "Crisp and sweet red apples"
    },
    {
        id: 2,
        name: "Ripe Bananas",
        category: "tropical",
        price: 25,
        image: "pexels-pixabay-51958 (2).jpg",
        inStock: true,
        description: "Sweet and nutritious bananas"
    },
    {
        id: 3,
        name: "Juicy Oranges",
        category: "citrus",
        price: 35,
        image: "pexels-pixabay-59999.jpg",
        inStock: true,
        description: "Fresh citrus oranges packed with vitamin C"
    },
    {
        id: 4,
        name: "Sweet Mangoes",
        category: "tropical",
        price: 60,
        image: "pexels-enginakyurt-14840388.jpg",
        inStock: true,
        description: "Tropical mangoes bursting with flavor"
    },
    {
        id: 5,
        name: "Fresh Strawberries",
        category: "berries",
        price: 80,
        image: "pexels-readymade-3987387.jpg",
        inStock: true,
        description: "Sweet and juicy strawberries"
    },
    {
        id: 6,
        name: "Ripe Pineapple",
        category: "tropical",
        price: 120,
        image: "pexels-dom-j-7304-365810.jpg",
        inStock: false,
        description: "Sweet tropical pineapple"
    },
    {
        id: 7,
        name: "Fresh Grapes",
        category: "berries",
        price: 90,
        image: "pexels-thebstudio-947879.jpg",
        inStock: true,
        description: "Sweet purple grapes"
    },
    {
        id: 8,
        name: "Ripe Avocados",
        category: "tropical",
        price: 55,
        image: "pexels-rcwired-918643.jpg",
        inStock: true,
        description: "Creamy and nutritious avocados"
    }
];

// Cart functionality
let cart = [];
let cartCount = 0;

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    updateCartCount();
    setupNavigation();
    setupScrollToTop();
});

// Display products
function displayProducts(productsToShow) {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';

        productCard.innerHTML = `
            <div class="stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                ${product.inStock ? 'In Stock' : 'Out of Stock'}
            </div>
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='pexels-pixabay-36736.jpg'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
                <p class="product-price">KSh ${product.price}</p>
                <p class="product-description">${product.description}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})" ${!product.inStock ? 'disabled' : ''}>
                    ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
            </div>
        `;

        productsGrid.appendChild(productCard);
    });
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.inStock) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    cartCount++;
    updateCartCount();
    showAddToCartNotification(product.name);
}

// Update cart count display
function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    cartCountElement.textContent = cartCount;
}

// Show notification when item is added to cart
function showAddToCartNotification(productName) {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 3000;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = `${productName} added to cart!`;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Filter products
function filterProducts() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const categoryFilter = document.getElementById('category-filter').value;
    const priceFilter = document.getElementById('price-filter').value;

    let filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;

        let matchesPrice = true;
        if (priceFilter === 'low') {
            matchesPrice = product.price < 50;
        } else if (priceFilter === 'medium') {
            matchesPrice = product.price >= 50 && product.price <= 100;
        } else if (priceFilter === 'high') {
            matchesPrice = product.price > 100;
        }

        return matchesSearch && matchesCategory && matchesPrice;
    });

    displayProducts(filteredProducts);
}

// Cart modal functions
function openCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = 'block';
    displayCartItems();
}

function closeCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = 'none';
}

// Display items in cart
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">Your cart is empty</p>';
        cartTotalElement.textContent = '0';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';

        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">KSh ${item.price} each</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <div style="font-weight: bold; color: #4CAF50;">Subtotal: KSh ${itemTotal}</div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
        `;

        cartItemsContainer.appendChild(cartItem);
    });

    cartTotalElement.textContent = total;
}

// Update quantity in cart
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    // Update cart count
    cartCount += change;
    updateCartCount();
    displayCartItems();
}

// Remove item from cart
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex === -1) return;

    const item = cart[itemIndex];
    cartCount -= item.quantity;
    cart.splice(itemIndex, 1);

    updateCartCount();
    displayCartItems();
}

// Clear entire cart
function clearCart() {
    cart = [];
    cartCount = 0;
    updateCartCount();
    displayCartItems();
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    alert(`Thank you for your order!\n\nItems: ${itemCount}\nTotal: KSh ${total}\n\nWe'll contact you shortly for payment and delivery details.`);

    // Clear cart after checkout
    clearCart();
    closeCart();
}

// Navigation functions
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));

            // Add active class to clicked link
            this.classList.add('active');

            // Scroll to section
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const sectionTop = section.offsetTop - headerHeight - 20;

        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

// Contact form submission
function submitContactForm(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Simple validation
    if (!name || !email || !subject || !message) {
        alert('Please fill in all fields.');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Simulate form submission
    alert(`Thank you, ${name}! Your message has been sent successfully. We'll get back to you soon.`);

    // Clear form
    document.getElementById('contact-form').reset();
}

// Setup scroll to top functionality
function setupScrollToTop() {
    window.addEventListener('scroll', function() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('.section');

        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        // Update active navigation link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('cart-modal');
    if (event.target === modal) {
        closeCart();
    }
});

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);