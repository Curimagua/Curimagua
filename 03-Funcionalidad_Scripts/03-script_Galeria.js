document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalDescription = document.getElementById('imageDescription');
    const closeButton = document.querySelector('.close-button');
    let speechSynthesis = window.speechSynthesis;
    let speaking = false;

    // Función para abrir el modal
    function openModal(imageSrc, description) {
        modal.style.display = 'block';
        modalImg.src = imageSrc;
        modalDescription.textContent = description;
    }

    // Función para cerrar el modal
    function closeModal() {
        modal.style.display = 'none';
        if (speaking) {
            speechSynthesis.cancel();
            speaking = false;
        }
    }

    // Event listeners para las imágenes de la galería
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('img').src;
            const description = item.getAttribute('data-description');
            openModal(imgSrc, description);
        });
    });

    // Event listener para el botón de cerrar
    closeButton.addEventListener('click', closeModal);

    

    
});