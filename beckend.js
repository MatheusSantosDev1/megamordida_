 // Mobile menu toggle
        const menuToggle = document.getElementById('menu-toggle');
        const mainNav = document.getElementById('main-nav');
        
        if (menuToggle && mainNav) {
            menuToggle.addEventListener('click', function() {
                mainNav.classList.toggle('active');
                // Alterna o ícone entre barras e X
                const icon = this.querySelector('i');
                if (icon.classList.contains('fa-bars')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
            
            // Close mobile menu when clicking on a link
            const navLinks = document.querySelectorAll('#main-nav a');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    mainNav.classList.remove('active');
                    // Volta o ícone para barras
                    const icon = menuToggle.querySelector('i');
                    if (icon.classList.contains('fa-times')) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                });
            });
        }
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                if(this.getAttribute('href') === '#') return;
                
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Order button alert
        const orderButtons = document.querySelectorAll('a[href="#pedido"]');
        orderButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                if(this.getAttribute('href') === '#pedido') {
                    e.preventDefault();
                    alert('Para fazer seu pedido:\n\nLigue para (11) 9999-8888\nOu envie mensagem no WhatsApp: (11) 9999-7777\n\nEstamos prontos para atender você!');
                    
                    const targetElement = document.getElementById('pedido');
                    if(targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
        
        // Carousel functionality
        const slides = document.querySelectorAll('.carousel-slide');
        const indicators = document.querySelectorAll('.indicator');
        const prevButton = document.getElementById('prev-slide');
        const nextButton = document.getElementById('next-slide');
        let currentSlide = 0;
        let slideInterval;
        
        // Function to show a specific slide
        function showSlide(index) {
            // Remove active class from all slides and indicators
            slides.forEach(slide => slide.classList.remove('active'));
            indicators.forEach(indicator => indicator.classList.remove('active'));
            
            // Adjust index if out of bounds
            if (index >= slides.length) currentSlide = 0;
            else if (index < 0) currentSlide = slides.length - 1;
            else currentSlide = index;
            
            // Add active class to current slide and indicator
            slides[currentSlide].classList.add('active');
            indicators[currentSlide].classList.add('active');
        }
        
        // Function to go to next slide
        function nextSlide() {
            showSlide(currentSlide + 1);
        }
        
        // Function to go to previous slide
        function prevSlide() {
            showSlide(currentSlide - 1);
        }
        
        // Start automatic sliding
        function startCarousel() {
            slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
        }
        
        // Stop automatic sliding
        function stopCarousel() {
            clearInterval(slideInterval);
        }
        
        // Event listeners for carousel controls
        prevButton.addEventListener('click', () => {
            prevSlide();
            stopCarousel();
            startCarousel();
        });
        
        nextButton.addEventListener('click', () => {
            nextSlide();
            stopCarousel();
            startCarousel();
        });
        
        // Event listeners for indicators
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                showSlide(index);
                stopCarousel();
                startCarousel();
            });
        });
        
        // Pause carousel on hover
        const carousel = document.querySelector('.hero-carousel');
        carousel.addEventListener('mouseenter', stopCarousel);
        carousel.addEventListener('mouseleave', startCarousel);
        
        // Initialize carousel
        showSlide(0);
        startCarousel();
        
        // Function to change logo image
        function changeLogoImage(imageUrl) {
            const logoImage = document.getElementById('logo-image');
            const footerLogoImage = document.querySelector('.footer-logo-img img');
            
            if (imageUrl) {
                logoImage.src = imageUrl;
                footerLogoImage.src = imageUrl;
            }
        }
        
        // Example of how to change the logo (you can call this function with your logo URL)
        // changeLogoImage('https://exemplo.com/sua-logo.png');