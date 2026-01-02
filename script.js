// ==============================================
// ViaDesign Portfolio - Main JavaScript (Vivid Version)
// ==============================================

// ============== PORTFOLIO DATA ==============
// SECTION GRAPHIQUE
const graphicPortfolio = [
    {
        id: 101,
        category: 'streaming',
        title: 'Affiche Prime Vidéo',
        description: 'Design publicitaire pour service de streaming',
        image: 'assets/graphic-prime.jpg'
    },
    {
        id: 102,
        category: 'vente',
        title: 'Campagne Big Chicken',
        description: 'Flyer promotionnel pour service de livraison',
        image: 'assets/graphic-chicken.jpg'
    },
    {
        id: 103,
        category: 'beaute',
        title: 'Élégance Visuelle',
        description: 'Direction artistique et branding mode',
        image: 'assets/graphic-fashion.png'
    },
    {
        id: 104,
        category: 'evenement',
        title: 'Hommage Ma\'a Hortance',
        description: 'Affiche de célébration et d\'hommage culturel',
        image: 'assets/graphic-hortance.jpg'
    },
    {
        id: 105,
        category: 'evenement',
        title: 'Conférence Famille & Départ',
        description: 'Affiche événementielle pour conférence religieuse spécialisée',
        image: 'assets/graphic-family-event.jpg'
    },
    {
        id: 106,
        category: 'beaute',
        title: 'Candy Beauty Hit',
        description: 'Flyer promotionnel pour services de beauté et esthétique',
        image: 'assets/graphic-candy-beauty.jpg'
    },
    {
        id: 107,
        category: 'beaute',
        title: 'Glow Fashion Collection',
        description: 'Campagne visuelle pour salons de coiffure et soins',
        image: 'assets/graphic-glow-fashion.png'
    },
    {
        id: 108,
        category: 'vente',
        title: 'MasterClass Alibaba',
        description: 'Flyer de formation import Chine avec bonus',
        image: 'assets/graphic-alibaba.jpg'
    },
    {
        id: 109,
        category: 'evenement',
        title: 'Conférence Salud Malabo',
        description: 'Affiche événementielle pour conférence médicale',
        image: 'assets/graphic-salud-malabo.jpg'
    },
    {
        id: 110,
        category: 'vente',
        title: 'Promo Toshiba 500GB',
        description: 'Visuel produit high-tech et solution de stockage',
        image: 'assets/graphic-toshiba.jpg'
    },
    {
        id: 111,
        category: 'beaute',
        title: 'Crown & Glow Beauty',
        description: 'Branding et affiche pour salon de beauté de luxe',
        image: 'assets/graphic-crown-glow.jpg'
    },
    // Projets récents uniquement
];

// SECTION WEB
const webPortfolio = [
    {
        id: 101,
        title: 'Elgoz Media',
        description: 'Site vitrine immersif pour agence média',
        image: 'https://picsum.photos/seed/media/800/600',
        link: 'https://www.elgoz.media/'
    },
    {
        id: 102,
        title: 'Documentation Technique',
        description: 'Interface de documentation type Tailwind',
        image: 'https://picsum.photos/seed/code/800/600',
        link: 'https://tailwindcss.com/docs/installation/using-vite'
    },
    {
        id: 103,
        title: 'Galerie Culinaire',
        description: 'Moteur de recherche d\'images (Style Pixabay)',
        image: 'https://picsum.photos/seed/food/800/600',
        link: 'https://pixabay.com/fr/images/search/repas%20de%20midi/'
    },
    {
        id: 104,
        title: 'Téléchargement App',
        description: 'Landing page optimisée (Style GitHub)',
        image: 'https://picsum.photos/seed/tech/800/600',
        link: 'https://desktop.github.com/download/'
    }
];


// ============== INITIALIZATION ==============
// Instances globales d'optimisation
let lazyLoader;
let dataCache;
let rateLimiter;
let preloader;
let perfMonitor;

