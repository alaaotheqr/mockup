/* --- Product Data --- */
const products = [
    {
        id: 1,
        name: "Artisan Sourdough",
        category: "bread",
        price: 8.50,
        desc: "Fermented for 48 hours, crispy crust.",
        image: "https://images.unsplash.com/photo-1585476215530-b5bf4d254361?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Pain au Chocolat",
        category: "pastry",
        price: 4.25,
        desc: "Buttery layers with Belgian chocolate.",
        image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Classic Croissant",
        category: "pastry",
        price: 3.75,
        desc: "Golden, flaky, and made with French butter.",
        image: "https://images.unsplash.com/photo-1555507036-ab1f40388085?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Raspberry Tart",
        category: "cake",
        price: 6.50,
        desc: "Fresh raspberries on vanilla custard.",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Baguette Tradition",
        category: "bread",
        price: 4.00,
        desc: "The classic French staple.",
        image: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Opera Cake",
        category: "cake",
        price: 7.50,
        desc: "Almond sponge, coffee syrup, chocolate ganache.",
        image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

/* --- State Management --- */
let cart = [];

/* --- Initialization --- */
document.addEventListener('DOMContentLoaded', () => {
    renderMenu('all');
});

/* --- Menu Rendering --- */
function renderMenu(category) {
    const container = document.getElementById('menu-container');
    const buttons = document.querySelectorAll('.tab-btn');
    
    // Update active tab
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if(btn.innerText.toLowerCase().includes(category) || 
          (category === 'all' && btn.innerText === 'All')) {
            btn.classList.add('active');
        }
    });

    container.innerHTML = '';

    const filtered = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-header">
                    <h3 class="product-title">${product.name}</h3>
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                </div>
                <p>${product.desc}</p>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

/* --- Filter Helper --- */
function filterMenu(cat) {
    renderMenu(cat);
}

/* --- Cart Functions --- */
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    toggleCart(true); // Open cart when item added
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    cartItemsContainer.innerHTML = '';
    
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
    } else {
        cart.forEach(item => {
            total += item.price * item.qty;
            count += item.qty;

            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <div>
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} x ${item.qty}</p>
                </div>
                <div>
                    <span>$${(item.price * item.qty).toFixed(2)}</span>
                    <i class="fa-solid fa-trash remove-item" onclick="removeFromCart(${item.id})"></i>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
    }

    cartCount.innerText = count;
    cartTotal.innerText = '$' + total.toFixed(2);
}

function toggleCart(forceOpen = false) {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    if (forceOpen) {
        sidebar.classList.add('open');
        overlay.classList.add('open');
    } else {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('open');
    }
}

/* --- Mobile Menu --- */
function toggleMobileMenu() {
    // In a real implementation, this would toggle a mobile specific nav overlay
    // For this demo, we'll just alert or could toggle a class on nav-links
    const navLinks = document.querySelector('.nav-links');
    if(navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '70px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = '#121212';
        navLinks.style.padding = '20px';
    }
}

/* --- Checkout Logic --- */
function openCheckout() {
    if (cart.length === 0) return alert("Cart is empty!");
    toggleCart(); // Close sidebar
    document.getElementById('checkout-modal').classList.add('open');
}

function closeCheckout() {
    document.getElementById('checkout-modal').classList.remove('open');
}

function processOrder(e) {
    e.preventDefault();
    alert("Thank you! Your order has been received. We will see you soon!");
    cart = [];
    updateCartUI();
    closeCheckout();
}