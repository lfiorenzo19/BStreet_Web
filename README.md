# 🛒 B. Street — Landing Page

Sitio web de **B. Street**, servicio de gestión integral de cuentas de Mercado Libre para empresas y PyMEs.

🔗 **Producción:** [bstreetml.com](https://www.bstreetml.com/)

## Objetivo del repo

Código fuente de la landing comercial de B. Street. La página cumple dos funciones:

- **Presentar el servicio**: quiénes son, qué hacen, qué no hacen, planes y precios.
- **Generar contacto**: todo el flujo está diseñado para derivar al visitante a WhatsApp (con mensaje precargado según el botón que use) como canal principal de conversión.

No es una app ni tiene backend: es un sitio estático (HTML/CSS/JS) desplegado en Netlify.

## Estructura

```
├── index.html    # Contenido y estructura de la página (secciones: hero, quiénes somos,
│                 #   fundador, planes, qué no incluye, FAQ, contacto)
├── styles.css    # Estilos (variables de tema, layout, responsive)
├── script.js     # Interactividad: link de WhatsApp anti-bots, menú hamburguesa, acordeón FAQ
└── assets/       # Logos e imágenes
```

## Funcionalidad de `script.js`

| Módulo | Qué hace |
|---|---|
| **💬 WhatsApp anti-bots** | El número no está en el HTML como texto plano. Se arma dinámicamente en JS al hacer clic, para evitar que scrapers lo levanten. Cualquier elemento con la clase `.wa-trigger` dispara la apertura de WhatsApp; si tiene `data-msg`, usa ese mensaje precargado. |
| **Botón flotante de WhatsApp** | Se inyecta por JS al cargar la página. |
| **Menú hamburguesa** | Toggle del menú de navegación en mobile. |
| **FAQ (acordeón)** | Al abrir una pregunta (`<details>`), cierra automáticamente las demás. |

## Stack

HTML + CSS + JavaScript vanilla. Sin frameworks ni build step.

## 🚀 Despliegue

El sitio está desplegado en **Netlify**, con deploy automático sobre este repo.

## Estado

En producción. Cambios de contenido (planes, precios, textos) se hacen directo sobre `index.html`.
