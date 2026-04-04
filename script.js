const btn = document.getElementById('button');
const sectionAll = document.querySelectorAll('section[id]');
const flagsElement = document.getElementById('flags');
const textsToChange = document.querySelectorAll('[data-section]');

/* ===== Loader ===== */
window.addEventListener('load', () => {
    const contenedorLoader = document.querySelector('.container--loader');
    contenedorLoader.style.opacity = 0;
    contenedorLoader.style.visibility = 'hidden';
});

/* ===== Header ===== */
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.classList.toggle('abajo', window.scrollY > 0);
});

/* ===== Botón Menú ===== */
btn.addEventListener('click', function() {
    this.classList.toggle('active');
    this.classList.toggle('not-active');
    document.querySelector('.nav_menu').classList.toggle('active');
    document.querySelector('.nav_menu').classList.toggle('not-active');
});

/* ===== Cambio de idioma ===== */
let currentLanguage = 'es'; // Idioma por defecto
let languageData = {}; // Almacenar datos de idioma cargados

const changeLanguage = async (language) => {
    try {
        const requestJson = await fetch(`./languages/${language}.json`);
        const texts = await requestJson.json();
        currentLanguage = language;
        languageData[language] = texts; // Guardar los textos cargados

        // Actualizar textos estáticos
        textsToChange.forEach(element => {
            const section = element.dataset.section;
            const value = element.dataset.value;
            
            if (texts[section] && texts[section][value]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = texts[section][value];
                } else {
                    element.textContent = texts[section][value];
                }
            }
        });

        // Actualizar botones de proyectos
        updateProjectButtons(texts);
        
    } catch (error) {
        console.error('Error loading language file:', error);
    }
};

// Función para actualizar botones de proyectos
function updateProjectButtons(texts) {
    if (!texts?.proyectos?.buttons) return;

    document.querySelectorAll('.cards--proyectos').forEach((card) => {
        const institutional = card.classList.contains('cards--proyectos--institutional');
        const imgSpan = card.querySelector('.btn_viewImage span');
        const repoSpan = card.querySelector('.btn_repo span');
        if (!imgSpan || !repoSpan) return;
        if (institutional) {
            if (texts.proyectos.view_image_blocked) {
                imgSpan.textContent = texts.proyectos.view_image_blocked;
            }
            if (texts.proyectos.view_repo_blocked) {
                repoSpan.textContent = texts.proyectos.view_repo_blocked;
            }
        } else {
            imgSpan.textContent = texts.proyectos.buttons.view_image;
            repoSpan.textContent = texts.proyectos.buttons.view_repo;
        }
    });

    // Botones Ver más/menos
    document.querySelectorAll('.view-more-btn').forEach(btn => {
        const span = btn.querySelector('span');
        if (span) {
            const isExpanded = btn.classList.contains('expanded');
            span.dataset.section = "proyectos";
            span.dataset.value = isExpanded ? "buttons.view_less" : "buttons.view_more";
            span.textContent = isExpanded 
                ? texts.proyectos.buttons.view_less 
                : texts.proyectos.buttons.view_more;
        }
    });
}

// Inicializar botones Ver más/menos
function initViewMoreButtons() {
    document.querySelectorAll('.container_textCard--proyectos p').forEach(parrafo => {
        // Solo si el texto es largo (más de 4 líneas aprox)
        if (parrafo.scrollHeight > parrafo.clientHeight * 1.2) {
            // Verificar si el botón ya existe
            const existingBtn = parrafo.nextElementSibling;
            if (existingBtn && existingBtn.classList.contains('view-more-btn')) {
                return;
            }

            // Crear botón nuevo
            const boton = document.createElement('button');
            boton.className = 'view-more-btn';
            
            // Texto del botón
            const textSpan = document.createElement('span');
            textSpan.dataset.section = "proyectos";
            textSpan.dataset.value = "buttons.view_more";
            textSpan.textContent = "Ver más";
            
            // Icono flecha
            const icon = document.createElement('i');
            icon.className = 'fas fa-chevron-down';
            
            boton.appendChild(textSpan);
            boton.appendChild(icon);
            
            // Evento click
            boton.addEventListener('click', (e) => {
                e.preventDefault();
                const parrafo = e.currentTarget.previousElementSibling;
                parrafo.classList.toggle('expanded');
                e.currentTarget.classList.toggle('expanded');
                
                // Actualizar texto e icono
                const isExpanded = parrafo.classList.contains('expanded');
                textSpan.dataset.value = isExpanded ? "buttons.view_less" : "buttons.view_more";
                icon.className = isExpanded ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
                
                // Actualizar traducción
                if (languageData[currentLanguage]) {
                    textSpan.textContent = isExpanded 
                        ? languageData[currentLanguage].proyectos.buttons.view_less 
                        : languageData[currentLanguage].proyectos.buttons.view_more;
                }
            });
            
            // Insertar botón después del párrafo
            parrafo.parentNode.insertBefore(boton, parrafo.nextSibling);
        }
    });
}

