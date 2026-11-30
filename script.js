document.addEventListener('DOMContentLoaded', () => {
    /* ================= 1. HEADER DINÁMICO AL HACER SCROLL ================= */
    const header = document.getElementById('header');

    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll();

    /* ================= 2. MENÚ RESPONSIVO MÓVIL ================= */
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('ph-list');
        icon.classList.toggle('ph-x');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            const icon = menuToggle.querySelector('i');
            icon.classList.add('ph-list');
            icon.classList.remove('ph-x');
        });
    });

    /* ================= 3. RESALTADO DE SECCIÓN ACTIVA EN NAV ================= */
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 130;
            const sectionId = current.getAttribute('id');
            const navItem = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (navItem) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navItem.classList.add('active');
                } else {
                    navItem.classList.remove('active');
                }
            }
        });
    });

    /* ================= 4. FILTRO DE GALERÍA DE PROYECTOS ================= */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    /* ================= 5. LIGHTBOX PARA AMPLIAR PROYECTOS ================= */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCat = document.getElementById('lightbox-cat');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const lightboxClose = document.getElementById('lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img').src;
            const cat = item.querySelector('.gallery-cat').textContent;
            const title = item.querySelector('h3').textContent;
            const desc = item.querySelector('p').textContent;

            lightboxImg.src = img;
            lightboxCat.textContent = cat;
            lightboxTitle.textContent = title;
            lightboxDesc.textContent = desc;

            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
    });

    /* ================= 6. ESTIMADOR DE SUPERFICIE EN COTIZADOR ================= */
    const areaRange = document.getElementById('area-range');
    const areaValue = document.getElementById('area-value');
    const timeEstimate = document.getElementById('time-estimate');

    if (areaRange) {
        areaRange.addEventListener('input', () => {
            const m2 = parseInt(areaRange.value, 10);
            areaValue.textContent = `${m2} m²`;

            if (m2 <= 80) {
                timeEstimate.textContent = '2 a 3 semanas';
            } else if (m2 <= 250) {
                timeEstimate.textContent = '3 a 5 semanas';
            } else if (m2 <= 550) {
                timeEstimate.textContent = '5 a 8 semanas';
            } else {
                timeEstimate.textContent = '8 a 12 semanas';
            }
        });
    }

    /* ================= 7. FORMULARIO DE COTIZACIÓN (ENVÍO MAILTO) ================= */
    const quoteForm = document.getElementById('quote-form');
    const formFeedback = document.getElementById('form-feedback');

    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nombre = document.getElementById('nombre').value.trim();
            const empresa = document.getElementById('empresa').value.trim() || 'No especificada';
            const email = document.getElementById('email').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const tipoEspacio = document.getElementById('tipo-espacio').value;
            const ubicacion = document.getElementById('ubicacion').value.trim();
            const area = areaRange ? `${areaRange.value} m²` : 'No especificada';
            const mensaje = document.getElementById('mensaje').value.trim();

            const destinatario = 'cotaceroarquitectos0@gmail.com';
            const asunto = encodeURIComponent(`Cotización ${tipoEspacio} - ${nombre} (${empresa})`);
            const cuerpo = encodeURIComponent(
                `Hola equipo de Trazzo Arquitectos,\n\n` +
                `Solicito información y cotización para el siguiente proyecto:\n\n` +
                `• Nombre: ${nombre}\n` +
                `• Empresa / Marca: ${empresa}\n` +
                `• Correo: ${email}\n` +
                `• Teléfono: ${telefono}\n` +
                `• Tipo de espacio: ${tipoEspacio}\n` +
                `• Superficie aproximada: ${area}\n` +
                `• Ubicación: ${ubicacion}\n\n` +
                `Detalles operativos del proyecto:\n${mensaje}`
            );

            formFeedback.textContent = `¡Gracias, ${nombre}! Abriendo tu cliente de correo para enviar la solicitud a Trazzo Arquitectos...`;
            window.location.href = `mailto:${destinatario}?subject=${asunto}&body=${cuerpo}`;
            quoteForm.reset();
        });
    }

    /* ================= 8. ANIMACIONES DE APARICIÓN AL HACER SCROLL ================= */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ================= 9. AÑO ACTUAL EN FOOTER ================= */
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});