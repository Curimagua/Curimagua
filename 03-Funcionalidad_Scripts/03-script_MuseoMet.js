// 03-script_MuseoMet.js
// Script para mostrar obras del Museo Met con una interfaz didáctica para niños

document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.getElementById('met-museo-contenedor');
    const btnAleatorio = document.getElementById('btn-aleatorio');
    const infoObra = document.getElementById('info-obra');
    
    async function obtenerObraAleatoria() {
        infoObra.innerHTML = '<p>Cargando obra...</p>';
        // Obtener lista de IDs de obras destacadas (ejemplo: pinturas)
        const resp = await fetch('https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=painting');
        const data = await resp.json();
        if (!data.objectIDs || data.objectIDs.length === 0) {
            infoObra.innerHTML = '<p>No se encontraron obras.</p>';
            return;
        }
        // Elegir una obra aleatoria
        const idAleatorio = data.objectIDs[Math.floor(Math.random() * data.objectIDs.length)];
        const respObra = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${idAleatorio}`);
        const obra = await respObra.json();
        mostrarObra(obra);
    }

    function mostrarObra(obra) {
        infoObra.innerHTML = `
            <div class="tarjeta-obra">
                <h3>${obra.title}</h3>
                <img src="${obra.primaryImageSmall}" alt="Obra de arte del Met" class="img-obra" onerror="this.src='02B-Estilos_IMG/02B-IMG-Index-Museo.jpg'">
                <p><b>Artista:</b> ${obra.artistDisplayName || 'Desconocido'}</p>
                <p><b>Año:</b> ${obra.objectDate || 'Sin fecha'}</p>
                <p><b>Ubicación:</b> ${obra.repository || 'Museo Met'}</p>
                <button id="btn-mas-info" class="btn-museo">Ver más detalles</button>
            </div>
        `;
        document.getElementById('btn-mas-info').onclick = () => {
            window.open(obra.objectURL, '_blank');
        };
    }

    btnAleatorio.onclick = obtenerObraAleatoria;
    obtenerObraAleatoria(); // Mostrar una obra al cargar
});
