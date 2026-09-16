document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
        1. LÓGICA UNIFICADA DE WHATSAPP (ANTI-BOTS)
       ==========================================
       El número no está escrito en el HTML: se arma recién
       cuando el usuario hace clic, así los bots no lo scrapean.
       Cualquier elemento con la clase "wa-trigger" abre WhatsApp.
       Si además tiene data-msg, usa ese mensaje precargado.
    */

    const MENSAJE_POR_DEFECTO = "¡Hola! Vengo de la página web y me gustaría recibir más información sobre los planes.";

    function armarLink(mensaje) {
        const prefijo = "https://wa.me/";
        const codigoPais = "54";
        const codArea = "911";
        const num = "24939356";
        return prefijo + codigoPais + codArea + num + "?text=" + encodeURIComponent(mensaje);
    }

    function abrirWhatsApp(e) {
        if (e) e.preventDefault();
        const mensaje = (this && this.dataset && this.dataset.msg) ? this.dataset.msg : MENSAJE_POR_DEFECTO;
        window.open(armarLink(mensaje), "_blank", "noopener");
    }

    // Conecta todos los botones/links marcados con .wa-trigger
    document.querySelectorAll(".wa-trigger").forEach(function (el) {
        el.addEventListener("click", abrirWhatsApp);
    });

    // Botón flotante de WhatsApp (se crea por JS)
    const waButton = document.createElement("a");
    waButton.href = "#";
    waButton.className = "whatsapp-float";
    waButton.setAttribute("aria-label", "Contactar por WhatsApp");
    waButton.title = "Contactar por WhatsApp";
    waButton.dataset.msg = "¡Hola! Vengo de la página web y quiero saber más sobre el servicio.";
    waButton.addEventListener("click", abrirWhatsApp);
    waButton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" fill="white" viewBox="0 0 16 16" class="whatsapp-icon">
            <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c-.003 1.396.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
        </svg>`;
    document.body.appendChild(waButton);


    /* ==========================================
        2. MENÚ HAMBURGUESA (MÓVILES)
       ========================================== */
    const menuToggle = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            menuToggle.classList.toggle("is-active");
        });

        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("is-active");
            });
        });
    }


    /* ==========================================
        3. FAQ: abrir una sola respuesta por vez
       ========================================== */
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
        item.addEventListener("toggle", function () {
            if (this.open) {
                faqItems.forEach(otro => { if (otro !== this) otro.open = false; });
            }
        });
    });

});
