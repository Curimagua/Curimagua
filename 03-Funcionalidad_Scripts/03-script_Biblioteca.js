
const SUPABASE_URL = 'https://pvodzmivnvfouatdtdsu.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2b2R6bWl2bnZmb3VhdGR0ZHN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU2NDk5MDMsImV4cCI6MjA3MTIyNTkwM30.RsYFo0xbCBP9X9weJy1NYHLVzy6T8R5xdF7MldbNV_s'; // <-- Cambia por tu API KEY
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Función para cargar lecturas desde Supabase
async function cargarLecturas() {
    const { data, error } = await supabase
        .from('lecturas')
        .select('*')
        .order('id', { ascending: true });
    if (error) {
        console.error('Error al cargar lecturas:', error);
        return [];
    }
    console.log('Lecturas recibidas de Supabase:', data);
    if (Array.isArray(data)) {
        data.forEach((libro, i) => {
            console.log(`Libro[${i}]`, libro);
        });
    }
    return data.map(libro => ({
        // numero y grado pueden quedar vacíos si no existen en la tabla
        numero: libro.numero || '',
        origen: libro.Origen || '',
        titulo: libro.Titulo || '',
        autor: libro.Autor || '',
        grado: libro.Grado || '',
        link: libro.Link || ''
    }));
}

// Función para crear una tarjeta de libro
function crearTarjetaLibro(libro) {
    const article = document.createElement('article');
    article.className = 'article-card';
    
    article.innerHTML = `
        <div class="article-content">
            <span class="category">${libro.grado}</span>
            <h4>${libro.titulo}</h4>
            <p class="excerpt">Autor: ${libro.autor}</p>
            <button class="cta-button" data-link="${libro.link}">Leer Ahora</button>
        </div>
    `;
    
    return article;
}

// Función para crear y mostrar el popup
function mostrarPopup(url) {
    // Crear el contenedor del popup
    const popupContainer = document.createElement('div');
    popupContainer.className = 'popup-container';
    
    // Crear el contenido del popup
    popupContainer.innerHTML = `
        <div class="popup-content">
            <button class="popup-close">×</button>
            <iframe src="${url}" frameborder="0"></iframe>
        </div>
    `;
    
    // Agregar estilos al popup
    const styles = document.createElement('style');
    styles.textContent = `
        .popup-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        }
        .popup-content {
            background: white;
            padding: 20px;
            border-radius: 10px;
            position: relative;
            width: 90%;
            height: 90%;
            max-width: 1200px;
        }
        .popup-close {
            position: absolute;
            right: 10px;
            top: 10px;
            background: #ff4444;
            border: none;
            color: white;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .popup-content iframe {
            width: 100%;
            height: calc(100% - 20px);
            border: none;
        }
    `;
    document.head.appendChild(styles);
    
    // Agregar el popup al documento
    document.body.appendChild(popupContainer);
    
    // Manejar el cierre del popup
    const closeButton = popupContainer.querySelector('.popup-close');
    closeButton.addEventListener('click', () => {
        document.body.removeChild(popupContainer);
    });
    
    // Cerrar el popup al hacer clic fuera del contenido
    popupContainer.addEventListener('click', (e) => {
        if (e.target === popupContainer) {
            document.body.removeChild(popupContainer);
        }
    });
}



// --- FILTRO POR GRADO ---
function crearSelectGrado(grados, onChange) {
    let select = document.getElementById('select-grado');
    if (!select) {
        select = document.createElement('select');
        select.id = 'select-grado';
        select.style.margin = '1rem 0';
        select.style.fontSize = '1.1rem';
        select.style.padding = '0.3rem 1rem';
        // Insertar antes de la grilla
        const grid = document.querySelector('.articles-grid');
        if (grid && grid.parentNode) {
            grid.parentNode.insertBefore(select, grid);
        }
    }
    select.innerHTML = '';
    const optionTodos = document.createElement('option');
    optionTodos.value = '';
    optionTodos.textContent = 'Todos los grados';
    select.appendChild(optionTodos);
    grados.forEach(grado => {
        const option = document.createElement('option');
        option.value = grado;
        option.textContent = grado;
        select.appendChild(option);
    });
    select.addEventListener('change', (e) => onChange(e.target.value));
    return select;
}


