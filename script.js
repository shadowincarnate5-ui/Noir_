/* ============================================
   NOIR COFFEE
   Interactions & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // Elements
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const form = document.getElementById('newsletterForm');

    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Navbar shadow on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    }, { passive: true });

    // Newsletter form
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input');
            const btn = form.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'Subscribed!';
            btn.style.background = '#059669';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                input.value = '';
            }, 2000);
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = navbar.offsetHeight;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // Scroll reveal animation
    const revealElements = document.querySelectorAll('.section-header, .about-grid, .menu-hero, .menu-group, .visit-grid, .contact-img, .newsletter, .socials');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'opacity 0.7s ease-out, transform 0.7s ease-out';
        revealObserver.observe(el);
    });

    // Image hover parallax effect
    document.querySelectorAll('.about-img-wrapper, .visit-img-wrapper, .menu-hero, .pastry-img, .contact-img').forEach(wrapper => {
        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            const img = wrapper.querySelector('img');
            if (img) {
                img.style.transform = `scale(1.05) translate(${x * 8}px, ${y * 8}px)`;
            }
        });
        wrapper.addEventListener('mouseleave', (e) => {
            const img = wrapper.querySelector('img');
            if (img) {
                img.style.transform = '';
            }
        });
    });

    // Console greeting
    console.log('%c Noir Coffee ', 'background: #b45309; color: #f5f5f4; font-size: 14px; padding: 6px 12px; border-radius: 6px;');
    console.log('%c Brewed with intention. ', 'color: #78716c; font-size: 11px;');
});
