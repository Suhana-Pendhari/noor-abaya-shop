// script.js - Islamic Abaya Store

// ===== PRODUCT DATABASE =====
const products = [
    // Abayas (category: 'abayas')
    { id: 1, name: 'Noor Classic Black Abaya', price: 189, category: 'abayas', icon: 'fa-moon', description: 'Premium crepe fabric with modern cut' },
    { id: 2, name: 'Rose Gold Embroidered Abaya', price: 249, category: 'abayas', icon: 'fa-rose', description: 'Elegant rose gold thread work' },
    { id: 3, name: 'Amira Special Edition', price: 299, category: 'abayas', icon: 'fa-star', description: 'Hand-stitched details with premium fabric' },
    { id: 4, name: 'Velvet Night Abaya', price: 279, category: 'abayas', icon: 'fa-moon', description: 'Luxurious velvet for special occasions' },
    
    // Hijabs (category: 'hijabs')
    { id: 5, name: 'Chiffon Hijab - Dusty Rose', price: 39, category: 'hijabs', icon: 'fa-scarf', description: 'Breathable, flowy chiffon' },
    { id: 6, name: 'Jersey Hijab Set of 3', price: 89, category: 'hijabs', icon: 'fa-swatchbook', description: 'Nude, black, and grey essentials' },
    { id: 7, name: 'Silk Hijab with Embroidery', price: 59, category: 'hijabs', icon: 'fa-gem', description: 'Luxury silk with delicate embroidery' },
    { id: 8, name: 'Pashmina Hijab - Earth Tones', price: 49, category: 'hijabs', icon: 'fa-leaf', description: 'Soft pashmina blend, warm tones' },
    
    // Special Sets (category: 'sets')
    { id: 9, name: 'Hajj & Umrah Set', price: 349, category: 'sets', icon: 'fa-kaaba', description: 'Complete set: abaya, hijab, and bag' },
    { id: 10, name: 'Twin Sisters Set', price: 279, category: 'sets', icon: 'fa-hand-holding-heart', description: 'Matching abaya + hijab for two' },
    { id: 11, name: 'Evening Prayer Set', price: 199, category: 'sets', icon: 'fa-mosque', description: 'Light abaya + crystal pin + hijab' },
    { id: 12, name: 'Ramadan Special Bundle', price: 399, category: 'sets', icon: 'fa-star-and-crescent', description: 'Two abayas + two hijabs + gift box' }
];

// ===== GLOBAL VARIABLES =====
let cart = JSON.parse(localStorage.getItem('noorCart')) || [];
let currentYear = new Date().getFullYear();

// ===== DOM ELEMENTS =====
const abayaGrid = document.getElementById('abaya-grid');
const hijabGrid = document.getElementById('hijab-grid');
const setsGrid = document.getElementById('sets-grid');
const cartIcon = document.getElementById('cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const backToTop = document.getElementById('backToTop');
const newsletterForm = document.getElementById('newsletterForm');
const shopNowBtn = document.getElementById('shopNowBtn');

// ===== INITIALIZE WEBSITE =====
document.addEventListener('DOMContentLoaded', () => {
    renderAllProducts();
    updateCartUI();
    updateCartCount();
    updateCopyrightYear();
    setupEventListeners();
    highlightActiveNav();
});

// ===== RENDER PRODUCTS =====
function renderAllProducts() {
    renderProductGrid(abayaGrid, products.filter(p => p.category === 'abayas'));
    renderProductGrid(hijabGrid, products.filter(p => p.category === 'hijabs'));
    renderProductGrid(setsGrid, products.filter(p => p.category === 'sets'));
}

function renderProductGrid(gridElement, productsArray) {
    if (!gridElement) return;
    
    gridElement.innerHTML = productsArray.map(product => `
        <div class="product-card" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-icon="${product.icon}">
            <div class="product-img">
                <i class="fas ${product.icon}"></i>
            </div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-price">$${product.price}</p>
            <button class="add-to-cart">
                <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>
        </div>
    `).join('');
}

// ===== CART FUNCTIONS =====
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            icon: product.icon,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    updateCartCount();
    showNotification(`${product.name} added to cart!`, 'success');
    
    // Open cart sidebar
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
}

function removeFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    updateCartCount();
    showNotification(`${item.name} removed from cart`, 'info');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
            updateCartCount();
        }
    }
}

function saveCart() {
    localStorage.setItem('noorCart', JSON.stringify(cart));
}

function updateCartUI() {
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag" style="font-size: 4rem; color: #ddd; margin-bottom: 20px;"></i>
                <p style="color: #999;">Your cart is empty</p>
                <p style="color: #999; font-size: 0.9rem;">Add some beautiful abayas to get started</p>
            </div>
        `;
        cartTotal.textContent = '$0';
        return;
    }
    
    let total = 0;
    let cartHTML = '';
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        cartHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-img">
                    <i class="fas ${item.icon}"></i>
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="window.updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="window.updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <div class="cart-item-remove" onclick="window.removeFromCart(${item.id})">
                    <i class="fas fa-trash-alt"></i>
                </div>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = cartHTML;
    cartTotal.textContent = `$${total}`;
}

function updateCartCount() {
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.textContent = count;
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 15px 25px;
        border-radius: 50px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 2000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Add to cart buttons (event delegation)
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart') || e.target.parentElement.classList.contains('add-to-cart')) {
            const button = e.target.closest('.add-to-cart');
            const card = button.closest('.product-card');
            const product = {
                id: parseInt(card.dataset.id),
                name: card.dataset.name,
                price: parseInt(card.dataset.price),
                icon: card.dataset.icon
            };
            addToCart(product);
        }
    });
    
    // Cart icon click
    cartIcon.addEventListener('click', () => {
        cartSidebar.classList.add('open');
        overlay.classList.add('active');
    });
    
    // Close cart
    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
        overlay.classList.remove('active');
    });
    
    overlay.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
        overlay.classList.remove('active');
    });
    
    // Hamburger menu
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('show');
        hamburger.innerHTML = navLinks.classList.contains('show') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('show');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Back to top button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Newsletter form
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        showNotification(`Thank you for subscribing with ${email}!`, 'success');
        e.target.reset();
    });
    
    // Shop now button
    shopNowBtn.addEventListener('click', () => {
        document.getElementById('abayas').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty', 'info');
        } else {
            showNotification('Thank you for your purchase! Jazakallah khair!', 'success');
            cart = [];
            saveCart();
            updateCartUI();
            updateCartCount();
            cartSidebar.classList.remove('open');
            overlay.classList.remove('active');
        }
    });
}

// ===== HELPER FUNCTIONS =====
function updateCopyrightYear() {
    const yearElements = document.querySelectorAll('.current-year');
    yearElements.forEach(el => el.textContent = currentYear);
}

function highlightActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ===== EXPOSE FUNCTIONS TO WINDOW FOR INLINE ONCLICK =====
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;

// ===== ADD CSS ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .empty-cart {
        text-align: center;
        padding: 40px 20px;
    }
    
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 50px;
        color: white;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 2000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }
    
    .notification-success {
        background: #4CAF50;
    }
    
    .notification-info {
        background: #2196F3;
    }
`;

document.head.appendChild(style);
