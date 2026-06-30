/**
 * PRESTIGE VOYAGE - PREMIUM LUXURY TRAVEL AGENCY
 * CORE JAVASCRIPT INTERACTIONS
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. PRELOADER HANDLER
       ========================================================================== */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600); // matches CSS fade out duration
        });
    }

    /* ==========================================================================
       2. STICKY HEADER & BACK-TO-TOP BUTTON SCROLL TRIGGER
       ========================================================================== */
    const header = document.getElementById('header');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;

        // Sticky Nav
        if (scrollPos > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }

        // Back to Top Button visibility
        if (scrollPos > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }

        // Update active nav link based on scroll position
        highlightNavLink();
    });

    // Scroll to Top action
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ==========================================================================
       3. MOBILE NAVIGATION DRAWER
       ========================================================================== */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });

        // Close menu when clicking outside of it
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navToggle.classList.remove('open');
                navMenu.classList.remove('open');
            }
        });
    }

    // Active Navigation Highlighting on scroll
    function highlightNavLink() {
        const sections = document.querySelectorAll('section[id]');
        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150; // offset for sticky nav
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
            // fallback for top of the page
            if (window.scrollY < 200 && link.getAttribute('href') === '#') {
                link.classList.add('active');
            }
        });
    }

    /* ==========================================================================
       4. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animates only once
            }
        });
    }, {
        threshold: 0.15, // trigger when 15% of the element is visible
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       5. STATS ANIMATED COUNTERS
       ========================================================================== */
    const statsSection = document.querySelector('.why-us-section');
    const counters = document.querySelectorAll('.stat-num');
    let countersStarted = false;

    function startCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds animation
            const startTime = performance.now();

            function updateCount(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out cubic
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.floor(easeProgress * target);

                if (target >= 1000) {
                    // Format numbers like 10,000+
                    counter.innerText = currentValue.toLocaleString() + '+';
                } else if (counter.parentElement.innerText.includes('%')) {
                    // Format percentage targets
                    counter.innerText = currentValue;
                } else if (counter.parentElement.innerText.includes('Mins') || counter.parentElement.innerText.includes('Support')) {
                    // Normal values or hourly values
                    counter.innerText = currentValue;
                } else {
                    counter.innerText = currentValue + '+';
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    if (target >= 1000) {
                        counter.innerText = target.toLocaleString() + '+';
                    } else if (target === 24) {
                        counter.innerText = '24/7'; // Custom fallback for 24/7 Support
                    } else if (counter.parentElement.innerText.includes('Mins')) {
                        counter.innerText = target;
                    } else if (counter.parentElement.innerText.includes('Guarantee')) {
                        counter.innerText = target + '%';
                    } else if (counter.parentElement.innerText.includes('Payments')) {
                        counter.innerText = target + '%';
                    } else {
                        counter.innerText = target + '+';
                    }
                }
            }

            requestAnimationFrame(updateCount);
        });
    }

    if (statsSection && counters.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    countersStarted = true;
                    startCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        statsObserver.observe(statsSection);
    }

    /* ==========================================================================
       6. PREMIUM TESTIMONIAL SLIDER
       ========================================================================== */
    const testimonialSlider = document.getElementById('testimonial-slider');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');

    let currentSlide = 0;
    const slideCount = slides.length;
    let autoSlideInterval;

    if (testimonialSlider && slides.length > 0) {
        function showSlide(index) {
            // Normalize index boundary
            if (index >= slideCount) currentSlide = 0;
            else if (index < 0) currentSlide = slideCount - 1;
            else currentSlide = index;

            // Move slider container
            testimonialSlider.style.transform = `translateX(-${currentSlide * 100}%)`;

            // Update classes for scale & opacity
            slides.forEach((slide, idx) => {
                slide.classList.remove('active');
                if (idx === currentSlide) {
                    slide.classList.add('active');
                }
            });

            // Update dots
            dots.forEach((dot, idx) => {
                dot.classList.remove('active');
                if (idx === currentSlide) {
                    dot.classList.add('active');
                }
            });
        }

        function nextSlide() {
            showSlide(currentSlide + 1);
        }

        function prevSlide() {
            showSlide(currentSlide - 1);
        }

        // Click Handlers
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetAutoSlide();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetAutoSlide();
            });
        }

        // Dot indicators
        dots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                showSlide(idx);
                resetAutoSlide();
            });
        });

        // Auto Slide Timer
        function startAutoSlide() {
            autoSlideInterval = setInterval(nextSlide, 6000); // Slides every 6 seconds
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }

        startAutoSlide();
    }

    /* ==========================================================================
       7. FAQ ACCORDION HANDLER
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const card = question.parentElement;
            const answer = question.nextElementSibling;
            const isActive = card.classList.contains('active');

            // Close other FAQ cards for cleaner UX
            document.querySelectorAll('.faq-card').forEach(otherCard => {
                otherCard.classList.remove('active');
                otherCard.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isActive) {
                card.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    /* ==========================================================================
       8. HERO QUICK INQUIRY WATSAPP REDIRECT
       ========================================================================== */
    window.handleQuickInquiry = function() {
        const service = document.getElementById('widget-service').value;
        const destination = document.getElementById('widget-destination').value;
        const date = document.getElementById('widget-date').value;

        // Agency WhatsApp Number
        const whatsappNumber = '919999999999';

        // Pre-filled template formulation
        const textMessage = `Hello Prestige Voyage, I would like to make an inquiry:%0A%0A` +
                            `*Booking Service:* ${service}%0A` +
                            `*Destination:* ${destination}%0A` +
                            `*Departure Date:* ${date}%0A%0A` +
                            `Please let me know the availability and best quotation. Thank you!`;

        // Direct redirection url
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${textMessage}`;
        
        // Open in new tab
        window.open(whatsappUrl, '_blank');
    };

    /* ==========================================================================
       9. CONTACT RESERVATION FORM SUBMISSION
       ========================================================================== */
    const inquiryForm = document.getElementById('booking-inquiry-form');
    const successModal = document.getElementById('form-success-modal');

    window.handleFormSubmit = function() {
        // Grab values
        const name = document.getElementById('form-name').value;
        const phone = document.getElementById('form-phone').value;
        const email = document.getElementById('form-email').value;
        const service = document.getElementById('form-service').value;
        const travelDate = document.getElementById('form-travel-date').value || 'Not Specified';
        const passengers = document.getElementById('form-passengers').value || '1';
        const message = document.getElementById('form-message').value;
        
        // Console simulation of submitting to standard database/API endpoint
        console.log('Sending booking inquiry data...', {
            name, phone, email, service, travelDate, passengers, message
        });

        // Trigger premium Modal Popup
        if (successModal) {
            successModal.classList.add('show');
        }

        // Build WhatsApp text from the form submission to let users send details on WhatsApp too!
        const whatsappNumber = '919999999999';
        const templateMessage = `Hello Prestige Voyage, I have just submitted an inquiry on your site:%0A%0A` +
                                `*Name:* ${name}%0A` +
                                `*Phone:* ${phone}%0A` +
                                `*Email:* ${email}%0A` +
                                `*Service Needed:* ${service}%0A` +
                                `*Date of Travel:* ${travelDate}%0A` +
                                `*Passengers:* ${passengers}%0A` +
                                `*Travel details:* ${message}`;
        
        console.log('Form redirection WhatsApp URL:', `https://wa.me/${whatsappNumber}?text=${templateMessage}`);
        
        // Reset form inputs
        if (inquiryForm) {
            inquiryForm.reset();
        }
    };

    window.closeSuccessModal = function() {
        if (successModal) {
            successModal.classList.remove('show');
        }
    };

    // Close success modal when clicking out of the inner box
    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                closeSuccessModal();
            }
        });
    }

});
