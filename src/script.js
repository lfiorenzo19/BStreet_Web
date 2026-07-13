document.addEventListener("DOMContentLoaded", function() {
    
/* ==========================================
        1. LÓGICA UNIFICADA DE WHATSAPP ANTI-BOTS
       ========================================== */

    // Creamos el elemento de enlace <a>
function abrirWhatsApp(e) {
        e.preventDefault(); // Evita que la página salte hacia arriba por el "#"

        // Rompemos el número para engañar a los bots
        const prefijo = "https://wa.me/";
        const codigoPais = "54";
        const codArea = "911";
        const num = "24939356";
        
        const mensaje = "?text=" + encodeURIComponent("¡Hola! Vengo de la página web y me gustaría recibir más información sobre los planes.");
        
        const linkSeguro = prefijo + codigoPais + codArea + num + mensaje;
        window.open(linkSeguro, '_blank');
    }

    // B) Creamos el botón flotante dinámico
    const waButton = document.createElement('a');
    waButton.href = "#"; // Link vacío para que no salga el cartel abajo a la izquierda
    waButton.className = "whatsapp-float";
    waButton.setAttribute("aria-label", "Contactar por WhatsApp");
    waButton.title = "Contactar por WhatsApp";

    // Le conectamos la función maestra al botón flotante
    waButton.addEventListener('click', abrirWhatsApp);

    // Le agregamos el ícono SVG con medidas forzadas
    waButton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" fill="white" viewBox="0 0 16 16" class="whatsapp-icon">
            <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c-.003 1.396.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
        </svg>`;

    // lo agregamos al cuerpo de la página
    document.body.appendChild(waButton);

    //Le conectamos la misma función maestra al botón de contacto en el Footer
    const btnSeccionContacto = document.getElementById('btn-seguro-wa');
    if (btnSeccionContacto) {
        btnSeccionContacto.addEventListener('click', abrirWhatsApp);
    }


    /* ==========================================
        2. LÓGICA DEL MENÚ HAMBURGUESA (MÓVILES)
       ========================================== */
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        // Abre/Cierra el menú al hacer clic en las líneas
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('is-active');
        });

        // Cierra el menú automáticamente cuando se toca un enlace
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('is-active');
            });
        });
    }
});

/* ==========================================
        3. LÓGICA DEL MAPA SVG INTERACTIVO
       ========================================== */
    const paths = document.querySelectorAll('.country-path');
    const tooltip = document.getElementById('dynamic-tooltip');
    
    // Textos adentro del tooltip
    const titleEl = document.getElementById('tt-title');
    const ventasEl = document.getElementById('tt-ventas');

    paths.forEach(path => {
        // Cuando el mouse ENTRA a la silueta del país
        path.addEventListener('mouseenter', function(e) {
            // Sacamos los datos del HTML (data-country, etc.)
            titleEl.textContent = this.getAttribute('data-country');
            ventasEl.textContent = this.getAttribute('data-ventas');
            
            // Mostramos el tooltip
            tooltip.style.opacity = '1';
        });

        // Cuando el mouse se MUEVE por encima de la silueta del país
        path.addEventListener('mousemove', function(e) {
            tooltip.style.left = e.clientX + 'px';
            tooltip.style.top = e.clientY + 'px';
        });

        path.addEventListener('mouseleave', function() {
            // Ocultamos el tooltip
            tooltip.style.opacity = '0';
        });

        // --- SOPORTE PARA CELULARES (TOUCH/CLICK) ---
        path.addEventListener('click', function(e) {
            // Actualizamos los textos igual que en la computadora
            titleEl.textContent = this.getAttribute('data-country');
            ventasEl.textContent = this.getAttribute('data-ventas');
            
            // Mostramos el tooltip en la coordenada del toque
            tooltip.style.opacity = '1';
            tooltip.style.left = e.clientX + 'px';
            tooltip.style.top = e.clientY + 'px';
            
            // Evita que el toque se propague al documento y cierre el cartel al instante
            e.stopPropagation(); 
        });
    });

    // Si el usuario toca otra parte de la pantalla , cerramos el cartel
    document.addEventListener('click', function(e) {
        if (!e.target.classList.contains('country-path')) {
            tooltip.style.opacity = '0';
        }
    });