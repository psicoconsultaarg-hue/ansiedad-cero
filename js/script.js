// ANSIEDAD 0 - JavaScript principal
document.addEventListener('DOMContentLoaded', function() {
    console.log('🧠 ANSIEDAD 0 - Sitio cargado correctamente');
    
    // Función para enviar WhatsApp
    function enviarWhatsApp() {
        const numero = '541127207434';
        const mensaje = 'Hola, me gustaría agendar una consulta para terapia de ansiedad.';
        const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
        window.open(url, '_blank');
    }
    
    // Agregar event listeners a los botones
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function(e) {
            e.preventDefault();
            enviarWhatsApp();
        });
    }
    
    // Animación de números
    function animarNumeros() {
        const numeros = document.querySelectorAll('.stat-number');
        numeros.forEach(numero => {
            const final = parseInt(numero.textContent.replace('+', '').replace('%', ''));
            let actual = 0;
            const incremento = final / 50;
            const temporizador = setInterval(() => {
                actual += incremento;
                if (actual >= final) {
                    actual = final;
                    clearInterval(temporizador);
                }
                let texto = Math.floor(actual).toString();
                if (numero.textContent.includes('+')) texto += '+';
                if (numero.textContent.includes('%')) texto += '%';
                numero.textContent = texto;
            }, 30);
        });
    }
    
    // Iniciar animaciones cuando el usuario vea las estadísticas
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animarNumeros();
                observer.disconnect();
            }
        });
    });
    
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
    
    // Scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Función para compartir en WhatsApp
function compartirWhatsApp() {
    const numero = '541127207434';
    const mensaje = 'Hola, me gustaría agendar una consulta para terapia de ansiedad.';
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}
