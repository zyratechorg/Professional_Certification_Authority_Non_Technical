document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Switcher (Dark Mode)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if(themeToggleBtn) themeToggleBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'; // Sun icon
    }

    if(themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (isDark) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                themeToggleBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'; // Moon icon
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'; // Sun icon
            }
        });
    }

    // 2. RTL Toggle
    const rtlToggleBtn = document.getElementById('rtl-toggle');
    const currentDir = localStorage.getItem('dir') || 'ltr';
    
    if (currentDir === 'rtl') {
        document.documentElement.setAttribute('dir', 'rtl');
    }

    if(rtlToggleBtn) {
        rtlToggleBtn.addEventListener('click', () => {
            const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
            if (isRtl) {
                document.documentElement.setAttribute('dir', 'ltr');
                localStorage.setItem('dir', 'ltr');
            } else {
                document.documentElement.setAttribute('dir', 'rtl');
                localStorage.setItem('dir', 'rtl');
            }
        });
    }

    // 3. Sticky Navbar
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 4. Hamburger Menu and Responsive Actions
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.getElementById('nav-links');
    const navActions = document.querySelector('.nav-actions');

    const moveNavActions = () => {
        const themeBtn = document.getElementById('theme-toggle');
        const rtlBtn = document.getElementById('rtl-toggle');
        const loginBtn = document.querySelector('.nav-actions .btn-primary') || document.querySelector('#nav-links .btn-primary');
        
        if (window.innerWidth <= 1024) {
            if (themeBtn && navLinks && themeBtn.parentElement !== navLinks) navLinks.appendChild(themeBtn);
            if (rtlBtn && navLinks && rtlBtn.parentElement !== navLinks) navLinks.appendChild(rtlBtn);
            if (loginBtn && navLinks && loginBtn.parentElement !== navLinks) {
                loginBtn.style.margin = '0';
                navLinks.appendChild(loginBtn);
            }
        } else {
            if (themeBtn && navActions && hamburgerBtn && themeBtn.parentElement !== navActions) navActions.insertBefore(themeBtn, hamburgerBtn);
            if (rtlBtn && navActions && hamburgerBtn && rtlBtn.parentElement !== navActions) navActions.insertBefore(rtlBtn, hamburgerBtn);
            if (loginBtn && navActions && hamburgerBtn && loginBtn.parentElement !== navActions) {
                loginBtn.style.marginLeft = '0.5rem';
                navActions.insertBefore(loginBtn, hamburgerBtn);
            }
        }
    };
    
    window.addEventListener('resize', moveNavActions);
    moveNavActions();

    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburgerBtn.classList.toggle('active');
        });
    }

    // 5. Scroll Reveal
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;
        
        revealElements.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // 6. Accordion
    const accordions = document.querySelectorAll('.accordion-item');
    accordions.forEach(acc => {
        const header = acc.querySelector('.accordion-header');
        if(header) {
            header.addEventListener('click', () => {
                const isActive = acc.classList.contains('active');
                
                // Close all
                accordions.forEach(a => {
                    a.classList.remove('active');
                    a.querySelector('.accordion-content').style.maxHeight = null;
                });

                // Open clicked
                if (!isActive) {
                    acc.classList.add('active');
                    const content = acc.querySelector('.accordion-content');
                    content.style.maxHeight = content.scrollHeight + "px";
                }
            });
        }
    });

    // 7. Counter Animation
    const counters = document.querySelectorAll('.counter');
    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCounter = () => {
                const targetStr = counter.getAttribute('data-target');
                const target = parseInt(targetStr.replace(/[^0-9]/g, '')) || 0;
                const suffix = targetStr.replace(/[0-9]/g, '');
                const c = parseInt(counter.innerText.replace(/[^0-9]/g, '')) || 0;
                const increment = target / 200;

                if (c < target) {
                    counter.innerText = `${Math.ceil(c + increment)}${suffix}`;
                    setTimeout(updateCounter, 10);
                } else {
                    counter.innerText = targetStr;
                }
            };
            updateCounter();
        });
    };
    
    // Create an intersection observer for counters
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    if(counters.length > 0) {
        // Observe a parent container or first counter
        counterObserver.observe(counters[0].parentElement);
    }

    // 8. Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
