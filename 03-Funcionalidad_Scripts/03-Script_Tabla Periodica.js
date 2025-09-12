
// Datos de los elementos de la tabla periódica
// Lista completa de elementos de la tabla periódica
// Cada elemento: {number, symbol, name, type, mass, group, period, xpos, ypos}
// Tipos: alkali-metal, alkaline-earth-metal, transition-metal, post-transition-metal, metalloid, nonmetal, halogen, noble-gas, lanthanide, actinide
const elements = [
	{number: 1, symbol: 'H', name: 'Hidrógeno', type: 'nonmetal', mass: '1.008', group: 1, period: 1, xpos: 1, ypos: 1},
	{number: 2, symbol: 'He', name: 'Helio', type: 'noble-gas', mass: '4.0026', group: 18, period: 1, xpos: 18, ypos: 1},
	{number: 3, symbol: 'Li', name: 'Litio', type: 'alkali-metal', mass: '6.94', group: 1, period: 2, xpos: 1, ypos: 2},
	{number: 4, symbol: 'Be', name: 'Berilio', type: 'alkaline-earth-metal', mass: '9.0122', group: 2, period: 2, xpos: 2, ypos: 2},
	{number: 5, symbol: 'B', name: 'Boro', type: 'metalloid', mass: '10.81', group: 13, period: 2, xpos: 13, ypos: 2},
	{number: 6, symbol: 'C', name: 'Carbono', type: 'nonmetal', mass: '12.011', group: 14, period: 2, xpos: 14, ypos: 2},
	{number: 7, symbol: 'N', name: 'Nitrógeno', type: 'nonmetal', mass: '14.007', group: 15, period: 2, xpos: 15, ypos: 2},
	{number: 8, symbol: 'O', name: 'Oxígeno', type: 'nonmetal', mass: '15.999', group: 16, period: 2, xpos: 16, ypos: 2},
	{number: 9, symbol: 'F', name: 'Flúor', type: 'halogen', mass: '18.998', group: 17, period: 2, xpos: 17, ypos: 2},
	{number: 10, symbol: 'Ne', name: 'Neón', type: 'noble-gas', mass: '20.180', group: 18, period: 2, xpos: 18, ypos: 2},
	{number: 11, symbol: 'Na', name: 'Sodio', type: 'alkali-metal', mass: '22.990', group: 1, period: 3, xpos: 1, ypos: 3},
	{number: 12, symbol: 'Mg', name: 'Magnesio', type: 'alkaline-earth-metal', mass: '24.305', group: 2, period: 3, xpos: 2, ypos: 3},
	{number: 13, symbol: 'Al', name: 'Aluminio', type: 'post-transition-metal', mass: '26.982', group: 13, period: 3, xpos: 13, ypos: 3},
	{number: 14, symbol: 'Si', name: 'Silicio', type: 'metalloid', mass: '28.085', group: 14, period: 3, xpos: 14, ypos: 3},
	{number: 15, symbol: 'P', name: 'Fósforo', type: 'nonmetal', mass: '30.974', group: 15, period: 3, xpos: 15, ypos: 3},
	{number: 16, symbol: 'S', name: 'Azufre', type: 'nonmetal', mass: '32.06', group: 16, period: 3, xpos: 16, ypos: 3},
	{number: 17, symbol: 'Cl', name: 'Cloro', type: 'halogen', mass: '35.45', group: 17, period: 3, xpos: 17, ypos: 3},
	{number: 18, symbol: 'Ar', name: 'Argón', type: 'noble-gas', mass: '39.948', group: 18, period: 3, xpos: 18, ypos: 3},
	{number: 19, symbol: 'K', name: 'Potasio', type: 'alkali-metal', mass: '39.098', group: 1, period: 4, xpos: 1, ypos: 4},
	{number: 20, symbol: 'Ca', name: 'Calcio', type: 'alkaline-earth-metal', mass: '40.078', group: 2, period: 4, xpos: 2, ypos: 4},
	{number: 21, symbol: 'Sc', name: 'Escandio', type: 'transition-metal', mass: '44.956', group: 3, period: 4, xpos: 3, ypos: 4},
	{number: 22, symbol: 'Ti', name: 'Titanio', type: 'transition-metal', mass: '47.867', group: 4, period: 4, xpos: 4, ypos: 4},
	{number: 23, symbol: 'V', name: 'Vanadio', type: 'transition-metal', mass: '50.942', group: 5, period: 4, xpos: 5, ypos: 4},
	{number: 24, symbol: 'Cr', name: 'Cromo', type: 'transition-metal', mass: '51.996', group: 6, period: 4, xpos: 6, ypos: 4},
	{number: 25, symbol: 'Mn', name: 'Manganeso', type: 'transition-metal', mass: '54.938', group: 7, period: 4, xpos: 7, ypos: 4},
	{number: 26, symbol: 'Fe', name: 'Hierro', type: 'transition-metal', mass: '55.845', group: 8, period: 4, xpos: 8, ypos: 4},
	{number: 27, symbol: 'Co', name: 'Cobalto', type: 'transition-metal', mass: '58.933', group: 9, period: 4, xpos: 9, ypos: 4},
	{number: 28, symbol: 'Ni', name: 'Niquel', type: 'transition-metal', mass: '58.693', group: 10, period: 4, xpos: 10, ypos: 4},
	{number: 29, symbol: 'Cu', name: 'Cobre', type: 'transition-metal', mass: '63.546', group: 11, period: 4, xpos: 11, ypos: 4},
	{number: 30, symbol: 'Zn', name: 'Zinc', type: 'post-transition-metal', mass: '65.38', group: 12, period: 4, xpos: 12, ypos: 4},
	{number: 31, symbol: 'Ga', name: 'Galio', type: 'post-transition-metal', mass: '69.723', group: 13, period: 4, xpos: 13, ypos: 4},
	{number: 32, symbol: 'Ge', name: 'Germanio', type: 'metalloid', mass: '72.630', group: 14, period: 4, xpos: 14, ypos: 4},
	{number: 33, symbol: 'As', name: 'Arsénico', type: 'metalloid', mass: '74.922', group: 15, period: 4, xpos: 15, ypos: 4},
	{number: 34, symbol: 'Se', name: 'Selenio', type: 'nonmetal', mass: '78.971', group: 16, period: 4, xpos: 16, ypos: 4},
	{number: 35, symbol: 'Br', name: 'Bromo', type: 'halogen', mass: '79.904', group: 17, period: 4, xpos: 17, ypos: 4},
	{number: 36, symbol: 'Kr', name: 'Kriptón', type: 'noble-gas', mass: '83.798', group: 18, period: 4, xpos: 18, ypos: 4},
	{number: 37, symbol: 'Rb', name: 'Rubidio', type: 'alkali-metal', mass: '85.468', group: 1, period: 5, xpos: 1, ypos: 5},
	{number: 38, symbol: 'Sr', name: 'Estroncio', type: 'alkaline-earth-metal', mass: '87.62', group: 2, period: 5, xpos: 2, ypos: 5},
	{number: 39, symbol: 'Y', name: 'Itrio', type: 'transition-metal', mass: '88.906', group: 3, period: 5, xpos: 3, ypos: 5},
	{number: 40, symbol: 'Zr', name: 'Circonio', type: 'transition-metal', mass: '91.224', group: 4, period: 5, xpos: 4, ypos: 5},
	{number: 41, symbol: 'Nb', name: 'Niobio', type: 'transition-metal', mass: '92.906', group: 5, period: 5, xpos: 5, ypos: 5},
	{number: 42, symbol: 'Mo', name: 'Molibdeno', type: 'transition-metal', mass: '95.95', group: 6, period: 5, xpos: 6, ypos: 5},
	{number: 43, symbol: 'Tc', name: 'Tecnecio', type: 'transition-metal', mass: '98', group: 7, period: 5, xpos: 7, ypos: 5},
	{number: 44, symbol: 'Ru', name: 'Rutenio', type: 'transition-metal', mass: '101.07', group: 8, period: 5, xpos: 8, ypos: 5},
	{number: 45, symbol: 'Rh', name: 'Rodio', type: 'transition-metal', mass: '102.91', group: 9, period: 5, xpos: 9, ypos: 5},
	{number: 46, symbol: 'Pd', name: 'Paladio', type: 'transition-metal', mass: '106.42', group: 10, period: 5, xpos: 10, ypos: 5},
	{number: 47, symbol: 'Ag', name: 'Plata', type: 'transition-metal', mass: '107.87', group: 11, period: 5, xpos: 11, ypos: 5},
	{number: 48, symbol: 'Cd', name: 'Cadmio', type: 'post-transition-metal', mass: '112.41', group: 12, period: 5, xpos: 12, ypos: 5},
	{number: 49, symbol: 'In', name: 'Indio', type: 'post-transition-metal', mass: '114.82', group: 13, period: 5, xpos: 13, ypos: 5},
	{number: 50, symbol: 'Sn', name: 'Estaño', type: 'post-transition-metal', mass: '118.71', group: 14, period: 5, xpos: 14, ypos: 5},
	{number: 51, symbol: 'Sb', name: 'Antimonio', type: 'metalloid', mass: '121.76', group: 15, period: 5, xpos: 15, ypos: 5},
	{number: 52, symbol: 'Te', name: 'Telurio', type: 'metalloid', mass: '127.60', group: 16, period: 5, xpos: 16, ypos: 5},
	{number: 53, symbol: 'I', name: 'Yodo', type: 'halogen', mass: '126.90', group: 17, period: 5, xpos: 17, ypos: 5},
	{number: 54, symbol: 'Xe', name: 'Xenón', type: 'noble-gas', mass: '131.29', group: 18, period: 5, xpos: 18, ypos: 5},
	{number: 55, symbol: 'Cs', name: 'Cesio', type: 'alkali-metal', mass: '132.91', group: 1, period: 6, xpos: 1, ypos: 6},
	{number: 56, symbol: 'Ba', name: 'Bario', type: 'alkaline-earth-metal', mass: '137.33', group: 2, period: 6, xpos: 2, ypos: 6},
	{number: 57, symbol: 'La', name: 'Lantano', type: 'lanthanide', mass: '138.91', group: 3, period: 6, xpos: 3, ypos: 9},
	{number: 58, symbol: 'Ce', name: 'Cerio', type: 'lanthanide', mass: '140.12', group: 3, period: 6, xpos: 4, ypos: 9},
	{number: 59, symbol: 'Pr', name: 'Praseodimio', type: 'lanthanide', mass: '140.91', group: 3, period: 6, xpos: 5, ypos: 9},
	{number: 60, symbol: 'Nd', name: 'Neodimio', type: 'lanthanide', mass: '144.24', group: 3, period: 6, xpos: 6, ypos: 9},
	{number: 61, symbol: 'Pm', name: 'Prometio', type: 'lanthanide', mass: '145', group: 3, period: 6, xpos: 7, ypos: 9},
	{number: 62, symbol: 'Sm', name: 'Samario', type: 'lanthanide', mass: '150.36', group: 3, period: 6, xpos: 8, ypos: 9},
	{number: 63, symbol: 'Eu', name: 'Europio', type: 'lanthanide', mass: '151.98', group: 3, period: 6, xpos: 9, ypos: 9},
	{number: 64, symbol: 'Gd', name: 'Gadolinio', type: 'lanthanide', mass: '157.25', group: 3, period: 6, xpos: 10, ypos: 9},
	{number: 65, symbol: 'Tb', name: 'Terbio', type: 'lanthanide', mass: '158.93', group: 3, period: 6, xpos: 11, ypos: 9},
	{number: 66, symbol: 'Dy', name: 'Disprosio', type: 'lanthanide', mass: '162.50', group: 3, period: 6, xpos: 12, ypos: 9},
	{number: 67, symbol: 'Ho', name: 'Holmio', type: 'lanthanide', mass: '164.93', group: 3, period: 6, xpos: 13, ypos: 9},
	{number: 68, symbol: 'Er', name: 'Erbio', type: 'lanthanide', mass: '167.26', group: 3, period: 6, xpos: 14, ypos: 9},
	{number: 69, symbol: 'Tm', name: 'Tulio', type: 'lanthanide', mass: '168.93', group: 3, period: 6, xpos: 15, ypos: 9},
	{number: 70, symbol: 'Yb', name: 'Iterbio', type: 'lanthanide', mass: '173.05', group: 3, period: 6, xpos: 16, ypos: 9},
	{number: 71, symbol: 'Lu', name: 'Lutecio', type: 'lanthanide', mass: '174.97', group: 3, period: 6, xpos: 17, ypos: 9},
	{number: 72, symbol: 'Hf', name: 'Hafnio', type: 'transition-metal', mass: '178.49', group: 4, period: 6, xpos: 4, ypos: 6},
	{number: 73, symbol: 'Ta', name: 'Tántalo', type: 'transition-metal', mass: '180.95', group: 5, period: 6, xpos: 5, ypos: 6},
	{number: 74, symbol: 'W', name: 'Wolframio', type: 'transition-metal', mass: '183.84', group: 6, period: 6, xpos: 6, ypos: 6},
	{number: 75, symbol: 'Re', name: 'Renio', type: 'transition-metal', mass: '186.21', group: 7, period: 6, xpos: 7, ypos: 6},
	{number: 76, symbol: 'Os', name: 'Osmio', type: 'transition-metal', mass: '190.23', group: 8, period: 6, xpos: 8, ypos: 6},
	{number: 77, symbol: 'Ir', name: 'Iridio', type: 'transition-metal', mass: '192.22', group: 9, period: 6, xpos: 9, ypos: 6},
	{number: 78, symbol: 'Pt', name: 'Platino', type: 'transition-metal', mass: '195.08', group: 10, period: 6, xpos: 10, ypos: 6},
	{number: 79, symbol: 'Au', name: 'Oro', type: 'transition-metal', mass: '196.97', group: 11, period: 6, xpos: 11, ypos: 6},
	{number: 80, symbol: 'Hg', name: 'Mercurio', type: 'post-transition-metal', mass: '200.59', group: 12, period: 6, xpos: 12, ypos: 6},
	{number: 81, symbol: 'Tl', name: 'Talio', type: 'post-transition-metal', mass: '204.38', group: 13, period: 6, xpos: 13, ypos: 6},
	{number: 82, symbol: 'Pb', name: 'Plomo', type: 'post-transition-metal', mass: '207.2', group: 14, period: 6, xpos: 14, ypos: 6},
	{number: 83, symbol: 'Bi', name: 'Bismuto', type: 'post-transition-metal', mass: '208.98', group: 15, period: 6, xpos: 15, ypos: 6},
	{number: 84, symbol: 'Po', name: 'Polonio', type: 'post-transition-metal', mass: '[209]', group: 16, period: 6, xpos: 16, ypos: 6},
	{number: 85, symbol: 'At', name: 'Astato', type: 'halogen', mass: '[210]', group: 17, period: 6, xpos: 17, ypos: 6},
	{number: 86, symbol: 'Rn', name: 'Radón', type: 'noble-gas', mass: '[222]', group: 18, period: 6, xpos: 18, ypos: 6},
	{number: 87, symbol: 'Fr', name: 'Francio', type: 'alkali-metal', mass: '[223]', group: 1, period: 7, xpos: 1, ypos: 7},
	{number: 88, symbol: 'Ra', name: 'Radio', type: 'alkaline-earth-metal', mass: '[226]', group: 2, period: 7, xpos: 2, ypos: 7},
	{number: 89, symbol: 'Ac', name: 'Actinio', type: 'actinide', mass: '227', group: 3, period: 7, xpos: 3, ypos: 10},
	{number: 90, symbol: 'Th', name: 'Torio', type: 'actinide', mass: '232.04', group: 3, period: 7, xpos: 4, ypos: 10},
	{number: 91, symbol: 'Pa', name: 'Protactinio', type: 'actinide', mass: '231.04', group: 3, period: 7, xpos: 5, ypos: 10},
	{number: 92, symbol: 'U', name: 'Uranio', type: 'actinide', mass: '238.03', group: 3, period: 7, xpos: 6, ypos: 10},
	{number: 93, symbol: 'Np', name: 'Neptunio', type: 'actinide', mass: '237', group: 3, period: 7, xpos: 7, ypos: 10},
	{number: 94, symbol: 'Pu', name: 'Plutonio', type: 'actinide', mass: '244', group: 3, period: 7, xpos: 8, ypos: 10},
	{number: 95, symbol: 'Am', name: 'Americio', type: 'actinide', mass: '243', group: 3, period: 7, xpos: 9, ypos: 10},
	{number: 96, symbol: 'Cm', name: 'Curio', type: 'actinide', mass: '247', group: 3, period: 7, xpos: 10, ypos: 10},
	{number: 97, symbol: 'Bk', name: 'Berkelio', type: 'actinide', mass: '247', group: 3, period: 7, xpos: 11, ypos: 10},
	{number: 98, symbol: 'Cf', name: 'Californio', type: 'actinide', mass: '251', group: 3, period: 7, xpos: 12, ypos: 10},
	{number: 99, symbol: 'Es', name: 'Einstenio', type: 'actinide', mass: '252', group: 3, period: 7, xpos: 13, ypos: 10},
	{number: 100, symbol: 'Fm', name: 'Fermio', type: 'actinide', mass: '257', group: 3, period: 7, xpos: 14, ypos: 10},
	{number: 101, symbol: 'Md', name: 'Mendelevio', type: 'actinide', mass: '258', group: 3, period: 7, xpos: 15, ypos: 10},
	{number: 102, symbol: 'No', name: 'Nobelio', type: 'actinide', mass: '259', group: 3, period: 7, xpos: 16, ypos: 10},
	{number: 103, symbol: 'Lr', name: 'Lawrencio', type: 'actinide', mass: '266', group: 3, period: 7, xpos: 17, ypos: 10},
	{number: 104, symbol: 'Rf', name: 'Rutherfordio', type: 'transition-metal', mass: '[267]', group: 4, period: 7, xpos: 4, ypos: 7},
	{number: 105, symbol: 'Db', name: 'Dubnio', type: 'transition-metal', mass: '[270]', group: 5, period: 7, xpos: 5, ypos: 7},
	{number: 106, symbol: 'Sg', name: 'Seaborgio', type: 'transition-metal', mass: '[271]', group: 6, period: 7, xpos: 6, ypos: 7},
	{number: 107, symbol: 'Bh', name: 'Bohrio', type: 'transition-metal', mass: '[270]', group: 7, period: 7, xpos: 7, ypos: 7},
	{number: 108, symbol: 'Hs', name: 'Hasio', type: 'transition-metal', mass: '[277]', group: 8, period: 7, xpos: 8, ypos: 7},
	{number: 109, symbol: 'Mt', name: 'Meitnerio', type: 'unknown', mass: '[278]', group: 9, period: 7, xpos: 9, ypos: 7},
	{number: 110, symbol: 'Ds', name: 'Darmstatio', type: 'unknown', mass: '[281]', group: 10, period: 7, xpos: 10, ypos: 7},
	{number: 111, symbol: 'Rg', name: 'Roentgenio', type: 'unknown', mass: '[282]', group: 11, period: 7, xpos: 11, ypos: 7},
	{number: 112, symbol: 'Cn', name: 'Copernicio', type: 'post-transition-metal', mass: '[285]', group: 12, period: 7, xpos: 12, ypos: 7},
	{number: 113, symbol: 'Nh', name: 'Nihonio', type: 'post-transition-metal', mass: '[286]', group: 13, period: 7, xpos: 13, ypos: 7},
	{number: 114, symbol: 'Fl', name: 'Flerovio', type: 'post-transition-metal', mass: '[289]', group: 14, period: 7, xpos: 14, ypos: 7},
	{number: 115, symbol: 'Mc', name: 'Moscovio', type: 'post-transition-metal', mass: '[290]', group: 15, period: 7, xpos: 15, ypos: 7},
	{number: 116, symbol: 'Lv', name: 'Livermorio', type: 'post-transition-metal', mass: '[293]', group: 16, period: 7, xpos: 16, ypos: 7},
	{number: 117, symbol: 'Ts', name: 'Teneso', type: 'halogen', mass: '[294]', group: 17, period: 7, xpos: 17, ypos: 7},
	{number: 118, symbol: 'Og', name: 'Oganessón', type: 'noble-gas', mass: '[294]', group: 18, period: 7, xpos: 18, ypos: 7},
];