/* ===== Navegación por secciones ===== */
window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sectionAll.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`nav a[href*=${sectionId}]`);

        if (scrollY > sectionTop && scrollY < sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
});

/* ===== Botón ir arriba ===== */
window.addEventListener('scroll', () => {
    const goTopBtn = document.querySelector('.go-top-container');
    if (document.documentElement.scrollTop > 100) {
        goTopBtn.classList.add('show');
    } else {
        goTopBtn.classList.remove('show');
    }
});

document.querySelector('.go-top-container').addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* ===== Slider ===== */
function initSlider() {
    let currentIndex = 0;
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const staircaseImages = document.querySelectorAll(".staircase-images img");
    const slider = document.querySelector(".slider");

    function updateActiveImage(index) {
        staircaseImages.forEach(img => img.classList.remove("active"));
        if (staircaseImages[index]) {
            staircaseImages[index].classList.add("active");
        }
    }

    function goToSlide(index) {
        currentIndex = (index < 0) ? slides.length - 1 : 
                     (index >= slides.length) ? 0 : index;

        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
        updateActiveImage(currentIndex);
        
        dots.forEach(dot => dot.classList.remove("active"));
        dots[currentIndex]?.classList.add("active");
    }

    function moveSlide(step) {
        goToSlide(currentIndex + step);
    }

    // Event listeners
    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => goToSlide(index));
    });

    document.querySelector(".prev")?.addEventListener("click", () => moveSlide(-1));
    document.querySelector(".next")?.addEventListener("click", () => moveSlide(1));

    // Iniciar
    goToSlide(0);
    setInterval(() => moveSlide(1), 3000);
}

function initImageModal() {
    window.addEventListener('click', (event) => {
        if (event.target === document.getElementById('modal')) {
            closeModal();
        }
    });
    document.querySelector('.close-btn')?.addEventListener('click', closeModal);
}

/* ===== Animaciones ===== */
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.cards--proyectos').forEach(card => {
        if (card.closest('.proyectos-carousel')) return;
        observer.observe(card);
    });
}

function initProjectsCarousel() {
    const track = document.getElementById('proyectos-carousel-track');
    const wrap = document.getElementById('proyectos-carousel');
    if (!track || !wrap) return;

    const originals = [...track.querySelectorAll('.cards--proyectos')];
    originals.forEach((card) => {
        card.classList.add('appear');
        card.style.opacity = '1';
    });

    originals.forEach((card) => {
        track.appendChild(card.cloneNode(true));
    });

    wrap.addEventListener('mouseenter', () => wrap.classList.add('is-paused'));
    wrap.addEventListener('mouseleave', () => wrap.classList.remove('is-paused'));
    wrap.addEventListener('focusin', () => wrap.classList.add('is-paused'));
    wrap.addEventListener('focusout', (e) => {
        if (!wrap.contains(e.relatedTarget)) wrap.classList.remove('is-paused');
    });
}

function initSectionBubbles() {
    document.querySelectorAll('.section-bubbles').forEach((container) => {
        let n = 15;
        if (container.classList.contains('section-bubbles--contact')) n = 19;
        else if (container.classList.contains('section-bubbles--deep')) n = 23;
        for (let i = 0; i < n; i += 1) {
            const b = document.createElement('span');
            b.className = 'ambient-bubble';
            b.style.setProperty('--bx', `${8 + Math.random() * 84}%`);
            b.style.setProperty('--bs', `${0.35 + Math.random() * 1.1}`);
            b.style.setProperty('--bd', `${22 + Math.random() * 28}s`);
            b.style.setProperty('--bdelay', `${-Math.random() * 50}s`);
            container.appendChild(b);
        }
    });
}

function initContactReveal() {
    const el = document.getElementById('contacto');
    if (!el) return;
    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) el.classList.add('is-visible');
            });
        },
        { threshold: 0.15 }
    );
    io.observe(el);
}

/* ===== Inicialización ===== */
document.addEventListener('DOMContentLoaded', async () => {
    await changeLanguage('es');

    initSectionBubbles();
    initSlider();
    initImageModal();
    initProjectsCarousel();
    initAnimations();
    initViewMoreButtons();
    initContactReveal();

    flagsElement.addEventListener('click', (e) => {
        const language = e.target.parentElement.dataset.language;
        if (language) changeLanguage(language);
    });
});

function openModalSrc(src) {
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    if (modal && modalImg && src) {
        modal.style.display = 'block';
        modalImg.src = src;
        document.body.style.overflow = 'hidden';
    }
}

function openModalFromCard(btn) {
    const card = btn.closest('.cards--proyectos');
    if (card?.classList.contains('cards--proyectos--institutional')) return;
    const img = card?.querySelector('.project-card__image');
    if (img?.src) openModalSrc(img.src);
}

function openModal(imgId) {
    const el = document.getElementById(imgId);
    if (el?.src) openModalSrc(el.src);
}

function closeModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = 'auto'; // Restaurar scroll
    }
}

