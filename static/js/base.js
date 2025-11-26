// static/js/base.js

// Header scroll effect
window.addEventListener('scroll', function () {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Menu mobile toggle
document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function () {
            navLinks.classList.toggle('active');
        });

        // Fechar menu ao clicar em um link (mobile)
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', function () {
                navLinks.classList.remove('active');
            });
        });
    }
});

// Smooth scroll para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});



// base.js - Scroll suave e funcionalidades gerais
document.addEventListener('DOMContentLoaded', function () {
    // Menu mobile toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function () {
            navLinks.classList.toggle('active');
        });
    }

    // Header scroll effect
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Smooth scroll para todas as âncoras
    function smoothScrollTo(targetId) {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            const headerHeight = header ? header.offsetHeight : 80;
            const targetPosition = targetElement.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    // ===== NAVIGATION ACTIVE LINK FUNCTIONALITY =====
    function setActiveNavLink() {
        const navLinks = document.querySelectorAll('.nav-links a');
        const currentPath = window.location.pathname;
        const currentHash = window.location.hash;

        // Remove active class from all links first
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Check each link to see if it should be active
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');

            // Case 1: Exact URL match (for pages like Política de Privacidade)
            if (window.location.href === link.href) {
                link.classList.add('active');
                return;
            }

            // Case 2: Home page with anchors
            if (linkHref.includes('/#') && currentPath === '/') {
                const linkHash = linkHref.split('#')[1];

                // If no hash in URL and this is the #inicio link
                if (!currentHash && linkHash === 'inicio') {
                    link.classList.add('active');
                }
                // If has hash and matches this link
                else if (currentHash && currentHash === '#' + linkHash) {
                    link.classList.add('active');
                }
            }

            // Case 3: Other pages (Dicas, Sobre)
            if ((linkHref.includes('/dicas/') && currentPath.includes('/dicas/')) ||
                (linkHref.includes('/sobre/') && currentPath.includes('/sobre/'))) {
                link.classList.add('active');
            }
        });
    }

    // Initialize active links
    setActiveNavLink();

    // Update active links when hash changes
    window.addEventListener('hashchange', setActiveNavLink);

    // Also update when scrolling to sections (optional enhancement)
    function updateActiveOnScroll() {
        const sections = document.querySelectorAll('section[id], div[id]');
        const navLinks = document.querySelectorAll('.nav-links a[href*="#"]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').includes('#' + sectionId)) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Optional: Uncomment if you want active links to update while scrolling
    // window.addEventListener('scroll', updateActiveOnScroll);

    // Trata cliques em links com âncoras
    document.addEventListener('click', function (e) {
        if (e.target.matches('a[href*="#"]') && !e.target.matches('a[href^="#"]')) {
            const href = e.target.getAttribute('href');
            const urlParts = href.split('#');

            if (urlParts.length === 2 && window.location.pathname === urlParts[0]) {
                e.preventDefault();
                smoothScrollTo(urlParts[1]);

                // Update active link after click
                setTimeout(setActiveNavLink, 100);
            }
        }
    });

    // Trata âncoras na URL ao carregar a página
    if (window.location.hash) {
        const targetId = window.location.hash.substring(1);
        setTimeout(() => {
            smoothScrollTo(targetId);
            // Update active link after scroll
            setTimeout(setActiveNavLink, 200);
        }, 500);
    }

    // Fecha menu mobile ao clicar em um link
    const navLinksAll = document.querySelectorAll('.nav-links a');
    navLinksAll.forEach(link => {
        link.addEventListener('click', function () {
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }

            // Update active link immediately on click
            setTimeout(setActiveNavLink, 50);
        });
    });

    // Also update active links when page loads completely
    window.addEventListener('load', setActiveNavLink);
});