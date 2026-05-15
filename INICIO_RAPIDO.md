# 🚀 INICIO RÁPIDO - La Greca

## ¡Bienvenido! Aquí está tu página lista.

### 📁 Archivos que tienes:

```
grecaa/
├── 📄 index.html          ← Abrir en navegador para ver la página
├── 🎨 style.css           ← Estilos y colores
├── ⚙️  script.js           ← Funcionalidad (carrito, formulario)
├── 📁 img/                ← Carpeta con tus fotos de productos
├── 📖 README.md           ← Guía de personalización (LEER PRIMERO)
├── 🌐 DESPLIEGUE.md       ← Cómo publicar en internet
└── .gitignore            ← Archivo para Git (ignorar archivos)
```

---

## ⚡ 5 Pasos para Personalizarla

### Paso 1: Prueba la página
```
1. Abre: index.html en tu navegador
2. Verifica que todo se vea bien
3. Prueba botones y carrito
```

### Paso 2: Cambiar número de WhatsApp ⚠️ **MUY IMPORTANTE**
```
Archivo: script.js
Busca la línea 23 (aproximadamente):
  const WHATSAPP_NUMBER = '573001234567';

Cambia por tu número: '57' + tu teléfono
Ejemplo: '573156789012'
```

### Paso 3: Cambiar información de contacto
```
Archivo: index.html
Busca y reemplaza:
  - "info@lagreca.com"     → tu email
  - "+57 300 123 4567"      → tu teléfono
  - "Córdoba, Colombia"    → tu ubicación
```

### Paso 4: Verificar que funcione
```
1. Haz clic en "Contactar" (debe abrir WhatsApp)
2. Haz clic en "Agregar al Carrito" (debe añadir producto)
3. Haz clic en carrito (debe mostrar productos)
4. Prueba en móvil (presiona F12 → dispositivo móvil)
```

### Paso 5: Publicar en internet
```
Lee el archivo: DESPLIEGUE.md
Sigue las instrucciones para Netlify, GitHub Pages o tu hosting
```

---

## 🎨 Cambios Opcionales (pero fáciles)

### Cambiar colores (café por otro color)
```
Archivo: style.css (líneas 8-14)

:root {
    --primary: #6f4e37;         ← Cambiar este color
    --secondary: #d4a574;       ← Y este
    --accent: #e8d4c4;          ← Y este
}

Usa colores hex: https://www.color-hex.com/
```

### Cambiar nombre/precios de productos
```
Archivo: index.html
Busca: "Chocolate Criollo", "Café Tostión", etc.
Reemplaza por tus nombres y precios
```

---

## 📱 Test Responsivo

### Verificar en móvil:
```
1. Presiona F12 en navegador
2. Presiona Ctrl+Shift+M (o Cmd+Shift+M en Mac)
3. Selecciona iPhone o dispositivo
4. Verifica que se vea bien
```

---

## ✅ Checklist Antes de Publicar

- [ ] WhatsApp número cambiado
- [ ] Email de contacto actualizado
- [ ] Teléfono actualizado
- [ ] Precios correctos
- [ ] Imágenes optimizadas (opcional pero recomendado)
- [ ] Probado en móvil ✅
- [ ] Probado en desktop ✅
- [ ] Botones funcionan ✅

---

## 🆘 Problemas Comunes

### "Las imágenes se ven pequeñas/distorsionadas"
→ Usar imágenes de mejor calidad en carpeta `img/`
→ Convertir a WebP (más rápido): https://cloudconvert.com/

### "El carrito no funciona"
→ Presiona F12 y revisa la consola (pestaña Console)
→ Busca mensajes de error rojos

### "El WhatsApp no abre"
→ Verifica que el número tenga formato: `573001234567`
→ Sin espacios, guiones, ni paréntesis

### "Se ve roto en móvil"
→ Presiona Ctrl+F5 para limpiar caché
→ Verifica que padding/margin sea correcto

---

## 📚 Documentación Completa

Para cambios más avanzados, lee:
- **README.md** - Guía de personalización detallada
- **DESPLIEGUE.md** - Opciones de hosting y publicación

---

## 🎯 Primeros 10 Minutos

```
1. Abre index.html en navegador               (1 min)
2. Prueba todo (botones, carrito)              (2 min)
3. Abre script.js y cambia WhatsApp number    (2 min)
4. Busca info@lagreca.com y cambia datos     (2 min)
5. Prueba nuevamente en móvil                 (2 min)
6. ¡Listo! Ya está personalizado             ✅
```

---

## 🌐 Publicar en 10 Minutos (Netlify)

```
1. Ve a https://www.netlify.com
2. Haz clic en "Sign up" → elige GitHub
3. Conecta tu repositorio
4. ¡Listo! Tu sitio está en vivo
```

👉 **Detalle:** Si no tienes GitHub, sigue DESPLIEGUE.md

---

## 💬 Preguntas Frecuentes

**¿Puedo cambiar los colores?**
→ Sí, en style.css (líneas 8-14)

**¿Cómo agrego más productos?**
→ Duplica una tarjeta en index.html sección "PRODUCTOS"

**¿Funciona sin internet?**
→ No, necesita internet para abrir WhatsApp

**¿Puedo vender con esto?**
→ Sí, es una tienda online completa

**¿Es seguro el carrito?**
→ Sí, solo almacena datos localmente en el navegador

**¿Cómo cambio el logo?**
→ Busca "La Greca" en index.html, sección navbar

---

## 🎓 Próximas Lecciones (Opcional)

Después de tener todo funcionando:

1. **Agregar más productos**
   - Duplicar tarjetas en HTML
   - Cambiar fotos

2. **Optimizar imágenes**
   - Usar TinyPNG.com
   - Convertir a WebP

3. **Analytics**
   - Google Analytics
   - Google Search Console

4. **SEO**
   - Meta tags
   - Palabras clave

---

## 📞 Soporte

Si algo no funciona:

1. Revisa los comentarios en los archivos (están en español)
2. Presiona F12 para abrir DevTools
3. Busca mensajes de error rojo
4. Lee README.md para soluciones

---

## 🎉 ¡Ya está listo!

Tu página:
- ✅ Es moderna y elegante
- ✅ Funciona en móvil, tablet y desktop
- ✅ Tiene carrito de compras
- ✅ Se conecta con WhatsApp
- ✅ Está optimizada
- ✅ Está lista para vender

**Ahora personaliza y ¡publica!**

---

**¡Éxito con La Greca! 🌟**

*Última actualización: 15 de Mayo de 2026*
