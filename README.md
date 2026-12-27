# Nube Veterinaria (Demo Web)

Sitio web responsivo de muestra para clínicas veterinarias y peluquerías de mascotas en Bogotá, hecho en HTML, CSS y JavaScript puro.

**Demo en vivo:** https://nube-veterinaria-demo.netlify.app

## Qué incluye

- Franja superior de acceso rápido para urgencias veterinarias.
- Portada con accesos rápidos por necesidad (vacunas, consulta, esterilización y baño).
- Filtro interactivo de servicios (Todos, Clínica, Baño y cuidado).
- Cotizador interactivo de baño y peluquería en COP según especie, tamaño, tipo de servicio y adicionales, con envío directo del resumen a WhatsApp.
- Opiniones de familias, preguntas frecuentes desplegables y formulario de cita conectado a WhatsApp.

## Estructura del proyecto

- `index.html`: contenido y estructura semántica.
- `styles.css`: sistema visual cálido en tonos naranja, durazno y blanco, adaptable a celular y escritorio.
- `script.js`: filtro de servicios, cotizador interactivo, acordeón y generador de mensajes para WhatsApp.

## Cómo adaptarlo a un cliente real

1. Cambia `VET_WHATSAPP_NUMBER` al inicio de `script.js`.
2. Ajusta precios base del cotizador en los atributos `data-price` / `data-add` de `index.html`.
3. Actualiza dirección, horarios y textos del consultorio en `index.html`.
