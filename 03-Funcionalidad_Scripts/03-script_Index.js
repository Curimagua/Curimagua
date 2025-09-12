document.addEventListener('DOMContentLoaded', () => {

    // Hero Slider Functionality
    const slides = document.querySelectorAll('.slide');
    // Oculta los botones CTA de los slides inactivos
    // Ya no es necesario modificar los botones CTA, todos funcionarán siempre
    function updateCtaButtons() {}
    let currentSlide = 0;

    function showSlide(index) {
        slides[currentSlide].classList.remove('active');
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        updateCtaButtons();
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Add manual navigation
    const prevButton = document.querySelector('.slider-nav.prev');
    const nextButton = document.querySelector('.slider-nav.next');

    if (prevButton && nextButton) {
        prevButton.addEventListener('click', () => {
            prevSlide();
        });

        nextButton.addEventListener('click', () => {
            nextSlide();
        });
    }

    // Inicializa el estado de los botones CTA
    updateCtaButtons();
});