// ============================================
// SAFE JAVASCRIPT - PRODUCTION READY
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    console.log('✅ DOM Loaded - Initializing scripts...');

    // ============ SMOOTH SCROLL ANCHORS ============
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                window.history.pushState(null, null, href);
            } else {
                console.warn('❌ Target element not found:', href);
            }
        });
    });

    // ============ FRAGRANCE OPTIONS - FIXED FOR LABELS ============
    const options = document.querySelectorAll('.option');
    console.log(`Found ${options.length} fragrance options`);

    options.forEach(option => {
        // Remove selected class from label (handle initial state)
        const radio = option.querySelector('input[type="radio"]');
        if (radio && radio.checked) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }

        // When label is clicked
        option.addEventListener('click', (e) => {
            // Only update if radio button is being selected
            const radio = option.querySelector('input[type="radio"]');
            if (!radio) return;

            // Get the parent fragrance row
            const parent = option.closest('.fragrance-row');
            if (!parent) {
                console.warn('⚠️ Fragrance row not found');
                return;
            }

            // Remove selected from siblings
            parent.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });

            // Add selected to this option
            option.classList.add('selected');
            updateAddToCartUrl();
        });
    });

    // When radio inputs change directly (programmatic changes)
    document.querySelectorAll('input[type="radio"][name^="frag"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const label = e.target.closest('.option');
            if (!label) return;

            const parent = label.closest('.fragrance-row');
            if (!parent) return;

            parent.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            label.classList.add('selected');
            updateAddToCartUrl();
        });
    });


    // ============ SEARCH FUNCTIONALITY ============
    const searchBtn = document.querySelector('.search-btn');
    const searchContainer = document.getElementById('search-container');
    const searchInput = document.getElementById('search-input');
    const searchClose = document.getElementById('search-close');

    // Define what users can search for
    const SEARCHABLE_SECTIONS = {
        'home': '#home',
        'shop': '#shop',
        'fragrances': '#fragrances',
        'about us': '#About-us',
        'blog': '#Blog',
        'contact': '#Contact',
    };

    // Open search
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            searchContainer.classList.add('active');
            searchInput.focus();
        });
    }

    // Close search
    if (searchClose) {
        searchClose.addEventListener('click', () => {
            searchContainer.classList.remove('active');
            searchInput.value = '';
        });
    }

    // Search when user presses Enter
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim().toLowerCase();
                if (query) {
                    navigateToSection(query);
                    searchContainer.classList.remove('active');
                    searchInput.value = '';
                }
            }
        });
    }

    // Navigate to section
    function navigateToSection(query) {
        // Try exact match
        if (SEARCHABLE_SECTIONS[query]) {
            const href = SEARCHABLE_SECTIONS[query];
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                window.history.pushState(null, null, href);
                return;
            }
        }

        // Try partial match
        for (const [key, href] of Object.entries(SEARCHABLE_SECTIONS)) {
            if (key.includes(query)) {
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    window.history.pushState(null, null, href);
                    return;
                }
            }
        }

        // Not found
        alert(`No section found. Try: about us, shop, fragrances, blog, contact`);
    }


    // ============ SUBSCRIPTION PLAN TOGGLE ============
    const planRadios = document.querySelectorAll('input[name="plan"]');
    const singleContent = document.getElementById('single-content');
    const doubleContent = document.getElementById('double-content');

    console.log(`Plan radios found: ${planRadios.length}`);
    console.log(`Single content: ${!!singleContent}, Double content: ${!!doubleContent}`);

    if (singleContent && doubleContent && planRadios.length > 0) {
        planRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                console.log('Plan changed to:', e.target.value);
                if (e.target.value === 'single') {
                    singleContent.style.display = 'block';
                    doubleContent.style.display = 'none';
                } else {
                    singleContent.style.display = 'none';
                    doubleContent.style.display = 'block';
                }
                updateAddToCartUrl();
            });
        });
    } else {
        console.warn('⚠️ Plan toggle elements not found');
    }

    // ============ ACCORDION ============
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    console.log(`Accordion headers found: ${accordionHeaders.length}`);

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function () {
            const accordionItem = this.parentElement;
            if (!accordionItem) return;

            const content = accordionItem.querySelector('.accordion-content');
            const icon = this.querySelector('.accordion-icon');

            if (!content || !icon) {
                console.warn('⚠️ Accordion content or icon not found');
                return;
            }

            const isActive = content.classList.contains('active');

            // Close all accordions
            document.querySelectorAll('.accordion-content').forEach(item => {
                item.classList.remove('active');
            });

            document.querySelectorAll('.accordion-icon').forEach(i => {
                i.textContent = '+';
            });

            // Open this accordion if it wasn't active
            if (!isActive) {
                content.classList.add('active');
                icon.textContent = '−';
            }
        });
    });

    // ============ RISK-FREE BUTTON ============
    const riskFreeBtn = document.querySelector('.btn-risk-free');
    if (riskFreeBtn) {
        riskFreeBtn.addEventListener('click', () => {
            alert('Try It Risk-Free In Future!');
        });
    }

    // ============ NEWSLETTER FORM ============
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                alert(`Thank you for subscribing with ${emailInput.value}!`);
                newsletterForm.reset();
            }
        });
    }

    // ============ ADD TO CART FUNCTIONALITY ============
    let currentCartUrl = '';

    function updateAddToCartUrl() {
        const planRadio = document.querySelector('input[name="plan"]:checked');
        const plan = planRadio ? planRadio.value : 'single';

        let fragrance = '';

        if (plan === 'single') {
            const fragRadio = document.querySelector('input[name="frag-single"]:checked');
            fragrance = fragRadio ? fragRadio.value : 'original';
        } else {
            const frag1Radio = document.querySelector('input[name="frag-double-1"]:checked');
            const frag2Radio = document.querySelector('input[name="frag-double-2"]:checked');
            const frag1 = frag1Radio ? frag1Radio.value : 'original';
            const frag2 = frag2Radio ? frag2Radio.value : 'original';
            fragrance = `${frag1}-${frag2}`;
        }

        currentCartUrl = `https://shop.gtgfragrances.com/checkout?plan=${plan}&fragrance=${fragrance}`;
        console.log('📦 Cart URL updated:', currentCartUrl);
    }

    // Initial setup
    updateAddToCartUrl();

    // Listen for radio changes
    document.querySelectorAll('input[type="radio"][name^="frag"], input[type="radio"][name="plan"]').forEach(radio => {
        radio.addEventListener('change', updateAddToCartUrl);
    });

    // ============ ADD TO CART BUTTON ============
    const addToCartBtn = document.getElementById('add-to-cart');
    console.log(`Add to cart button: ${!!addToCartBtn}`);

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            if (currentCartUrl) {
                console.log('🛒 Redirecting to:', currentCartUrl);
                window.location.href = currentCartUrl;
            } else {
                alert('Please select options before adding to cart');
            }
        });
    }

    // ============ HAMBURGER MENU ============
    const hamburger = document.querySelector('.hamburger-menu');
    const mainNav = document.querySelector('.main-nav');

    if (hamburger && mainNav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mainNav.classList.toggle('active');
            console.log('📱 Hamburger toggled');
        });

        document.querySelectorAll('.main-nav a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mainNav.classList.remove('active');
            });
        });
    } else {
        console.warn('⚠️ Hamburger or main-nav not found');
    }

    // ============ RESPONSIVE NAVBAR TOGGLE ============
    const navToggle = document.querySelector('.responsive-nav-toggle');
    const navContainer = document.querySelector('.responsive-nav-container');
    const navLinks = document.querySelectorAll('.responsive-nav-link');

    if (navToggle && navContainer) {
        navToggle.addEventListener('click', function () {
            navToggle.classList.toggle('active');
            navContainer.classList.toggle('active');
            console.log('📱 Responsive nav toggled');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                navToggle.classList.remove('active');
                navContainer.classList.remove('active');
            });
        });

        document.addEventListener('click', function (event) {
            if (navToggle && navContainer &&
                !event.target.closest('.responsive-navbar')) {
                navToggle.classList.remove('active');
                navContainer.classList.remove('active');
            }
        });
    } else {
        console.warn('⚠️ Responsive nav elements not found');
    }

    // ============ COUNTER ANIMATION ============
    const counterSection = document.getElementById('stats-section');
    const counters = document.querySelectorAll('.counter');
    let hasAnimated = false;

    function animateCounters() {
        if (hasAnimated) return;
        hasAnimated = true;

        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            if (isNaN(target)) {
                console.warn('⚠️ Invalid counter target:', counter.getAttribute('data-target'));
                return;
            }

            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, 20);
        });
    }

    if (counterSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    console.log('📊 Counter section visible - animating...');
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counterSection);
    } else {
        console.warn('⚠️ Stats section not found');
    }

    // ============ HERO IMAGE SLIDER (if exists) ============
    const heroImg = document.getElementById('hero-img');
    const prevBtn = document.querySelector('.nav-btn.left');
    const nextBtn = document.querySelector('.nav-btn.right');
    const dots = document.querySelectorAll('.slider-dots .dot');

    if (heroImg && (prevBtn || nextBtn || dots.length > 0)) {
        const heroImages = [
            'images/Product-img.png',
            'images/lilly-image-1.png',
            'images/Red-perfume1.png',
            'images/Thrree-image.png'
        ];

        let currentIndex = 0;
        let isManualThumbnailClick = false;

        function updateHero() {
            if (isManualThumbnailClick) return;
            heroImg.src = heroImages[currentIndex];
            dots.forEach(d => d.classList.remove('active'));
            if (dots[currentIndex]) {
                dots[currentIndex].classList.add('active');
            }
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + heroImages.length) % heroImages.length;
                updateHero();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % heroImages.length;
                updateHero();
            });
        }

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                currentIndex = Number(dot.dataset.index);
                updateHero();
            });
        });

        const thumbs = document.querySelectorAll('.thumb');
        if (thumbs.length > 0) {
            thumbs.forEach(t => {
                t.addEventListener('click', () => {
                    isManualThumbnailClick = true;
                    heroImg.src = t.dataset.big;
                    thumbs.forEach(x => x.classList.remove('active'));
                    t.classList.add('active');

                    setTimeout(() => {
                        isManualThumbnailClick = false;
                    }, 100);
                });
            });
        }

        updateHero();
    } else {
        console.warn('⚠️ Hero slider components not found');
    }

    console.log('✅ All scripts initialized successfully!');
});
