# LA GRECA - Guía de Personalización

## 📋 Descripción General

Página web moderna, elegante y completamente responsive para el emprendimiento colombiano "La Greca". 
Incluye carrito de compras funcional, formulario de contacto y integración directa con WhatsApp.

## 🗂️ Estructura de Archivos

```
grecaa/
├── index.html          # Estructura HTML de la página
├── style.css           # Estilos CSS (diseño responsive)
├── script.js           # Funcionalidad JavaScript (carrito, formulario, etc.)
├── img/                # Carpeta con imágenes de productos
└── README.md           # Este archivo
```

## 🎨 Personalizaciones Principales

### 1. Cambiar Número de WhatsApp

En `script.js`, línea 23:
```javascript
const WHATSAPP_NUMBER = '573001234567';  // ← Cambiar por tu número
```

Formato: `57` + código de país + número (sin espacios ni guiones)

---

### 2. Cambiar Información de Contacto

En `index.html`, busca y reemplaza:

```html
<!-- Email -->
info@lagreca.com

<!-- Teléfono -->
+57 300 123 4567

<!-- Ubicación -->
Córdoba, Colombia

<!-- Enlaces de redes sociales -->
<!-- Modificar href en iconos de redes sociales -->
```

---

### 3. Modificar Precios

En `index.html`, busca `<div class="producto-precio">`:

```html
<!-- Cambiar valores como estos -->
<div class="producto-precio">$18.000 COP</div>
<div class="producto-precio">$22.000 COP</div>
```

---

### 4. Agregar Nuevos Productos

1. Copia una tarjeta de producto completa en la sección "PRODUCTOS"
2. Modifica:
   - Nombre del producto
   - Descripción
   - Imagen
   - Precio
   - Ingredientes/opciones

Ejemplo:

```html
<div class="producto-card">
    <div class="producto-imagen">
        <img src="img/nueva-imagen.jpeg" alt="Nuevo Producto">
        <span class="producto-badge">Premium</span>
    </div>
    <div class="producto-info">
        <h3>Nuevo Producto</h3>
        <p class="producto-descripcion">Descripción del producto...</p>
        <div class="producto-precio">$XX.000 COP</div>
        
        <div class="producto-cantidad">
            <button class="cantidad-btn" onclick="decrementarCantidad(this)">-</button>
            <input type="number" class="cantidad-input" value="1" min="1">
            <button class="cantidad-btn" onclick="incrementarCantidad(this)">+</button>
        </div>
        
        <button class="btn btn-add-carrito" 
                onclick="agregarAlCarrito('Nuevo Producto', PRECIO, 'img/ruta-imagen.jpeg', this)">
            <i class="fas fa-shopping-cart"></i> Agregar al Carrito
        </button>
    </div>
</div>
```

---

### 5. Cambiar Colores

En `style.css`, modifica las variables en la sección `:root`:

```css
:root {
    /* Colores Principales */
    --primary: #6f4e37;         /* Color principal (café) */
    --primary-light: #8b6f47;   /* Color principal claro */
    --secondary: #d4a574;       /* Color secundario (dorado) */
    --accent: #e8d4c4;          /* Color de acentos (crema) */
    --dark: #2c2c2c;            /* Texto oscuro */
    --light: #f9f7f4;           /* Fondo claro */
}
```

---

### 6. Cambiar Tipografía

En `index.html`, modifica el enlace de Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=TU_FUENTE:wght@300;400;600;700&display=swap" rel="stylesheet">
```

En `style.css`:

```css
:root {
    --font-display: 'Tu Fuente Display', serif;
    --font-body: 'Tu Fuente Body', sans-serif;
}
```

---

### 7. Personalizar Política de Envíos

En `script.js`, función `actualizarResumenCarrito()`:

```javascript
function actualizarResumenCarrito() {
    const subtotal = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    // Cambiar la lógica aquí
    // Actual: Envío gratis por más de 50.000
    const envio = subtotal > 50000 ? 0 : 5000;
    
    // Ejemplo: Envío según cantidad
    // const envio = carrito.reduce((sum, item) => sum + item.cantidad, 0) > 5 ? 0 : 8000;
    
    const total = subtotal + envio;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toLocaleString()}`;
    document.getElementById('envio').textContent = `$${envio.toLocaleString()}`;
    document.getElementById('total').textContent = `$${total.toLocaleString()}`;
}
```

