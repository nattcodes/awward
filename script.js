// Wait for DOM to be loaded
document.addEventListener('DOMContentLoaded', function () {
    // Hide preloader elements
    const progressCounter = document.getElementById('progressCounter');
    const thinLine = document.getElementById('thinLine');
    if (progressCounter) {
        progressCounter.style.display = 'none';
    }
    if (thinLine) {
        thinLine.style.display = 'none';
    }

    // Start hero section immediately (no image sequence)
    showImageSequence();

    // Function to create hero section container with background video
    function showImageSequence() {
        // Create hero container
        const heroContainer = document.createElement('div');
        heroContainer.className = 'hero-container';
        // Insert before content section if it exists, otherwise append to body
        const contentSection = document.querySelector('.content-section');
        if (contentSection) {
            document.body.insertBefore(heroContainer, contentSection);
        } else {
            document.body.appendChild(heroContainer);
        }

        // Add background video element
        const heroVideoWrapper = document.createElement('div');
        heroVideoWrapper.className = 'hero-video-wrapper';
        heroVideoWrapper.innerHTML = `
            <video class="hero-video" src="./assets/menanath banner (1).mp4" autoplay muted loop playsinline>
                <source src="./assets/menanath banner (1).mp4" type="video/mp4">
            </video>
            <div class="video-overlay"></div>
        `;
        heroContainer.appendChild(heroVideoWrapper);

        // Add hero text content immediately (over the video)
        addHeroText(heroContainer);

        // Show content section immediately
        if (contentSection) {
            gsap.set(contentSection, {
                opacity: 1,
                visibility: 'visible'
            });
        }
    }

    // Function to add and animate hero text
    function addHeroText(heroContainer) {
        // Create fixed nav bar container
        const navBar = document.createElement('div');
        navBar.className = 'nav-bar';
        document.body.appendChild(navBar);

        // Create logo at top left
        const heroLogo = document.createElement('div');
        heroLogo.className = 'hero-logo';
        heroLogo.innerHTML = `
            <img src="./assets/Branding (1).png" alt="Mena Nath Media Logo" width="120" height="120">
        `;
        navBar.appendChild(heroLogo);

        // Create subtitle at top center
        const heroSubtitle = document.createElement('div');
        heroSubtitle.className = 'hero-subtitle-top';
        heroSubtitle.innerHTML = '[INFLUENCER MARKETING, PR, TALENT MANAGEMENT]';
        navBar.appendChild(heroSubtitle);

        // Create menu at top right
        const heroMenu = document.createElement('div');
        heroMenu.className = 'hero-menu';
        heroMenu.innerHTML = '[MENU]';
        navBar.appendChild(heroMenu);

        // Create hero text container for bottom left content
        const heroTextContainer = document.createElement('div');
        heroTextContainer.className = 'hero-text-container';
        heroTextContainer.innerHTML = `
            <h1 class="hero-main-title">
                <span class="hero-name-first">Where Brands</span>
                <span class="hero-name-last"> Meet Impact</span>
            </h1>
            <p class="hero-description">Blending creativity and strategy to build impactful African brands.</p>
            <div class="hero-cta"><< SEND A BRIEF >></div>
        `;

        heroTextContainer.style.cssText = `
            position: absolute;
            bottom: 3rem;
            left: 0;
            width: auto;
            height: auto;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: flex-end;
            z-index: 2000;
            pointer-events: none;
            padding-left: 3rem;
        `;

        heroContainer.appendChild(heroTextContainer);

        // Set all elements to visible immediately (no animations)
        gsap.set('.hero-logo', { opacity: 1, scale: 1 });
        gsap.set('.hero-subtitle-top', { opacity: 1, y: 0 });
        gsap.set('.hero-menu', { opacity: 1, x: 0 });
        gsap.set('.hero-name-first', { opacity: 1, y: 0 });
        gsap.set('.hero-name-last', { opacity: 1, y: 0 });
        gsap.set('.hero-description', { opacity: 1, y: 0 });
        gsap.set('.hero-cta', { opacity: 1, y: 0 });

        // Add scroll listener for nav bar background
        handleNavBarScroll();

        // Add menu click functionality
        const menuButton = document.querySelector('.hero-menu');
        menuButton.addEventListener('click', toggleMenu);
    }

    // Function to handle nav bar background on scroll
    function handleNavBarScroll() {
        const navBar = document.querySelector('.nav-bar');
        if (!navBar) return;

        function updateNavBar() {
            if (window.scrollY > 50) {
                navBar.classList.add('scrolled');
            } else {
                navBar.classList.remove('scrolled');
            }
        }

        // Check initial scroll position
        updateNavBar();

        // Listen for scroll events
        window.addEventListener('scroll', updateNavBar);
    }

    // Function to toggle menu overlay
    function toggleMenu() {
        const existingMenu = document.querySelector('.menu-overlay');

        if (existingMenu) {
            // Close menu
            gsap.to(existingMenu, {
                opacity: 0,
                duration: 0.5,
                ease: "power2.inOut",
                onComplete: () => existingMenu.remove()
            });

            // Change menu text back
            document.querySelector('.hero-menu').textContent = '[MENU]';
        } else {
            // Open menu
            createMenuOverlay();

            // Change menu text to close
            document.querySelector('.hero-menu').textContent = '[CLOSE]';
        }
    }

    // Function to create menu overlay
    function createMenuOverlay() {
        const menuOverlay = document.createElement('div');
        menuOverlay.className = 'menu-overlay';
        menuOverlay.innerHTML = `
            <div class="menu-header">
                <div class="menu-subtitle">[INFLUENCER MARKETING, PR, TALENT MANAGEMENT]</div>
                <div class="menu-close">[CLOSE]</div>
            </div>
            <div class="menu-content">
                <div class="menu-main">
                    <h2 class="menu-title">
                        <span class="menu-item" data-item="home">HOME,</span>
                        <span class="menu-item" data-item="services">SERVICES,</span>
                        <span class="menu-item" data-item="portfolio">PORTFOLIO,</span>
                        <span class="menu-item" data-item="contact">CONTACT,</span>

                        <span class="menu-item" data-item="about">INFO</span>
                    </h2>
                </div>
                <div class="menu-image-container">
                    <img class="menu-image active" src="https://plus.unsplash.com/premium_photo-1707932495000-5748b915e4f2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870" alt="Menu Image 1">
                    <img class="menu-image" src="https://images.unsplash.com/photo-1619785292559-a15caa28bde6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=930" alt="Menu Image 2">
                    <img class="menu-image" src="https://plus.unsplash.com/premium_photo-1682095672918-234595db1df8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687" alt="Menu Image 3">
                    <img class="menu-image" src="https://images.unsplash.com/photo-1531891570158-e71b35a485bc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=928" alt="Menu Image 4">
                    <img class="menu-image" src="https://images.unsplash.com/photo-1620818480520-c4c6c9020195?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870" alt="Menu Image 5">
                    <img class="menu-image" src="https://plus.unsplash.com/premium_photo-1688497831081-836510928186?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687" alt="Menu Image 6">
                </div>
            </div>
            <div class="menu-footer">
                <div class="menu-copyright">© MENA NATH MEDIA, ${new Date().getFullYear()}</div>
                <div class="menu-social">
                    <a href="#" class="social-icon instagram">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                    </a>
                    <a href="#" class="social-icon linkedin">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                    </a>
                    <a href="#" class="social-icon twitter">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                        </svg>
                    </a>
                    <a href="#" class="social-icon facebook">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                    </a>
                    <a href="#" class="social-icon tiktok">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                        </svg>
                    </a>
                </div>
            </div>
        `;

        menuOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background-color: black;
            z-index: 3000;
            opacity: 0;
        `;

        document.body.appendChild(menuOverlay);

        // Add click handler to close button
        const closeButton = menuOverlay.querySelector('.menu-close');
        closeButton.addEventListener('click', toggleMenu);

        // Add hover effects to menu items
        const menuItems = menuOverlay.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                // Fade out all other items
                menuItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        gsap.to(otherItem, {
                            opacity: 0.3,
                            duration: 0.4,
                            ease: "power2.out"
                        });
                    }
                });
            });

            item.addEventListener('mouseleave', () => {
                // Restore all items to full opacity
                menuItems.forEach(otherItem => {
                    gsap.to(otherItem, {
                        opacity: 1,
                        duration: 0.4,
                        ease: "power2.out"
                    });
                });
            });
        });

        // Add hover effects to social icons
        const socialIcons = menuOverlay.querySelectorAll('.social-icon');
        socialIcons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                // Fade out all other social icons
                socialIcons.forEach(otherIcon => {
                    if (otherIcon !== icon) {
                        gsap.to(otherIcon, {
                            opacity: 0.3,
                            duration: 0.1,
                            ease: "power2.out"
                        });
                    }
                });
            });

            icon.addEventListener('mouseleave', () => {
                // Restore all social icons to full opacity
                socialIcons.forEach(otherIcon => {
                    gsap.to(otherIcon, {
                        opacity: 1,
                        duration: 0.1,
                        ease: "power2.out"
                    });
                });
            });
        });

        // Start image transition animation
        startImageTransition(menuOverlay);

        // Animate menu in
        gsap.to(menuOverlay, {
            opacity: 1,
            duration: 0.5,
            ease: "power2.inOut"
        });

        // Animate menu header elements
        gsap.from('.menu-logo', {
            opacity: 0,
            scale: 0.5,
            duration: 0.6,
            delay: 0.2,
            ease: "back.out(1.7)"
        });

        gsap.from('.menu-subtitle', {
            opacity: 0,
            y: -20,
            duration: 0.5,
            delay: 0.3,
            ease: "power2.out"
        });

        gsap.from('.menu-close', {
            opacity: 0,
            x: 20,
            duration: 0.5,
            delay: 0.3,
            ease: "power2.out"
        });

        // Animate menu content
        gsap.from('.menu-title', {
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: 0.4,
            ease: "power3.out"
        });

        gsap.from('.menu-image-container', {
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            delay: 0.6,
            ease: "back.out(1.7)"
        });

        gsap.from('.menu-footer > div', {
            opacity: 0,
            y: 20,
            duration: 0.6,
            delay: 0.8,
            stagger: 0.1,
            ease: "power2.out"
        });
    }

    // Function to create slide image element
    function createSlideImageElement(src, index) {
        const image = document.createElement('div');
        image.className = `slide-image slide-${index}`;
        const isLastImage = index === imageSequence.length - 1;

        // Use video for the last image (hero section), otherwise use image
        if (isLastImage) {
            image.innerHTML = `
                <video src="${src}" autoplay loop muted playsinline>
                    <source src="${src}" type="video/mp4">
                </video>
                <div class="video-overlay"></div>
            `;
        } else {
            image.innerHTML = `<img src="${src}" alt="Hero Image ${index + 1}">`;
        }

        // Set initial styles with 3rem spacing from edges
        // All images start from right as thin stack (20px width)
        const initialWidth = 20; // Thin stack width

        gsap.set(image, {
            position: "absolute",
            top: "3rem", // More spacing from top
            left: "50%",
            x: "50vw",
            width: "calc(100vw - 5rem)",
            height: "calc(100vh - 5rem)",
            zIndex: 1000 + index,
            opacity: 0,
            scaleX: initialWidth / (window.innerWidth - 96), // Start as 20px wide
            scaleY: 1,
            transformOrigin: "right center",
            perspective: "1000px",
            transformStyle: "preserve-3d",
            marginLeft: "calc(-50vw + 3rem)"
        });

        // Style the inner image or video
        if (isLastImage) {
            const video = image.querySelector('video');
            const overlay = image.querySelector('.video-overlay');

            video.style.cssText = `
                width: 100%;
                height: 100%;
                object-fit: cover;
            `;

            overlay.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.54);
                pointer-events: none;
            `;
        } else {
            const img = image.querySelector('img');
            img.style.cssText = `
                width: 100%;
                height: 100%;
                object-fit: cover;
            `;
        }

        return image;
    }

    // Function to handle image transitions in menu
    function startImageTransition(menuOverlay) {
        const images = menuOverlay.querySelectorAll('.menu-image');
        let currentIndex = 0;

        // Set initial state - all images stacked, only first visible
        gsap.set(images, {
            opacity: 1,
            y: 0,
            zIndex: function (index) { return images.length - index; } // Stack them with decreasing z-index
        });

        function transitionToNextImage() {
            const currentImage = images[currentIndex];
            const nextIndex = (currentIndex + 1) % images.length;
            const nextImage = images[nextIndex];

            // Create timeline for smooth swipe up effect
            const tl = gsap.timeline();

            // Swipe current image up and out (no scaling)
            tl.to(currentImage, {
                y: -400, // Move up and out of container
                duration: 1.0,
                ease: "power1.inOut"
            })
                // Simultaneously swipe next image up from bottom with liquid scaling
                .fromTo(nextImage, {
                    y: 400, // Start from below the container
                    scale: 1.2 // Start larger for liquid effect
                }, {
                    y: 0, // Move to normal position
                    scale: 1, // Scale to normal size
                    duration: 1.0,
                    ease: "power1.inOut"
                }, "-=1.0") // Start at the same time
                // Add continuous liquid-like breathing effect after reveal
                .to(nextImage, {
                    scale: 1.05, // Slight scale up
                    duration: 0.3,
                    ease: "power2.out",
                    yoyo: true,
                    repeat: 1
                }, "+=0.2"); // Start after main transition

            currentIndex = nextIndex;
        }

        // Start the transition loop
        const intervalId = setInterval(transitionToNextImage, 6000);

        // Store interval ID on menu overlay for cleanup
        menuOverlay.imageTransitionInterval = intervalId;
    }

    // Horizontal scroll functionality for services section
    const horizontalSection = document.querySelector('.horizontal-section');
    const cardsContainer = document.querySelector('.cards-container');

    if (horizontalSection && cardsContainer) {
        window.addEventListener('scroll', () => {
            const horizontalScrollStart = horizontalSection.offsetTop;
            const scrolled = window.pageYOffset - horizontalScrollStart;
            const maxScroll = cardsContainer.scrollWidth - window.innerWidth;

            if (scrolled >= 0 && scrolled <= maxScroll) {
                const percentageScrolled = Math.min(scrolled, maxScroll);
                cardsContainer.style.transform = `translateX(-${percentageScrolled}px)`;
            }
        });
    }

    // Add hover effects to services social icons (similar to menu)
    const servicesSocialIcons = document.querySelectorAll('.services-social-icons .social-icon');
    if (servicesSocialIcons.length > 0) {
        servicesSocialIcons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                // Fade out all other social icons
                servicesSocialIcons.forEach(otherIcon => {
                    if (otherIcon !== icon) {
                        gsap.to(otherIcon, {
                            opacity: 0.3,
                            duration: 0.1,
                            ease: "power2.out"
                        });
                    }
                });
            });

            icon.addEventListener('mouseleave', () => {
                // Restore all social icons to full opacity
                servicesSocialIcons.forEach(otherIcon => {
                    gsap.to(otherIcon, {
                        opacity: 1,
                        duration: 0.1,
                        ease: "power2.out"
                    });
                });
            });
        });
    }

    // News1207 Cards Animation
    const cards = document.querySelectorAll('.news1207-card');
    const animationDelay = 3500; // 3.5s delay between cards

    function resetCards() {
        cards.forEach(card => {
            card.classList.remove('news1207-active');
        });
    }

    function animateCards() {
        resetCards();

        // Show all cards initially
        cards.forEach(card => {
            card.classList.add('news1207-active');
        });

        // After 5 seconds, start removing cards from back to front
        setTimeout(() => {
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.remove('news1207-active');
                }, (cards.length - 1 - index) * animationDelay); // Reverse order
            });

            // Reset and start over after all cards are hidden
            setTimeout(() => {
                animateCards();
            }, cards.length * animationDelay - 2500); // Add extra delay before restarting
        }, 5000);
    }

    // Start animation when News1207 section is in view
    if (cards.length > 0) {
        const news1207Section = document.querySelector('.news1207');
        if (news1207Section) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCards();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });

            observer.observe(news1207Section);
        }
    }

    // Testimonials rotation (from old site, cleaned up)
    const testimonialContainer = document.getElementById('testimonial');
    if (testimonialContainer) {
        const testimonials = [
            {
                text: '“Working with Mena Nath Media completely transformed our brand presence online.”',
                img: 'https://images.pexels.com/photos/4027606/pexels-photo-4027606.jpeg?auto=compress&cs=tinysrgb&w=800',
                name: 'Adanna Okafor',
                role: 'Brand Manager',
            },
            {
                text: '“Their team understands the Nigerian market deeply and delivers results that move the needle.”',
                img: 'https://images.pexels.com/photos/8173257/pexels-photo-8173257.jpeg?auto=compress&cs=tinysrgb&w=800',
                name: 'Tunde Adebayo',
                role: 'Marketing Director',
            },
            {
                text: '“From strategy to execution, they made every campaign feel intentional and premium.”',
                img: 'https://images.pexels.com/photos/34670704/pexels-photo-34670704.jpeg?auto=compress&cs=tinysrgb&w=800',
                name: 'Zainab Bello',
                role: 'Creative Lead',
            },
            {
                text: '“Our product launches now feel like curated experiences, not just campaigns.”',
                img: 'https://images.pexels.com/photos/33222698/pexels-photo-33222698.jpeg?auto=compress&cs=tinysrgb&w=800',
                name: 'Chinedu Nwosu',
                role: 'Product Manager',
            },
            {
                text: '“They helped us tell our story in a way that truly resonates with young Nigerians.”',
                img: 'https://images.pexels.com/photos/1139243/pexels-photo-1139243.jpeg?auto=compress&cs=tinysrgb&w=800',
                name: 'Kemi Balogun',
                role: 'Brand Strategist',
            },
            {
                text: '“Professional, creative, and always on time—Mena Nath Media is our go-to partner.”',
                img: 'https://images.pexels.com/photos/27898221/pexels-photo-27898221.jpeg?auto=compress&cs=tinysrgb&w=800',
                name: 'Ibrahim Lawal',
                role: 'Agency Partner',
            },
        ];

        let currentIndexTes = 0;

        const renderTestimonial = (t, index) => {
            const quoteEl = testimonialContainer.querySelector('.testimonial-quote');
            const imgEl = testimonialContainer.querySelector('.ts-img');
            const nameEl = testimonialContainer.querySelector('.testimonial-name');
            const roleEl = testimonialContainer.querySelector('.testimonial-role');
            const indexEl = document.getElementById('testimonialIndex');

            if (quoteEl) quoteEl.textContent = t.text;
            if (imgEl) imgEl.src = t.img;
            if (nameEl) nameEl.textContent = t.name;
            if (roleEl) roleEl.textContent = t.role || '';
            if (indexEl) indexEl.textContent = `${index + 1}/${testimonials.length}`;
        };

        // Initial state
        renderTestimonial(testimonials[currentIndexTes], currentIndexTes);
        testimonialContainer.classList.add('fade-in');

        function goToTestimonial(newIndex) {
            testimonialContainer.classList.remove('fade-in');
            testimonialContainer.classList.add('fade-out');

            setTimeout(() => {
                currentIndexTes = (newIndex + testimonials.length) % testimonials.length;
                renderTestimonial(testimonials[currentIndexTes], currentIndexTes);

                testimonialContainer.classList.remove('fade-out');
                testimonialContainer.classList.add('fade-in');
            }, 300);
        }

        const prevBtn = document.getElementById('testimonialPrev');
        const nextBtn = document.getElementById('testimonialNext');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                goToTestimonial(currentIndexTes - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                goToTestimonial(currentIndexTes + 1);
            });
        }
    }

    // After full page load, wait 5 seconds, then reveal hero/nav and enable scrolling
    window.addEventListener('load', function () {
        setTimeout(function () {
            document.body.classList.add('hero-revealed');
            document.body.style.overflowY = 'auto';
        }, 1000);
    });

});
