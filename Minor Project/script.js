document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeBtn = document.querySelector('.close-menu');
    const mobileLinks = document.querySelectorAll('.mobile-links a');

    function toggleMenu() {
        mobileMenu.classList.toggle('active');
    }

    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', toggleMenu);
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(11, 13, 23, 0.95)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(11, 13, 23, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    window.handleFormSubmit = function(event) {
        event.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if(name && email && message) {
            alert(`Namaste ${name}! \n\nThank you for reaching out. I have received your message and will get back to you shortly at ${email}.`);
            event.target.reset();
        } else {
            alert('Please fill in all fields.');
        }
    };

    const observerOptions = {
        threshold: 0.2 
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.section-title, .hero-text, .hero-image, .about-text, .education-card, .skill-card, .project-card, .contact-form');
    
    const style = document.createElement('style');
    style.innerHTML = `
        .in-view {
            animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .section-title, .about-text, .education-card, .skill-card, .project-card, .contact-form {
            opacity: 0;
            transform: translateY(20px);
        }
    `;
    document.head.appendChild(style);

    sections.forEach(section => {
        observer.observe(section);
    });
});
