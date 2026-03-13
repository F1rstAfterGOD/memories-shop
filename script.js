// Прелоадер
const preloader = document.querySelector('.preloader');
if (preloader) {
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1500);
}



// Анимированные частицы
function createParticles() {
    const particles = document.querySelector('.particles');
    const symbols = ['✟', '✦', '◆', '❖', '✧'];
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particles.appendChild(particle);
    }
}

createParticles();

// Бургер меню
const burgerMenu = document.querySelector('.burger-menu');
const mobileMenu = document.querySelector('.mobile-menu');

burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

// Закрытие мобильного меню при клике на ссылку
document.querySelectorAll('.mobile-menu-content a').forEach(link => {
    link.addEventListener('click', () => {
        burgerMenu.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Прозрачность навбара при скролле
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }
    
    lastScroll = currentScroll;
});

// Анимация появления элементов при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Применяем анимацию к карточкам
document.querySelectorAll('.product-card, .category-card, .collection-card, .lookbook-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(card);
});

// 3D эффект при движении мыши (только для категорий и lookbook)
if (window.innerWidth > 768) {
    document.querySelectorAll('.category-card, .lookbook-item').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// Фильтры каталога
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Убираем active у всех кнопок
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Добавляем active к нажатой кнопке
        button.classList.add('active');
        
        const filter = button.textContent.trim();
        
        productCards.forEach(card => {
            const category = card.querySelector('.product-category').textContent;
            
            if (filter === 'Все' || category === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Wishlist функционал
const wishlistIcons = document.querySelectorAll('.wishlist-icon');
const wishlistBadge = document.querySelector('.wishlist-btn .badge');
let wishlistCount = 0;

wishlistIcons.forEach(icon => {
    icon.addEventListener('click', (e) => {
        e.stopPropagation();
        
        if (icon.textContent === '♡') {
            icon.textContent = '♥';
            icon.style.color = '#8b0000';
            wishlistCount++;
        } else {
            icon.textContent = '♡';
            icon.style.color = '#f5f5f5';
            wishlistCount--;
        }
        
        wishlistBadge.textContent = wishlistCount;
        
        // Анимация badge
        wishlistBadge.style.transform = 'scale(1.3)';
        setTimeout(() => {
            wishlistBadge.style.transform = 'scale(1)';
        }, 200);
    });
});

// Корзина функционал
const cartBadge = document.querySelector('.cart-btn .badge');
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartUI() {
    const cartItems = document.querySelector('.cart-items');
    const totalPrice = document.querySelector('.total-price');
    
    cartBadge.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty show"><p>Корзина пуста</p></div>';
        totalPrice.textContent = '0 ₽';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image" style="background: url('${item.image}') center/cover;"></div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Размер: M</p>
                <div class="cart-item-quantity">
                    <button class="qty-btn qty-minus" data-id="${item.id}">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn qty-plus" data-id="${item.id}">+</button>
                </div>
                <div class="cart-item-price">${(item.price * item.quantity).toLocaleString()} ₽</div>
            </div>
            <button class="cart-item-remove" data-id="${item.id}">×</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = total.toLocaleString() + ' ₽';
    
    document.querySelectorAll('.qty-minus').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = cart.find(i => i.id === btn.dataset.id);
            if (item && item.quantity > 1) {
                item.quantity--;
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartUI();
            }
        });
    });
    
    document.querySelectorAll('.qty-plus').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = cart.find(i => i.id === btn.dataset.id);
            if (item) {
                item.quantity++;
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartUI();
            }
        });
    });
    
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            cart = cart.filter(i => i.id !== btn.dataset.id);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
            showNotification('Товар удален из корзины');
        });
    });
}

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-add-to-cart')) {
        const btn = e.target;
        const product = {
            id: btn.dataset.id,
            name: btn.dataset.name,
            price: parseInt(btn.dataset.price),
            image: btn.dataset.image
        };
        
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        showNotification('Товар добавлен в корзину');
    }
});

updateCartUI();

// Функция уведомлений
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 40px;
        background: #f5f5f5;
        color: #0a0a0a;
        padding: 15px 30px;
        border-radius: 0;
        z-index: 10000;
        font-size: 14px;
        letter-spacing: 2px;
        animation: slideIn 0.3s;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// Добавляем анимации для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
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
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Плавная прокрутка к секциям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Эффект параллакса для hero секции
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero-content');
            if (hero && window.innerWidth > 768) {
                hero.style.transform = `translateY(${scrolled * 0.5}px)`;
                hero.style.opacity = 1 - scrolled / 700;
            }
            ticking = false;
        });
        ticking = true;
    }
});

// Закрытие модалки и корзины по ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        modal.classList.remove('active');
        cartSidebar.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Загрузка дополнительных товаров
const loadMoreBtn = document.querySelector('.load-more .btn-primary');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        loadMoreBtn.textContent = 'Загрузка...';
        
        setTimeout(() => {
            loadMoreBtn.textContent = 'Загрузить еще';
            showNotification('Новые товары загружены');
        }, 1000);
    });
}

// Подписка на рассылку
const newsletterForm = document.querySelector('.newsletter');
if (newsletterForm) {
    const input = newsletterForm.querySelector('input');
    const button = newsletterForm.querySelector('button');
    
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        if (input.value && input.value.includes('@')) {
            showNotification('Спасибо за подписку!');
            input.value = '';
        } else {
            showNotification('Введите корректный email');
        }
    });
}

// Слайдер отзывов
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.testimonial-prev');
const nextBtn = document.querySelector('.testimonial-next');

function showTestimonial(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    });

    nextBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentTestimonial = index;
            showTestimonial(currentTestimonial);
        });
    });

    // Автопрокрутка
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    }, 5000);
}

// Модальное окно товара
const modal = document.getElementById('productModal');
const modalOverlay = document.querySelector('.modal-overlay');
const modalClose = document.querySelector('.modal-close');

if (modal && modalOverlay && modalClose) {
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-quick-view')) {
            e.preventDefault();
            e.stopPropagation();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });

    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });

    modalOverlay.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });
}

// Выбор размера в модальном окне
const sizeButtons = document.querySelectorAll('.size-btn');
sizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        sizeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Добавление в корзину из модального окна
const modalAddCart = document.querySelector('.modal-add-cart');
if (modalAddCart) {
    modalAddCart.addEventListener('click', () => {
        cartCount++;
        cartBadge.textContent = cartCount;
        showNotification('Товар добавлен в корзину');
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });
}

// Боковая панель корзины
const cartSidebar = document.querySelector('.cart-sidebar');
const cartBtn = document.querySelector('.cart-btn');
const cartCloseBtn = document.querySelector('.cart-close');

if (cartBtn) {
    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (cartCloseBtn) {
    cartCloseBtn.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
        document.body.style.overflow = '';
    });
}

// Галерея в модальном окне
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImage = document.querySelector('.modal-main-image');

thumbnails.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
        thumbnails.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
    });
});
