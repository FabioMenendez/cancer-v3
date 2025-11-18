// Función global para el botón "Explorar Más" en INDEX
function scrollToContent() {
    // Primero intentamos ir a la sección de genes
    const target = document.getElementById('genes') || document.querySelector('.content');
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // ==========================
    // Sección de genes (solo INDEX)
    // ==========================
    const expandBtn = document.getElementById('expandGenes');
    const expandedDiv = document.getElementById('genesExpanded');

    if (expandBtn && expandedDiv) {
        expandBtn.addEventListener('click', () => {
            const isHidden = expandedDiv.hidden;
            expandedDiv.hidden = !isHidden;
            expandBtn.textContent = isHidden ? 'Leer Menos' : 'Leer Más';
        });
    }

    // Quiz (solo si existe en la página)
    const options = document.querySelectorAll('.quiz-option');
    const feedback = document.getElementById('quizFeedback');

    if (options.length > 0 && feedback) {
        options.forEach(option => {
            option.addEventListener('click', () => {
                const isCorrect = option.dataset.correct === 'true';
                feedback.textContent = isCorrect
                    ? '¡Correcto! Los genes contienen información hereditaria en forma de ADN.'
                    : 'Incorrecto. Inténtalo de nuevo.';
                feedback.style.color = isCorrect ? '#27AE60' : '#E74C3C';

                // Limpiar estados previos
                options.forEach(opt => opt.classList.remove('correct', 'incorrect'));
                option.classList.add(isCorrect ? 'correct' : 'incorrect');
            });
        });
    }

    // ==========================
    // Slider de imágenes (INDEX)
    // ==========================
    const sliderImages = document.querySelectorAll('.slider img');
    if (sliderImages.length > 1) {
        let current = 0;

        // Aseguramos estado inicial
        sliderImages.forEach((img, index) => {
            img.style.display = index === 0 ? 'block' : 'none';
        });

        setInterval(() => {
            // Ocultar imagen actual
            sliderImages[current].style.display = 'none';
            // Pasar a la siguiente
            current = (current + 1) % sliderImages.length;
            // Mostrar nueva imagen
            sliderImages[current].style.display = 'block';
        }, 5000); // cambia cada 5 segundos
    }
});
    // Tarjetas de tipos de genes (INDEX)
const exampleButtons = document.querySelectorAll('.toggle-examples');

if (exampleButtons.length > 0) {
    exampleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.gene-card');
            const examples = card.querySelector('.gene-examples');
            const isHidden = examples.hidden;

            examples.hidden = !isHidden;
            button.textContent = isHidden ? 'Ocultar ejemplos' : 'Ver ejemplos';
        });
    });
}
    // ==========================
    // Lightbox para imágenes con clase .lightbox-img
    // ==========================
    const lightboxImages = document.querySelectorAll('.lightbox-img');
    if (lightboxImages.length > 0) {
        let overlay = document.getElementById('lightboxOverlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'lightboxOverlay';
            overlay.innerHTML = `
                <div class="lightbox-close">&times;</div>
                <div class="lightbox-content">
                    <img src="" alt="">
                    <div class="lightbox-caption"></div>
                </div>
            `;
            document.body.appendChild(overlay);
        }

        const overlayImg = overlay.querySelector('img');
        const overlayCaption = overlay.querySelector('.lightbox-caption');
        const overlayClose = overlay.querySelector('.lightbox-close');

        const closeOverlay = () => {
            overlay.classList.remove('active');
        };

        lightboxImages.forEach(img => {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', () => {
                overlayImg.src = img.src;
                overlayImg.alt = img.alt || '';
                overlayCaption.textContent = img.alt || '';
                overlay.classList.add('active');
            });
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay || e.target === overlayClose) {
                closeOverlay();
            }
        });
    }
    // Año automático en el footer
    const footerYear = document.getElementById('footerYear');
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

