document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const contactForm = document.getElementById('contactForm');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: contactForm.querySelector('input[type="text"]').value,
            phone: contactForm.querySelector('input[type="tel"]').value,
            email: contactForm.querySelector('input[type="email"]').value,
            message: contactForm.querySelector('textarea').value
        };

        alert('感谢您的咨询！我们的业务经理会尽快与您联系。');
        contactForm.reset();
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const standardCards = document.querySelectorAll('.standard-card');
    const productCards = document.querySelectorAll('.product-card');
    
    [...standardCards, ...productCards].forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(card);
    });

    const smoothScroll = (target) => {
        const element = document.querySelector(target);
        if (element) {
            const headerOffset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            smoothScroll(target);
        });
    });

    let lastScroll = 0;
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            return;
        }

        if (currentScroll > lastScroll) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }

        lastScroll = currentScroll;
    });

    header.style.transition = 'transform 0.3s ease-in-out';

    loadProducts();
});

const products = [
    {
        id: 1,
        name: '金标牛肉串',
        description: '精选南阳黄牛，0保水0合成，三提三压工艺',
        price: 68,
        unit: 'kg',
        icon: 'fa-drumstick-bite',
        badge: '热销'
    },
    {
        id: 2,
        name: '内蒙羔羊肉串',
        description: '内蒙直采羔羊，肉质鲜嫩，口感纯正',
        price: 72,
        unit: 'kg',
        icon: 'fa-bacon',
        badge: '新品'
    },
    {
        id: 3,
        name: '秘制五花肉串',
        description: '精选五花肉，秘制腌制，肥瘦相间',
        price: 58,
        unit: 'kg',
        icon: 'fa-piggy-bank',
        badge: ''
    },
    {
        id: 4,
        name: '黄金鸡翅中',
        description: '优质鸡翅中，金黄诱人，外酥里嫩',
        price: 45,
        unit: 'kg',
        icon: 'fa-egg',
        badge: '推荐'
    },
    {
        id: 5,
        name: '鲜嫩牛板筋',
        description: '精选牛板筋，口感Q弹，嚼劲十足',
        price: 55,
        unit: 'kg',
        icon: 'fa-bone',
        badge: ''
    },
    {
        id: 6,
        name: '香辣烤肠',
        description: '纯肉烤肠，香辣可口，回味无穷',
        price: 38,
        unit: 'kg',
        icon: 'fa-hotdog',
        badge: '特价'
    }
];

let cart = [];

function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <i class="fas ${product.icon}"></i>
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">
                    <div class="price">¥${product.price}<span>/${product.unit}</span></div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> 加入购物车
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    showNotification(`${product.name} 已添加到购物车`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.querySelector('.cart-count');
    const totalPrice = document.querySelector('.total-price');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">购物车是空的</p>';
        totalPrice.textContent = '¥0.00';
        cartCount.textContent = '0';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <i class="fas ${item.icon}"></i>
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>¥${item.price}/${item.unit}</p>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">删除</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = `¥${total.toFixed(2)}`;
    
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCount;
}

function toggleCart() {
    const cart = document.getElementById('shoppingCart');
    cart.classList.toggle('active');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

function checkout() {
    if (cart.length === 0) {
        alert('购物车是空的，请先添加商品');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const orderDetails = cart.map(item => 
        `${item.name} x ${item.quantity} = ¥${item.price * item.quantity}`
    ).join('\n');

    const message = `订单详情：\n${orderDetails}\n\n总计：¥${total.toFixed(2)}\n\n请选择支付方式：\n1. 微信支付\n2. 支付宝\n3. 银行卡支付`;
    
    const paymentMethod = prompt(message + '\n\n请输入支付方式序号（1-3）：');
    
    if (paymentMethod === '1' || paymentMethod === '2' || paymentMethod === '3') {
        const paymentMethods = {
            '1': '微信支付',
            '2': '支付宝',
            '3': '银行卡支付'
        };
        
        alert(`您选择了${paymentMethods[paymentMethod]}\n\n订单提交成功！\n我们会尽快为您发货。\n\n订单号：CMZ${Date.now()}`);
        
        cart = [];
        updateCart();
        toggleCart();
    } else if (paymentMethod !== null) {
        alert('无效的支付方式');
    }
}

let chatOpen = false;

function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    chatOpen = !chatOpen;
    chatWindow.classList.toggle('active', chatOpen);
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    addMessage(message, 'user');
    chatInput.value = '';
    
    setTimeout(() => {
        const response = getAIResponse(message);
        addMessage(response, 'bot');
    }, 500);
}

function addMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${text}</p>
        </div>
    `;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    const responses = {
        '价格': '我们的产品价格实惠，牛肉串¥68/kg，羊肉串¥72/kg，五花肉串¥58/kg。具体价格请查看产品中心。',
        '产品': '我们提供多种烧烤食材，包括牛肉串、羊肉串、五花肉串、鸡翅中、牛板筋和烤肠等。所有产品都符合八大金标准。',
        '配送': '我们支持全国配送，满500元免运费。一般下单后1-3天送达，具体时间根据地区而定。',
        '支付': '我们支持微信支付、支付宝和银行卡支付。下单时可以选择您方便的支付方式。',
        '质量': '我们的产品严格遵循八大金标准：0保水、0合成、纯手工、速冻锁鲜、足量足克、地标食材、国际标准、动销赋能。',
        '合作': '欢迎合作！请留下您的联系方式，我们的业务经理会尽快与您联系，提供一对一服务。',
        '工厂': '我们拥有20000㎡的生产工厂，200多名员工，日产能充足，产品远销全国。',
        '联系方式': '电话：400-0377-506\n邮箱：business@chuanmengzhu.com\n地址：河南省南阳市宛城区茶庵乡茶庵新街7号',
        '你好': '您好！欢迎咨询串盟主金标食材。有什么可以帮助您的吗？',
        'default': '感谢您的咨询！如果您有更多问题，请随时提问，或者拨打我们的客服电话400-0377-506。'
    };
    
    for (const [keyword, response] of Object.entries(responses)) {
        if (lowerMessage.includes(keyword)) {
            return response;
        }
    }
    
    return responses['default'];
}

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
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);