document.addEventListener('DOMContentLoaded', function () {
    // Initialiser les outils de performance
    initPerformanceTools();

    // Initialiser les fonctionnalités
    initNavigation();
    loadGraphicPortfolio();
    loadWebPortfolio();
    initCategoryFilter();
    initContactForm();
    initScrollAnimations();
    initTypewriterEffect();
    initMouseParallaxOptimized(); // Version optimisée

    // Précharger les images importantes
    preloadCriticalAssets();
});

// ============== OUTILS DE PERFORMANCE ==============
function initPerformanceTools() {
    // Cache des données (5 minutes)
    dataCache = new window.PerformanceUtils.DataCache(300000);

    // Rate limiter (100 requêtes par minute)
    rateLimiter = new window.PerformanceUtils.RateLimiter(100, 60000);

    // Lazy loading des images
    lazyLoader = new window.PerformanceUtils.LazyImageLoader({
        rootMargin: '100px',
        threshold: 0.01
    });

    // Préchargeur de ressources
    preloader = new window.PerformanceUtils.ResourcePreloader();

    // Moniteur de performance
    perfMonitor = new window.PerformanceUtils.PerformanceMonitor();
    perfMonitor.init();

    console.log('⚡ Performance tools initialized');
}

// Précharger les assets critiques
function preloadCriticalAssets() {
    // Précharger les premières images du portfolio
    const criticalImages = [
        'assets/graphic-prime.jpg',
        'assets/graphic-chicken.jpg',
        'assets/graphic-fashion.png'
    ];

    preloader.preloadImages(criticalImages).then(() => {
        console.log('✅ Critical assets preloaded');
    }).catch(err => {
        console.warn('⚠️ Some assets failed to preload:', err);
    });
}

// ============== TYPEWRITER EFFECT ==============
function initTypewriterEffect() {
    const textElement = document.querySelector('.hero-description');
    if (!textElement) return;

    const fullText = textElement.textContent.trim();
    textElement.textContent = '';
    textElement.style.opacity = '1';
    textElement.classList.add('typing-text');

    let i = 0;
    const speed = 25;

    function type() {
        if (i < fullText.length) {
            textElement.textContent += fullText.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            textElement.classList.remove('typing-text');
        }
    }

    setTimeout(type, 500);
}

// ============== MOUSE PARALLAX (OPTIMISÉ) ==============
function initMouseParallaxOptimized() {
    // Utiliser throttle pour limiter les calculs à toutes les 50ms
    const throttledParallax = window.PerformanceUtils.throttle(function (e) {
        const shapes = document.querySelectorAll('.bg-shape');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 20;
            const xOffset = x * speed;
            const yOffset = y * speed;

            // Utiliser requestAnimationFrame pour des animations fluides
            requestAnimationFrame(() => {
                shape.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
            });
        });
    }, 50); // Limité à 20 FPS max (1000ms / 50ms)

    document.addEventListener('mousemove', throttledParallax);
}

// ============== NAVIGATION ==============
function initNavigation() {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Optimiser le scroll avec debounce
    const handleScroll = window.PerformanceUtils.debounce(function () {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, 10); // Très rapide mais optimisé

    window.addEventListener('scroll', handleScroll, { passive: true });

    navToggle.addEventListener('click', function () {
        navMenu.classList.toggle('active');

        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            if (spans.length) {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            }
        });
    });
}