---

### 8. Cambiar Textos Generales

Busca y reemplaza:

- "La Greca" - Nombre del emprendimiento
- "Chocolate criollo" - Descripción de producto
- "Café artesanal premium" - Descripción de producto
- "Tradición Artesanal Colombiana" - Subtítulo del hero

---

## 🖼️ Optimización de Imágenes

### Convertir a WebP (Recomendado)

1. Usa herramientas online como:
   - https://cloudconvert.com/jpeg-to-webp
   - https://www.freeconvert.com/

2. Comprime las imágenes con:
   - https://tinypng.com/ (PNG y JPG)
   - https://squoosh.app/

3. Reemplaza en el HTML:
```html
<!-- Antes -->
<img src="img/producto.jpeg" alt="...">

<!-- Después -->
<img src="img/producto.webp" alt="...">
```

---

## 📱 Responsive Design

La página se adapta automáticamente a:
- ✅ Móviles (320px - 480px)
- ✅ Tablets (481px - 768px)
- ✅ Laptops (769px - 1024px)
- ✅ Pantallas grandes (1025px+)

Para probar:
1. Abre el navegador
2. Presiona F12 (DevTools)
3. Haz clic en el icono de dispositivo
4. Selecciona diferentes tamaños

---

## 🔧 Funcionalidades Principales

### Carrito de Compras
- ✅ Agregar/eliminar productos
- ✅ Modificar cantidades
- ✅ Cálculo automático de total
- ✅ Almacenamiento en localStorage (persiste en navegador)
- ✅ Integración con WhatsApp

### Formulario de Contacto
- ✅ Validación de campos
- ✅ Envío directo a WhatsApp
- ✅ Notificaciones visuales

### Navegación
- ✅ Menú responsive (hamburger en móvil)
- ✅ Scroll suave entre secciones
- ✅ Navbar sticky (pegado al scroll)

### Animaciones
- ✅ Animaciones al scroll (AOS)
- ✅ Transiciones suaves
- ✅ Efectos hover en botones
- ✅ Animaciones de carrito

---

## 🚀 Mejoras Opcionales

### 1. Agregar Analytics
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXXXX"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXXXX');
</script>
```

### 2. Agregar SEO Meta Tags
```html
<meta name="description" content="...">
<meta name="keywords" content="...">
<meta property="og:title" content="La Greca">
<meta property="og:description" content="...">
<meta property="og:image" content="...">
```

### 3. Agregar Cookie Consent
```html
<script src="https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@3.0.1/dist/cookieconsent.umd.js"></script>
```

### 4. Agregar Certificado SSL
- Usar Cloudflare (gratis)
- Let's Encrypt (gratis)

---

## 📊 Variables de LocalStorage

El carrito se guarda automáticamente en:
```javascript
localStorage.getItem('carrito')  // Array de productos en el carrito
```

Para limpiar (abrir consola y ejecutar):
```javascript
localStorage.clear()
```

---

## ⚡ Rendimiento

Optimizaciones incluidas:
- ✅ Lazy loading de imágenes
- ✅ CSS minificado
- ✅ JavaScript vanilla (sin dependencias pesadas)
- ✅ Fuentes cargadas de Google Fonts
- ✅ Iconos con Font Awesome CDN

---

## 🔐 Seguridad

Recomendaciones:
1. Cambiar número de WhatsApp (no incluir en producción sin validar)
2. Usar HTTPS en el servidor
3. Validar datos en el backend (si es necesario)
4. Usar CORS si integras con una API

---

## 📞 Soporte

Para modificaciones futuras:
1. Revisa los comentarios en los archivos
2. Usa DevTools (F12) para inspeccionar elementos
3. Prueba cambios en una copia antes de actualizar

---

## 📄 Licencia

Este código es para uso exclusivo del emprendimiento "La Greca".

---

**Última actualización:** 15 de Mayo de 2026
**Versión:** 1.0
