// Objeto con las rutas locales de los PDFs
const pdfLinks = {
   
};

// Función para abrir el popup con el PDF
function openPdfPopup(title) {
    const pdfUrl = pdfLinks[title];
    if (!pdfUrl) return;

    // Crear el contenedor del popup
    const popup = document.createElement('div');
    popup.className = 'pdf-popup';
    popup.innerHTML = `
        <div class="pdf-popup-content">
            <button class="close-popup">&times;</button>
            <iframe src="${pdfUrl}" frameborder="0" width="100%" height="100%"></iframe>
        </div>
    `;

    // Agregar el popup al body
    document.body.appendChild(popup);

    // Cerrar el popup al hacer clic en el botón de cerrar
    const closeButton = popup.querySelector('.close-popup');
    closeButton.addEventListener('click', () => {
        document.body.removeChild(popup);
    });

    // Cerrar el popup al hacer clic fuera del contenido
    popup.addEventListener('click', (e) => {
        if (e.target === popup) {
            document.body.removeChild(popup);
        }
    });
}

// Agregar event listeners a todos los botones "Leer Ahora"
document.addEventListener('DOMContentLoaded', () => {
    const articles = document.querySelectorAll('.article-card');
    articles.forEach(article => {
        const title = article.querySelector('h4').textContent;
        const button = article.querySelector('.cta-button');
        button.addEventListener('click', (e) => {
            e.preventDefault();
            openPdfPopup(title);
        });
    });
});