let librosGlobal = [];
let gradoSeleccionado = '';
let textoBusqueda = '';

function crearInputBusqueda(onInput) {
    let input = document.getElementById('input-busqueda');
    if (!input) {
        input = document.createElement('input');
        input.id = 'input-busqueda';
        input.type = 'text';
        input.placeholder = 'Buscar por título, autor u origen...';
        input.style.margin = '1rem 1rem 1rem 0';
        input.style.fontSize = '1.1rem';
        input.style.padding = '0.3rem 1rem';
        // Insertar antes del select de grado si existe
        const select = document.getElementById('select-grado');
        if (select && select.parentNode) {
            select.parentNode.insertBefore(input, select);
        } else {
            // Si no, antes de la grilla
            const grid = document.querySelector('.articles-grid');
            if (grid && grid.parentNode) {
                grid.parentNode.insertBefore(input, grid);
            }
        }
    }
    input.addEventListener('input', (e) => onInput(e.target.value));
    return input;
}

function mostrarLibrosFiltrados(grado, busqueda) {
    const contenedorArticulos = document.querySelector('.articles-grid');
    if (!contenedorArticulos) return;
    let librosFiltrados = librosGlobal;
    if (grado) {
        librosFiltrados = librosFiltrados.filter(libro => (libro.grado || '').toLowerCase() === grado.toLowerCase());
    }
    if (busqueda && busqueda.trim() !== '') {
        const texto = busqueda.trim().toLowerCase();
        librosFiltrados = librosFiltrados.filter(libro =>
            (libro.titulo || '').toLowerCase().includes(texto) ||
            (libro.autor || '').toLowerCase().includes(texto) ||
            (libro.origen || '').toLowerCase().includes(texto)
        );
    }
    contenedorArticulos.innerHTML = '';
    if (librosFiltrados.length === 0) {
        contenedorArticulos.innerHTML = '<p>No se encontraron libros para ese filtro.</p>';
        return;
    }
    librosFiltrados.forEach(libro => {
        const tarjeta = crearTarjetaLibro(libro);
        const boton = tarjeta.querySelector('.cta-button');
        boton.addEventListener('click', (e) => {
            e.preventDefault();
            window.open(libro.link, '_blank');
        });
        contenedorArticulos.appendChild(tarjeta);
    });
}

// Función principal para inicializar la biblioteca
async function inicializarBiblioteca() {
    const contenedorArticulos = document.querySelector('.articles-grid');
    if (!contenedorArticulos) {
        console.error('No se encontró el contenedor de artículos');
        return;
    }

    const libros = await cargarLecturas();
    if (libros.length === 0) {
        contenedorArticulos.innerHTML = '<p>No se encontraron libros disponibles.</p>';
        return;
    }

    librosGlobal = libros;
    // Obtener grados únicos (ignorando mayúsculas/minúsculas y vacíos)
    const gradosSet = new Set();
    libros.forEach(libro => {
        if (libro.grado && libro.grado.trim()) {
            gradosSet.add(libro.grado.trim());
        }
    });
    const grados = Array.from(gradosSet).sort();

    // Crear select de grado y buscador
    crearSelectGrado(grados, (grado) => {
        gradoSeleccionado = grado;
        mostrarLibrosFiltrados(gradoSeleccionado, textoBusqueda);
    });
    crearInputBusqueda((texto) => {
        textoBusqueda = texto;
        mostrarLibrosFiltrados(gradoSeleccionado, textoBusqueda);
    });

    // Mostrar todos al inicio
    mostrarLibrosFiltrados('', '');
}

// Iniciar cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', inicializarBiblioteca);