// ============== LOAD GRAPHIC PORTFOLIO ==============
function loadGraphicPortfolio() {
    const container = document.getElementById('graphicPortfolio');
    if (!container) return;

    container.innerHTML = '';

    graphicPortfolio.forEach((item, index) => {
        const portfolioItem = document.createElement('div');
        portfolioItem.classList.add('portfolio-item', 'reveal-on-scroll');
        portfolioItem.dataset.category = item.category || 'all';
        portfolioItem.dataset.delay = index * 100;

        const categoryLabels = {
            'beaute': 'Beauté',
            'evenement': 'Événement',
            'vente': 'Vente en ligne',
            'streaming': 'Streaming'
        };

        // LAZY LOADING: Charger les 3 premières images immédiatement, le reste en lazy
        const shouldLazyLoad = index >= 3;

        portfolioItem.innerHTML = `
            <img src="${item.image}" 
                 alt="${item.title}" 
                 class="portfolio-image" 
                 ${shouldLazyLoad ? 'loading="lazy"' : ''}
                 onerror="this.src='https://via.placeholder.com/400x500/F1F5F9/0066FF?text=${encodeURIComponent(item.title)}'">
            <div class="portfolio-overlay">
                <span class="portfolio-category">${categoryLabels[item.category]}</span>
                <h3 class="portfolio-title" style="font-size: 1.2rem; margin-bottom: 0.5rem; font-weight: 700;">${item.title}</h3>
                <p class="portfolio-description" style="font-size: 0.9rem; opacity: 0.9;">${item.description}</p>
            </div>
        `;

        container.appendChild(portfolioItem);
    });
}

// ============== LOAD WEB PORTFOLIO ==============
function loadWebPortfolio() {
    const container = document.getElementById('webPortfolio');
    if (!container) return;

    container.innerHTML = '';

    webPortfolio.forEach((item, index) => {
        const portfolioItem = document.createElement('div');
        portfolioItem.classList.add('portfolio-item', 'reveal-on-scroll');
        portfolioItem.dataset.delay = index * 100;

        // LAZY LOADING: Premières images chargées, reste en lazy
        const shouldLazyLoad = index >= 2;

        portfolioItem.innerHTML = `
            <a href="${item.link}" target="_blank" style="display:block; height:100%; text-decoration:none; color:inherit;">
                <img src="${item.image}" 
                     alt="${item.title}" 
                     class="portfolio-image"
                     ${shouldLazyLoad ? 'loading="lazy"' : ''}
                     onerror="this.src='https://via.placeholder.com/400x500/F1F5F9/00CC88?text=${encodeURIComponent(item.title)}'">
                <div class="portfolio-overlay">
                    <span class="portfolio-category">Web Design</span>
                    <h3 class="portfolio-title" style="font-size: 1.2rem; margin-bottom: 0.5rem; font-weight: 700;">${item.title}</h3>
                    <p class="portfolio-description" style="font-size: 0.9rem; opacity: 0.9;">${item.description}</p>
                    <span class="btn-sm" style="color: white; font-weight: 600; margin-top: 5px; display: inline-block;">
                        Voir le site <i class="fas fa-arrow-right"></i>
                    </span>
                </div>
            </a>
        `;

        container.appendChild(portfolioItem);
    });
}

// ============== CATEGORY FILTER ==============
function initCategoryFilter() {
    const tabs = document.querySelectorAll('.category-tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const category = this.dataset.category;
            const items = document.querySelectorAll('#graphicPortfolio .portfolio-item');

            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            items.forEach(item => {
                item.style.animation = 'none';
                item.offsetHeight;

                if (category === 'all' || item.dataset.category === category) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ============== CONTACT FORM ==============
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subjectSelect = document.getElementById('subject');
        const subject = subjectSelect.options[subjectSelect.selectedIndex].text;
        const message = document.getElementById('message').value;

        const whatsappMessage = `Bonjour ViaDesign! 👋\n\n` +
            `Je suis *${name}* (${email})\n` +
            `📌 Sujet: *${subject}*\n\n` +
            `📝 Message:\n${message}`;

        const whatsappUrl = `https://wa.me/237671170671?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappUrl, '_blank');

        alert('Redirection vers WhatsApp pour envoyer votre message... 🚀');
        form.reset();
    });
}

// ============== SCROLL ANIMATIONS ==============
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section-title, .service-card, .portfolio-item, .contact-card, .contact-form').forEach(el => {
        el.classList.add('reveal-element');
        observer.observe(el);
    });

    const style = document.createElement('style');
    style.textContent = `
        .reveal-element {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .reveal-element.visible {
            opacity: 1;
            transform: translateY(0);
        }
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize
console.log('✨ ViaDesign Site Loaded - Vibrancy Mode: ON');
