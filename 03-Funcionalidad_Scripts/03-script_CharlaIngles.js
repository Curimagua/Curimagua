
const SUPABASE_URL = 'https://pvodzmivnvfouatdtdsu.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2b2R6bWl2bnZmb3VhdGR0ZHN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU2NDk5MDMsImV4cCI6MjA3MTIyNTkwM30.RsYFo0xbCBP9X9weJy1NYHLVzy6T8R5xdF7MldbNV_s';

(async () => {
	const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm');
	const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

	// --- UI Elements ---
	const grid = document.querySelector('.articles-grid');
	// Insertar controles de paginación y búsqueda si no existen
	let controls = document.getElementById('dictionary-controls');
	if (!controls) {
		controls = document.createElement('div');
		controls.id = 'dictionary-controls';
		controls.style = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;gap:1rem;flex-wrap:wrap;';
		controls.innerHTML = `
			<div style="flex:1;min-width:200px;">
				<input id="search-word" type="text" placeholder="Buscar palabra(s)..." style="width:100%;padding:0.5rem;border-radius:5px;border:1px solid #ccc;">
			</div>
			<div style="display:flex;gap:0.5rem;align-items:center;">
				<button id="prev-page" style="padding:0.5rem 1rem;">Anterior</button>
				<span id="page-info"></span>
				<button id="next-page" style="padding:0.5rem 1rem;">Siguiente</button>
			</div>
		`;
		grid.parentNode.insertBefore(controls, grid);
	}

	// --- Estado de paginación y búsqueda ---
	let page = 1;
	const pageSize = 25;
	let totalPages = 1;
	let searchTerm = '';

	// --- Función para cargar palabras ---
	async function loadDictionary() {
		grid.innerHTML = '<p>Cargando...</p>';
		let query = supabase
			.from('english_dictionary')
			.select('id, word, pos, def', { count: 'exact' })
			.order('word', { ascending: true })
			.range((page-1)*pageSize, page*pageSize-1);

		if (searchTerm.trim() !== '') {
			const terms = searchTerm.trim().split(/\s+/);
			query = query.ilike('word', `%${terms[0]}%`);
		}

		const { data, error, count } = await query;

		if (error) {
			grid.innerHTML = '<p>Error al cargar el diccionario.</p>';
			return;
		}

		if (!data || data.length === 0) {
			grid.innerHTML = '<p>No se encontraron palabras.</p>';
			document.getElementById('page-info').textContent = '';
			return;
		}

		totalPages = count ? Math.ceil(count / pageSize) : 1;
		document.getElementById('page-info').textContent = `Página ${page} de ${totalPages}`;

		grid.innerHTML = data.map(row => `
			<div class="article-card">
				<div class="article-content">
					<h4>${row.word}</h4>
					<p><em>${row.pos || ''}</em></p>
					<p class="excerpt">${row.def}</p>
				</div>
			</div>
		`).join('');
	}

	// --- Eventos de paginación ---
	document.getElementById('prev-page').onclick = () => {
		if (page > 1) {
			page--;
			loadDictionary();
		}
	};
	document.getElementById('next-page').onclick = () => {
		if (page < totalPages) {
			page++;
			loadDictionary();
		}
	};

	// --- Evento de búsqueda ---
	document.getElementById('search-word').oninput = (e) => {
		searchTerm = e.target.value;
		page = 1;
		loadDictionary();
	};

	// --- Cargar la primera página ---
	loadDictionary();

})();
