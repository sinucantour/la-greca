# Guía Rápida de Despliegue - La Greca

## 🌐 Opciones de Hosting Gratuito

### 1. **Netlify** (Recomendado - MÁS FÁCIL)

#### Paso 1: Preparar archivos
1. Asegúrate de tener carpeta `img/` con las imágenes

#### Paso 2: Crear cuenta en Netlify
1. Ve a https://www.netlify.com
2. Haz clic en "Sign up"
3. Elige "GitHub", "GitLab" o "Bitbucket"

#### Paso 3: Conectar repositorio
1. Autoriza Netlify a acceder a tu repositorio
2. Selecciona el repositorio del proyecto
3. Netlify detectará automáticamente los archivos

#### Paso 4: Configurar despliegue
- Build command: `# (dejar vacío)`
- Publish directory: `./` (raíz del proyecto)
- Haz clic en "Deploy site"

✅ **¡Listo!** Tu sitio estará en vivo en minutos

---

### 2. **GitHub Pages** (Gratuito, integrado con Git)

#### Paso 1: Crear repositorio en GitHub
```bash
# Clonar o crear repo
git init
git add .
git commit -m "Proyecto La Greca"
git branch -M main
git remote add origin https://github.com/tu-usuario/grecaa.git
git push -u origin main
```

#### Paso 2: Activar GitHub Pages
1. Ve a Settings del repositorio
2. Baja a "Pages"
3. Elige "Deploy from a branch"
4. Selecciona "main" y "/ (root)"
5. Guarda

✅ Tu sitio estará en: `https://tu-usuario.github.io/grecaa/`

---

### 3. **Vercel** (Muy rápido)

1. Ve a https://vercel.com
2. Haz clic en "Sign Up"
3. Importa tu repositorio de GitHub
4. Vercel desplegará automáticamente

✅ Tu sitio estará en vivo al instante

---

### 4. **Hosting Compartido Pagado** (Mejor para dominio propio)

#### Alternativas económicas:
- **Hostinger** ($2.99/mes)
- **Bluehost** ($2.95/mes)
- **SiteGround** ($2.99/mes - primera facturación)
- **Namecheap** ($4.88/mes)

#### Pasos:
1. Compra un plan
2. Obtén acceso FTP o cPanel
3. Sube los archivos a carpeta `public_html`
4. Apunta tu dominio al hosting

---

## 🔒 Cambios Antes de Publicar

### 1. Número de WhatsApp ⚠️
```javascript
// script.js, línea 23
const WHATSAPP_NUMBER = '573001234567';  // TU NÚMERO AQUÍ
```

### 2. Email de contacto
```html
<!-- index.html -->
info@lagreca.com  → tu-email@gmail.com
```

### 3. Teléfono de contacto
```html
+57 300 123 4567  → tu-número
```

### 4. Información de ubicación
```html
Córdoba, Colombia  → tu-ubicación
```

---

## 📱 Testing Antes de Publicar

### Checklist:
- ✅ Botones de WhatsApp funcionan
- ✅ Carrito guarda productos
- ✅ Formulario envía a WhatsApp
- ✅ Imágenes se ven bien
- ✅ Funciona en móvil
- ✅ Funciona en tablet
- ✅ Funciona en desktop

### Probar en diferentes dispositivos:
```bash
# Abrir en navegador
1. Presiona F12 (DevTools)
2. Haz clic en el icono de dispositivo
3. Selecciona: iPhone, iPad, Pixel, etc.
```

---

## ⚡ Optimización Final

### Antes de publicar:
1. **Comprimir imágenes**
   - https://tinypng.com/
   - https://squoosh.app/

2. **Convertir a WebP**
   - https://cloudconvert.com/

3. **Minificar CSS** (opcional)
   - Usar https://www.minifier.org/

4. **Minificar JS** (opcional)
   - Usar https://www.minifier.org/

---

## 🛠️ Mantenimiento

### Después de publicar:

1. **Revisar regularmente**
   - Links funciona
   - Imágenes se cargan
   - WhatsApp recibe mensajes

2. **Actualizar precios** (si cambian)
   - Editar `index.html`
   - Hacer push a GitHub/repositorio

3. **Agregar productos nuevos**
   - Duplicar tarjeta en `index.html`
   - Subir imagen a carpeta `img/`

---

## 🚨 Solución de Problemas

### Las imágenes no se ven
```
❌ Ruta incorrecta: "img\producto.jpg"
✅ Ruta correcta: "img/producto.jpg"
```

### El carrito no guarda
- Limpiar localStorage: `localStorage.clear()` en consola
- Revisar si JavaScript está habilitado

### WhatsApp no abre
```javascript
// Asegurar que el número tenga formato correcto
// ❌ +57-300-123-4567 (mal)
// ✅ 573001234567 (bien)
```

### Página lenta
- Comprimir imágenes
- Convertir a WebP
- Usar CDN para librerías

---

## 📈 Métricas de Rendimiento

Usa estas herramientas para medir rendimiento:

1. **Google PageSpeed Insights**
   - https://pagespeed.web.dev/

2. **GTmetrix**
   - https://gtmetrix.com/

3. **WebPageTest**
   - https://www.webpagetest.org/

---

## 💡 Próximos Pasos

Después del lanzamiento:

1. ✅ Configurar Google Analytics
2. ✅ Verificar en Google Search Console
3. ✅ Crear perfil en redes sociales
4. ✅ Compartir el enlace
5. ✅ Pedir reviews en WhatsApp

---

## 📞 Contacto de Soporte

Si necesitas ayuda:
1. Revisa los comentarios en los archivos
2. Consulta las guías de personalización (README.md)
3. Usa DevTools (F12) para depuración

---

**¡Éxito con La Greca! 🌟**
