/* ============================================
   LA GRECA - JavaScript Principal
   Funcionalidad del carrito, formulario y interacciones
   ============================================ */

// ========== VARIABLES GLOBALES ==========

// Array para almacenar el carrito
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Número de teléfono de WhatsApp (Cambiar por el número real)
const WHATSAPP_NUMBER = '573212215950';

// ========== INICIALIZACIÓN ==========

document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('loaded');
    inicializarNavbar();
    inicializarCarrito();
    inicializarFormulario();
    inicializarAOS();
    actualizarBadgeCarrito();
});

// ========== NAVBAR FUNCIONALIDAD ==========

function inicializarNavbar() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navLink = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');
    
    // Toggle del menú hamburger
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
    
    // Cerrar menú al hacer clic en un enlace
    navLink.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Efecto navbar al scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ========== CARRITO FUNCIONALIDAD ==========

function inicializarCarrito() {
    const carritoBtn = document.getElementById('carritoBtn');
    const carritoModal = document.getElementById('carritoModal');
    
    // Abrir carrito
    if (carritoBtn) {
        carritoBtn.addEventListener('click', abrirCarrito);
    }
    
    // Cerrar carrito al hacer clic fuera
    if (carritoModal) {
        carritoModal.addEventListener('click', (e) => {
            if (e.target === carritoModal) {
                cerrarCarrito();
            }
        });
    }
}

function abrirCarrito() {
    const carritoModal = document.getElementById('carritoModal');
    carritoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    actualizarCarritoUI();
}