const table = document.querySelector('.periodic-table');
const details = document.getElementById('elementDetails');

function createElementCell(element) {
	const cell = document.createElement('div');
	cell.className = `element ${element.type}`;
	cell.innerHTML = `
		<span class="number">${element.number}</span>
		<span class="symbol">${element.symbol}</span>
		<span class="name">${element.name}</span>
	`;
	cell.addEventListener('click', () => showDetails(element));
	return cell;
}

function showDetails(element) {
	details.innerHTML = `
		<div class="details-content">
			<h2>${element.name} (${element.symbol})</h2>
			<p><strong>Número atómico:</strong> ${element.number}</p>
			<p><strong>Masa atómica:</strong> ${element.mass}</p>
			<p><strong>Grupo:</strong> ${element.group}</p>
			<p><strong>Período:</strong> ${element.period}</p>
			<p><strong>Tipo:</strong> ${getTypeName(element.type)}</p>
		</div>
	`;
}

function getTypeName(type) {
	switch(type) {
		case 'nonmetal': return 'No metal';
		case 'noble-gas': return 'Gas noble';
		case 'alkali-metal': return 'Metal alcalino';
		case 'alkaline-earth-metal': return 'Metal alcalinotérreo';
		case 'metalloid': return 'Metaloide';
		case 'halogen': return 'Halógeno';
		case 'post-transition-metal': return 'Metal del bloque p';
		case 'transition-metal': return 'Metal de transición';
		case 'lanthanide': return 'Lantánido';
		case 'actinide': return 'Actínido';
		default: return 'Otro';
	}
}

function renderTable() {
	table.innerHTML = '';
	// 7 filas (periodos), 18 columnas (grupos)
	for (let i = 0; i < elements.length; i++) {
		const el = elements[i];
		table.appendChild(createElementCell(el));
	}
}

renderTable();
