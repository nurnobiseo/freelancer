document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // CURSOR MOUSE GLOW TRACKER
    // ----------------------------------------------------
    const mouseGlow = document.getElementById('mouse-glow');
    if (mouseGlow) {
        window.addEventListener('mousemove', (e) => {
            // Using requestAnimationFrame for high performance rendering
            window.requestAnimationFrame(() => {
                mouseGlow.style.left = `${e.clientX}px`;
                mouseGlow.style.top = `${e.clientY}px`;
            });
        });

        // Add interactive hover states
        const interactiveElements = document.querySelectorAll('a, button, .service-card, .calc-option, .portfolio-item');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                mouseGlow.style.width = '550px';
                mouseGlow.style.height = '550px';
                mouseGlow.style.background = 'radial-gradient(circle, rgba(20, 184, 166, 0.12) 0%, rgba(124, 58, 237, 0.06) 40%, transparent 70%)';
            });
            el.addEventListener('mouseleave', () => {
                mouseGlow.style.width = '400px';
                mouseGlow.style.height = '400px';
                mouseGlow.style.background = 'radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, rgba(20, 184, 166, 0.04) 40%, transparent 70%)';
            });
        });
    }

    // ----------------------------------------------------
    // STICKY HEADER & NAV ACTIVE LINKS
    // ----------------------------------------------------
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link tracking
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 120)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // ----------------------------------------------------
    // MOBILE NAV HAMBURGER TOGGLE
    // ----------------------------------------------------
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('open');
        });

        // Close menu when links are clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('open');
            });
        });
    }

    // ----------------------------------------------------
    // TYPEWRITER EFFECT (Hero Title)
    // ----------------------------------------------------
    const typeText = document.getElementById('typewriter-text');
    const words = ["Web Development", "Growth SEO", "Paid Campaigns", "Sales Funnels"];
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        if (!typeText) return;
        const currentWord = words[wordIdx];
        
        if (isDeleting) {
            typeText.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
            typingSpeed = 50; // Delete faster
        } else {
            typeText.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
            typingSpeed = 120; // Normal typing
        }

        if (!isDeleting && charIdx === currentWord.length) {
            typingSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            typingSpeed = 500; // Pause before starting new word
        }

        setTimeout(typeEffect, typingSpeed);
    }
    
    // Start typewriter
    setTimeout(typeEffect, 1000);

    // ----------------------------------------------------
    // SCROLL REVEAL OBSERVER
    // ----------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // If it contains skill tracks, trigger the fill animation
                const skillFills = entry.target.querySelectorAll('.skill-fill');
                if (skillFills.length > 0) {
                    skillFills.forEach(fill => {
                        fill.style.width = fill.getAttribute('style').split('width:')[1].trim();
                    });
                }
                
                // If it's a stats container, trigger the counters
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                if (statNumbers.length > 0) {
                    statNumbers.forEach(stat => animateCounter(stat));
                }

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ----------------------------------------------------
    // STATS COUNT-UP ANIMATION
    // ----------------------------------------------------
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'), 10);
        const duration = 2000; // 2 seconds duration
        const stepTime = Math.abs(Math.floor(duration / target));
        let current = 0;
        
        // Cap speed step time to avoid freezing
        const actualStepTime = Math.max(stepTime, 20);
        const increment = Math.ceil(target / (duration / actualStepTime));
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + (target === 98 ? '%' : (target === 5 ? 'M+' : '+'));
                clearInterval(timer);
            } else {
                element.textContent = current + (target === 98 ? '%' : (target === 5 ? 'M+' : '+'));
            }
        }, actualStepTime);
    }

    // ----------------------------------------------------
    // PORTFOLIO FILTER LOGIC
    // ----------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    // Trigger tiny reflow for fade-in effect
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 350); // Match transition time
                }
            });
        });
    });

    // ----------------------------------------------------
    // TESTIMONIAL CAROUSEL SLIDER
    // ----------------------------------------------------
    const track = document.getElementById('testimonial-track');
    const cards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prev-test');
    const nextBtn = document.getElementById('next-test');
    let currentIndex = 0;

    function updateSlider() {
        if (!track || cards.length === 0) return;
        const width = cards[0].offsetWidth;
        track.style.transform = `translateX(-${currentIndex * width}px)`;
    }

    if (prevBtn && nextBtn && track) {
        nextBtn.addEventListener('click', () => {
            if (currentIndex < cards.length - 1) {
                currentIndex++;
            } else {
                currentIndex = 0; // wrap around
            }
            updateSlider();
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = cards.length - 1; // wrap around
            }
            updateSlider();
        });

        // Resize listener to prevent slide breaks
        window.addEventListener('resize', updateSlider);
    }

    // ----------------------------------------------------
    // INTERACTIVE ESTIMATOR BUDGET CALCULATOR
    // ----------------------------------------------------
    const calcOptions = document.querySelectorAll('.calc-option');
    const pageSlider = document.getElementById('calc-slider-pages');
    const pagesCountLabel = document.getElementById('pages-count');
    const totalPriceLabel = document.getElementById('total-price');
    const totalTimelineLabel = document.getElementById('total-timeline');
    const calcCtaBtn = document.getElementById('calc-cta-btn');
    const formObjective = document.getElementById('form-service');

    function calculateEstimate() {
        if (!pageSlider || !totalPriceLabel || !totalTimelineLabel) return;
        
        let subtotal = 0;
        let activeServices = [];
        let devSelected = false;
        
        calcOptions.forEach(opt => {
            if (opt.classList.contains('active')) {
                subtotal += parseInt(opt.getAttribute('data-price'), 10);
                activeServices.push(opt.id);
                if (opt.id === 'opt-web') devSelected = true;
            }
        });

        // Pages modifier (Only applies if Web Dev is selected)
        let pageCount = parseInt(pageSlider.value, 10);
        pagesCountLabel.textContent = `${pageCount} Page${pageCount > 1 ? 's' : ''}`;
        
        if (devSelected) {
            pageSlider.disabled = false;
            pageSlider.parentElement.style.opacity = '1';
            // Base service includes 5 pages, extra pages are $80 each
            if (pageCount > 5) {
                subtotal += (pageCount - 5) * 80;
            }
        } else {
            pageSlider.disabled = true;
            pageSlider.parentElement.style.opacity = '0.4';
            pageCount = 0;
            pagesCountLabel.textContent = "N/A (Web Dev not selected)";
        }

        // Format and render Price
        totalPriceLabel.textContent = `$${subtotal.toLocaleString()}`;

        // Estimate timeline based on selections
        let timelineText = "2 Weeks";
        const servicesCount = activeServices.length;

        if (servicesCount === 0) {
            totalPriceLabel.textContent = "$0";
            timelineText = "0 Days";
        } else if (servicesCount === 1) {
            if (activeServices.includes('opt-web')) {
                timelineText = pageCount > 8 ? "3 Weeks" : "2 Weeks";
            } else {
                timelineText = "2 Weeks";
            }
        } else if (servicesCount === 2) {
            timelineText = "3-4 Weeks";
        } else {
            timelineText = "4-5 Weeks";
        }
        
        totalTimelineLabel.textContent = timelineText;

        // Sync pricing configuration to contact CTA
        if (calcCtaBtn) {
            calcCtaBtn.addEventListener('click', (e) => {
                if (formObjective) {
                    if (servicesCount === 3) {
                        formObjective.value = "full-growth";
                    } else if (activeServices.includes('opt-web')) {
                        formObjective.value = "web-development";
                    } else if (activeServices.includes('opt-seo')) {
                        formObjective.value = "seo";
                    } else if (activeServices.includes('opt-marketing')) {
                        formObjective.value = "marketing";
                    }
                }
            });
        }
    }

    if (calcOptions.length > 0 && pageSlider) {
        calcOptions.forEach(option => {
            option.addEventListener('click', () => {
                option.classList.toggle('active');
                calculateEstimate();
            });
        });

        pageSlider.addEventListener('input', calculateEstimate);
        calculateEstimate(); // initial run
    }

    // ----------------------------------------------------
    // CONTACT FORM & NEWSLETTER SUBMISSION
    // ----------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            // UI Visual Loading State
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing Enquiry...';
            
            // Simulate API Call delay
            setTimeout(() => {
                const name = document.getElementById('form-name').value;
                const email = document.getElementById('form-email').value;
                
                if (name && email) {
                    formFeedback.className = "form-feedback success";
                    formFeedback.innerHTML = `<strong>Success!</strong> Thank you ${name}. Your message has been securely sent. Check your inbox for a confirmation video briefing within 24 hours.`;
                    contactForm.reset();
                    if (pageSlider) calculateEstimate(); // recalculate/reset slider UI
                } else {
                    formFeedback.className = "form-feedback error";
                    formFeedback.innerHTML = "<strong>Error!</strong> Please fill out all required fields.";
                }
                
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                
                // Hide feedback alert after 8s
                setTimeout(() => {
                    formFeedback.style.display = 'none';
                }, 8000);
            }, 1500);
        });
    }

    const newsletterForm = document.getElementById('newsletter-form');
    const newsFeedback = document.getElementById('newsletter-feedback');

    if (newsletterForm && newsFeedback) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletter-email');
            
            newsFeedback.style.color = '#10b981';
            newsFeedback.innerHTML = '<i class="fa-solid fa-circle-check"></i> Subscribed successfully! Standby for the first dispatch.';
            emailInput.value = '';
            
            setTimeout(() => {
                newsFeedback.innerHTML = '';
            }, 5000);
        });
    }
});