function cerrarCarrito() {
    const carritoModal = document.getElementById('carritoModal');
    carritoModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

/**
 * Actualizar precio del producto según peso seleccionado
 * @param {HTMLElement} select - Select de peso
 */
function actualizarPrecioProducto(select) {
    const card = select.closest('.producto-card');
    const precioEl = card.querySelector('.producto-precio');
    const selectedOption = select.options[select.selectedIndex];
    const precio = parseInt(selectedOption.dataset.precio);
    precioEl.textContent = `$${precio.toLocaleString()} COP`;
    precioEl.dataset.precio = precio;
}

/**
 * Agregar producto al carrito desde el botón
 * @param {HTMLElement} button - Botón que disparó la función
 */
function agregarAlCarrito(button) {
    const card = button.closest('.producto-card');
    const cantidadInput = card.querySelector('.cantidad-input');
    const cantidad = parseInt(cantidadInput.value);
    const precioEl = card.querySelector('.producto-precio');
    const imagen = card.querySelector('.producto-imagen img').src;
    const nombreBase = card.querySelector('h3').textContent;
    
    let precio = parseInt(precioEl.dataset.precio);
    let nombre = nombreBase;
    
    // Agregar peso si existe selector
    const pesoSelect = card.querySelector('.peso-select');
    if (pesoSelect) {
        const selectedOption = pesoSelect.options[pesoSelect.selectedIndex];
        precio = parseInt(selectedOption.dataset.precio);
        nombre += ` - ${selectedOption.value}`;
    }
    
    // Agregar molido/grano si existe selector
    const molidoSelect = card.querySelector('.molido-select');
    if (molidoSelect) {
        nombre += ` (${molidoSelect.options[molidoSelect.selectedIndex].text})`;
    }
    
    // Buscar si el producto ya existe en el carrito
    const productoExistente = carrito.find(item => item.nombre === nombre);
    
    if (productoExistente) {
        productoExistente.cantidad += cantidad;
    } else {
        carrito.push({
            id: Date.now(),
            nombre,
            precio,
            imagen,
            cantidad
        });
    }
    
    // Guardar en localStorage
    guardarCarrito();
    
    // Actualizar UI
    actualizarBadgeCarrito();
    
    // Animación del botón
    button.style.backgroundColor = '#5eaa7d';
    button.innerHTML = '<i class="fas fa-check"></i> Agregado';
    
    setTimeout(() => {
        button.style.backgroundColor = '';
        button.innerHTML = '<i class="fas fa-shopping-cart"></i> Agregar al Carrito';
    }, 1500);
    
    // Resetear cantidad a 1
    cantidadInput.value = 1;
    
    // Mostrar notificación
    mostrarNotificacion('Producto agregado al carrito');
}

/**
 * Incrementar cantidad del producto
 */
function incrementarCantidad(button) {
    const input = button.parentElement.querySelector('.cantidad-input');
    input.value = parseInt(input.value) + 1;
}

/**
 * Decrementar cantidad del producto
 */
function decrementarCantidad(button) {
    const input = button.parentElement.querySelector('.cantidad-input');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

/**
 * Actualizar la UI del carrito
 */
function actualizarCarritoUI() {
    const carritoItems = document.getElementById('carritoItems');
    const carritoResumen = document.getElementById('carritoResumen');
    
    if (carrito.length === 0) {
        carritoItems.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío</p>';
        carritoResumen.style.display = 'none';
        return;
    }
    
    carritoResumen.style.display = 'block';
    
    let html = '';
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        html += `
            <div class="carrito-item">
                <div class="carrito-item-imagen">
                    <img src="${item.imagen}" alt="${item.nombre}">
                </div>
                <div class="carrito-item-content">
                    <div class="carrito-item-nombre">${item.nombre}</div>
                    <div class="carrito-item-precio">$${item.precio.toLocaleString()}</div>
                    <div class="carrito-item-acciones">
                        <div class="carrito-item-cantidad">
                            <button onclick="modificarCantidad(${item.id}, -1)">-</button>
                            <input type="number" value="${item.cantidad}" readonly>
                            <button onclick="modificarCantidad(${item.id}, 1)">+</button>
                        </div>
                        <button class="carrito-item-eliminar" onclick="eliminarDelCarrito(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    carritoItems.innerHTML = html;
    
    // Actualizar resumen
    actualizarResumenCarrito();
}

/**
 * Modificar cantidad de un producto en el carrito
 */
function modificarCantidad(id, cambio) {
    const item = carrito.find(item => item.id === id);
    if (item) {
        item.cantidad += cambio;
        if (item.cantidad <= 0) {
            eliminarDelCarrito(id);
        } else {
            guardarCarrito();
            actualizarCarritoUI();
        }
    }
}

/**
 * Eliminar un producto del carrito
 */
function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    guardarCarrito();
    actualizarBadgeCarrito();
    actualizarCarritoUI();
    mostrarNotificacion('Producto eliminado del carrito');
}

/**
 * Actualizar el badge del carrito
 */
function actualizarBadgeCarrito() {
    const badge = document.getElementById('cartBadge');
    const totalProductos = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    badge.textContent = totalProductos;
}

/**
 * Actualizar resumen del carrito (subtotal, envío, total)
 */
function actualizarResumenCarrito() {
    const subtotal = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const envio = subtotal > 50000 ? 0 : 5000; // Envío gratis por más de 50.000
    const total = subtotal + envio;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toLocaleString()}`;
    document.getElementById('envio').textContent = `$${envio.toLocaleString()}`;
    document.getElementById('total').textContent = `$${total.toLocaleString()}`;
}

/**
 * Guardar carrito en localStorage
 */
function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

/**
 * Finalizar pedido y redirigir a WhatsApp
 */
function finalizarPedido() {
    if (carrito.length === 0) {
        mostrarNotificacion('El carrito está vacío', 'error');
        return;
    }
    
    // Construir mensaje
    const subtotal = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const envio = subtotal > 50000 ? 0 : 5000;
    const total = subtotal + envio;
    
    let mensaje = '¡Hola La Greca! 👋 Quiero realizar el siguiente pedido:%0A%0A';
    
    carrito.forEach(item => {
        mensaje += `${item.nombre} x${item.cantidad} - $${(item.precio * item.cantidad).toLocaleString()}%0A`;
    });
    
    mensaje += `%0A📦 Subtotal: $${subtotal.toLocaleString()}%0A`;
    if (envio > 0) {
        mensaje += `🚚 Envío: $${envio.toLocaleString()}%0A`;
    }
    mensaje += `💰 Total: $${total.toLocaleString()}`;
    
    // Redirigir a WhatsApp
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`;
    window.open(url, '_blank');
    
    // Limpiar carrito después de finalizar
    setTimeout(() => {
        carrito = [];
        guardarCarrito();
        actualizarBadgeCarrito();
        cerrarCarrito();
        mostrarNotificacion('Pedido enviado a WhatsApp');
    }, 1000);
}

// ========== FORMULARIO DE CONTACTO ==========

function inicializarFormulario() {
    const form = document.getElementById('contactoForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            enviarFormulario();
        });
    }
}

/**
 * Enviar formulario de contacto a WhatsApp
 */
function enviarFormulario() {
    const nombre = document.getElementById('nombre').value;
    const telefono = document.getElementById('telefono').value;
    const producto = document.getElementById('producto').value;
    const mensaje = document.getElementById('mensaje').value;
    
    // Validar campos
    if (!nombre || !telefono || !producto || !mensaje) {
        mostrarNotificacion('Por favor completa todos los campos', 'error');
        return;
    }
    
    // Construir mensaje para WhatsApp
    let textoWhatsApp = `👤 Nombre: ${nombre}%0A`;
    textoWhatsApp += `📱 Teléfono: ${telefono}%0A`;
    textoWhatsApp += `📦 Producto: ${producto}%0A`;
    textoWhatsApp += `%0A💬 Mensaje:%0A${mensaje}`;
    
    // Redirigir a WhatsApp
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(textoWhatsApp)}`;
    window.open(url, '_blank');
    
    // Limpiar formulario
    document.getElementById('contactoForm').reset();
    mostrarNotificacion('Mensaje enviado a WhatsApp');
}

// ========== NOTIFICACIONES ==========

/**
 * Mostrar notificación temporal
 * @param {string} mensaje - Mensaje a mostrar
 * @param {string} tipo - Tipo: 'success', 'error', 'info'
 */
function mostrarNotificacion(mensaje, tipo = 'success') {
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion notificacion-${tipo}`;
    
    let icono = '✓';
    if (tipo === 'error') icono = '✕';
    if (tipo === 'info') icono = 'ⓘ';
    
    notificacion.innerHTML = `${icono} ${mensaje}`;
    
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${tipo === 'error' ? '#c75450' : tipo === 'info' ? '#3498db' : '#5eaa7d'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notificacion.remove(), 300);
    }, 3000);
}

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== AOS (ANIMATE ON SCROLL) ==========

function inicializarAOS() {
    // AOS se inicializa automáticamente, solo necesitamos llamar a init()
    AOS.init({
        duration: 800,
        easing: 'ease-in-out-cubic',
        once: true,
        mirror: false,
        offset: 100
    });
}

// ========== FUNCIONES ÚTILES ==========

/**
 * Desplazarse suavemente a un elemento
 */
function scrollSuave(id) {
    const elemento = document.getElementById(id);
    if (elemento) {
        elemento.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Validar formato de email
 */
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Validar formato de teléfono
 */
function validarTelefono(telefono) {
    const regex = /^[+]?[(]?[0-9]{3}[)]?[-\s]?[0-9]{3}[-\s]?[0-9]{4,6}$/;
    return regex.test(telefono);
}

// ========== EVENT LISTENERS ADICIONALES ==========

/**
 * Toggle de FAQ - Abrir/cerrar respuestas
 */
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const respuesta = faqItem.querySelector('.faq-respuesta');
    const icon = element.querySelector('i');
    
    // Cerrar otros FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
            const itemIcon = item.querySelector('i');
            if (itemIcon) itemIcon.style.transform = 'rotate(0deg)';
        }
    });
    
    // Toggle del actual
    faqItem.classList.toggle('active');
    
    if (faqItem.classList.contains('active')) {
        icon.style.transform = 'rotate(180deg)';
    } else {
        icon.style.transform = 'rotate(0deg)';
    }
}

// Prevenir que el usuario cierre el modal con Escape si lo desea (comentar para habilitar)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const carritoModal = document.getElementById('carritoModal');
        if (carritoModal.classList.contains('active')) {
            cerrarCarrito();
        }
    }
});

// Lazy Loading de imágenes
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========== BANNER SLIDER ==========

const bannerContent = [
    {
        badge: '🇨🇴 100% Artesanal Colombiano',
        title: 'La Greca',
        subtitle: 'Tradición Artesanal Colombiana en Cada Sorbo y Bocado',
        description: 'Chocolate criollo y café premium elaborados artesanalmente con ingredientes autóctonos de Córdoba.',
        features: ['🌿 Sin Aditivos', '☕ Café Premium', '🍫 Chocolate Criollo'],
        buttons: [
            { type: 'whatsapp', text: 'Contactar' },
            { type: 'scroll', text: 'Ver Productos' }
        ]
    },
    {
        badge: '☕ Café Colombiano Premium',
        title: 'Café Premium',
        subtitle: 'Tostión artesanal con el sabor auténtico de Córdoba',
        description: 'Disponible en tres tostiones: suave, media y oscura. En grano o molido, 250g o 500g.',
        features: ['🔥 Tostión Perfecta', '🌱 100% Natural', '🏆 Calidad Premium'],
        buttons: [
            { type: 'scroll', text: 'Comprar Café' }
        ]
    },
    {
        badge: '🍫 Chocolate Criollo Tradicional',
        title: 'Chocolate Criollo',
        subtitle: 'Receta ancestral con cacao puro, panela y especias de Córdoba',
        description: 'El auténtico sabor del chocolate colombiano, elaborado artesanalmente sin aditivos ni conservantes.',
        features: ['🍫 Cacao Puro', '🫘 Panela Natural', '🌿 Especias Autóctonas'],
        buttons: [
            { type: 'scroll', text: 'Comprar Chocolate' }
        ]
    }
];

let currentSlide = 0;
const slides = document.querySelectorAll('.slide-item');
const indicators = document.querySelectorAll('.indicator');
const totalSlides = slides.length;
let slideInterval;

function updateBannerInfo(index) {
    const content = bannerContent[index];
    const infoEl = document.querySelector('.banner-info');
    
    infoEl.classList.remove('fade-in');
    void infoEl.offsetWidth;
    
    document.getElementById('bannerBadge').textContent = content.badge;
    document.getElementById('bannerTitle').textContent = content.title;
    document.getElementById('bannerSubtitle').textContent = content.subtitle;
    document.getElementById('bannerDescription').textContent = content.description;
    
    document.getElementById('bannerFeatures').innerHTML = content.features.map(f => `<span class="feature-tag">${f}</span>`).join('');
    
    document.getElementById('bannerButtons').innerHTML = content.buttons.map(b => {
        if (b.type === 'whatsapp') {
            return `<a href="https://wa.me/573212215950?text=Hola%20La%20Greca%20%F0%9F%91%8B%2C%20quisiera%20conocer%20m%C3%A1s%20sobre%20sus%20productos" target="_blank" class="btn btn-primary"><i class="fab fa-whatsapp"></i> ${b.text}</a>`;
        } else {
            return `<button class="btn btn-secondary" onclick="document.getElementById('productos').scrollIntoView({behavior: 'smooth'})">${b.text}</button>`;
        }
    }).join('');
    
    infoEl.classList.add('fade-in');
}

function goToSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    indicators.forEach(d => d.classList.remove('active'));
    currentSlide = (index + totalSlides) % totalSlides;
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    updateBannerInfo(currentSlide);
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function prevSlide() {
    goToSlide(currentSlide - 1);
}

function startSlider() {
    slideInterval = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(slideInterval);
}

document.addEventListener('DOMContentLoaded', () => {
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    if (prevBtn) prevBtn.addEventListener('click', () => { stopSlider(); prevSlide(); startSlider(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stopSlider(); nextSlide(); startSlider(); });
    
    indicators.forEach(ind => {
        ind.addEventListener('click', () => {
            stopSlider();
            goToSlide(parseInt(ind.dataset.index));
            startSlider();
        });
    });
    
    updateBannerInfo(0);
    startSlider();
});

// ========== SCROLL TO TOP ==========

document.addEventListener('DOMContentLoaded', () => {
    const scrollBtn = document.getElementById('scrollTop');
    if (scrollBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                scrollBtn.classList.add('visible');
            } else {
                scrollBtn.classList.remove('visible');
            }
        });
        
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

// ========== COMENTARIOS PARA PERSONALIZACION ==========

/*
CAMBIOS RECOMENDADOS:

1. NÚMERO DE WHATSAPP:
   - Cambiar 'WHATSAPP_NUMBER' en la línea 23 por tu número real
   - Formato: '573001234567' (sin espacios ni guiones)

2. PRECIOS:
   - Los precios están definidos directamente en el HTML (index.html)
   - Busca "producto-precio" para modificarlos

3. COLORES:
   - Los colores están en variables CSS (style.css)
   - Variables principales: --primary, --secondary, --accent, etc.

4. DESCRIPCIONES DE PRODUCTOS:
   - Modificar en la sección "PRODUCTOS" del HTML

5. INFORMACIÓN DE CONTACTO:
   - Email: buscar 'info@lagreca.com'
   - Teléfono: buscar '+57 300 123 4567'
   - Ubicación: buscar 'Córdoba, Colombia'

6. POLÍTICA DE ENVÍOS:
   - Modificar la lógica de envío en 'actualizarResumenCarrito()'
   - Actual: Envío gratis por más de $50.000

7. AGREGAR MÁS PRODUCTOS:
   - Duplicar una tarjeta de producto en el HTML
   - Asegurar que cada producto tenga atributos únicos

8. OPTIMIZACIÓN:
   - Convertir imágenes JPEG a WebP para mejor velocidad
   - Comprimir imágenes con herramientas online
   - Minificar CSS y JS si es necesario en producción
*/
