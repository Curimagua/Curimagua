
// EduardoScript - Intérprete final, robusto y expandido para niños
document.addEventListener('DOMContentLoaded', () => {
	const editor = document.getElementById('pseudocode-editor');
	const btnRun = document.getElementById('btn-run');
	const btnClear = document.getElementById('btn-clear');
	const btnExample = document.getElementById('btn-example');
	const output = document.getElementById('text-output');
	const canvas = document.getElementById('drawing-canvas');
	const ctx = canvas.getContext('2d');

	let variables = {};
	let objetos = {};
	let gravedadActiva = false;
	let gravedadInterval = null;
	let simulacionesActivas = {};


	function limpiarCanvas() {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
	}

	function detenerTodasSimulaciones() {
		detenerGravedad();
		for (let key in simulacionesActivas) {
			clearInterval(simulacionesActivas[key]);
		}
		simulacionesActivas = {};
		for (let key in animacionesActivas) {
			clearInterval(animacionesActivas[key]);
		}
		animacionesActivas = {};
		for (let nombre in objetos) {
			if (objetos[nombre].orbitaInterval) clearInterval(objetos[nombre].orbitaInterval);
			if (objetos[nombre].aleatorioInterval) clearInterval(objetos[nombre].aleatorioInterval);
		}
	}

	function mostrar(texto) {
		output.innerHTML += texto + '<br>';
		// Mostrar puntaje y ayuda en canvas si existe
		ctx.save();
		ctx.font = 'bold 18px Arial';
		ctx.fillStyle = 'black';
		if (variables['puntaje'] !== undefined) {
			ctx.fillText('Puntaje: ' + variables['puntaje'], 10, 25);
		}
		ctx.font = 'italic 13px Arial';
		ctx.fillStyle = '#888';
		ctx.fillText('EduardoScript vFinal - Usa "ayuda" para ver comandos', 10, canvas.height - 10);
		ctx.restore();
	}

	// Traducción de colores en español a CSS
	const coloresTraducidos = {
		rojo: 'red', azul: 'blue', verde: 'green', amarillo: 'yellow', negro: 'black', blanco: 'white', rosa: 'pink', naranja: 'orange', morado: 'purple', gris: 'gray', marron: 'brown', celeste: 'skyblue', violeta: 'violet', dorado: 'gold', plata: 'silver', lima: 'lime', cian: 'cyan', magenta: 'magenta', coral: 'coral', aqua: 'aqua', fucsia: 'fuchsia', beige: 'beige', oliva: 'olive', turquesa: 'turquoise', lavanda: 'lavender', mostaza: 'goldenrod', vino: 'maroon', salmon: 'salmon', chocolate: 'chocolate', esmeralda: 'mediumseagreen', perla: 'seashell', arena: 'wheat', cobre: 'peru', carmin: 'crimson', aguamarina: 'aquamarine', pistacho: 'yellowgreen', azur: 'azure', índigo: 'indigo', cyan: 'cyan', fucsia: 'fuchsia', oro: 'gold', plata: 'silver', marrón: 'brown', gris: 'gray', violeta: 'violet', lila: 'plum', lavanda: 'lavender', esmeralda: 'mediumseagreen', coral: 'coral', chocolate: 'chocolate', mostaza: 'goldenrod', turquesa: 'turquoise', perla: 'seashell', arena: 'wheat', cobre: 'peru', carmín: 'crimson', pistacho: 'yellowgreen', azur: 'azure', índigo: 'indigo', lima: 'lime', aqua: 'aqua', beige: 'beige', oliva: 'olive', vino: 'maroon', salmon: 'salmon', carmin: 'crimson', aguamarina: 'aquamarine', pistacho: 'yellowgreen', azur: 'azure', índigo: 'indigo', lila: 'plum', lavanda: 'lavender', esmeralda: 'mediumseagreen', coral: 'coral', chocolate: 'chocolate', mostaza: 'goldenrod', turquesa: 'turquoise', perla: 'seashell', arena: 'wheat', cobre: 'peru', carmín: 'crimson', pistacho: 'yellowgreen', azur: 'azure', índigo: 'indigo'
	};
	function traducirColor(color) {
		if (!color) return 'black';
		color = color.toLowerCase();
		return coloresTraducidos[color] || color;
	}
	function dibujarFigura(tipo, color, x = null, y = null, tam = 40) {
		ctx.save();
		let colorCss = traducirColor(color);
		ctx.fillStyle = colorCss;
		ctx.strokeStyle = colorCss;
		ctx.lineWidth = 2;
		// Centro por defecto
		if (x === null) x = canvas.width / 2;
		if (y === null) y = canvas.height / 2;
		switch (tipo) {
			case 'circulo':
				ctx.beginPath();
				ctx.arc(x, y, tam, 0, 2 * Math.PI);
				ctx.fill();
				break;
			case 'cuadrado':
				ctx.fillRect(x - tam, y - tam, tam * 2, tam * 2);
				break;
			case 'triangulo':
				ctx.beginPath();
				ctx.moveTo(x, y - tam);
				ctx.lineTo(x - tam, y + tam);
				ctx.lineTo(x + tam, y + tam);
				ctx.closePath();
				ctx.fill();
				break;
			case 'estrella':
				ctx.beginPath();
				for (let i = 0; i < 5; i++) {
					ctx.lineTo(
						x + tam * Math.cos((18 + i * 72) * Math.PI / 180),
						y - tam * Math.sin((18 + i * 72) * Math.PI / 180)
					);
					ctx.lineTo(
						x + (tam/2) * Math.cos((54 + i * 72) * Math.PI / 180),
						y - (tam/2) * Math.sin((54 + i * 72) * Math.PI / 180)
					);
				}
				ctx.closePath();
				ctx.fill();
				break;
			case 'corazon':
				ctx.beginPath();
				ctx.moveTo(x, y + tam/2);
				ctx.bezierCurveTo(x + tam, y - tam/2, x + tam, y + tam, x, y + tam*1.2);
				ctx.bezierCurveTo(x - tam, y + tam, x - tam, y - tam/2, x, y + tam/2);
				ctx.closePath();
				ctx.fill();
				break;
			case 'linea':
				ctx.beginPath();
				ctx.moveTo(x, y);
				ctx.lineTo(x + tam, y + tam);
				ctx.stroke();
				break;
			case 'arco':
				ctx.beginPath();
				ctx.arc(x, y, tam, 0, Math.PI);
				ctx.stroke();
				break;
			case 'poligono':
				ctx.beginPath();
				let lados = 5;
				for (let i = 0; i <= lados; i++) {
					let ang = (2 * Math.PI / lados) * i;
					let px = x + tam * Math.cos(ang);
					let py = y + tam * Math.sin(ang);
					if (i === 0) ctx.moveTo(px, py);
					else ctx.lineTo(px, py);
				}
				ctx.closePath();
				ctx.stroke();
				break;
			case 'hexagono':
				ctx.beginPath();
				for (let i = 0; i <= 6; i++) {
					let ang = (2 * Math.PI / 6) * i;
					let px = x + tam * Math.cos(ang);
					let py = y + tam * Math.sin(ang);
					if (i === 0) ctx.moveTo(px, py);
					else ctx.lineTo(px, py);
				}
				ctx.closePath();
				ctx.stroke();
				break;
			case 'rombo':
				ctx.beginPath();
				ctx.moveTo(x, y - tam);
				ctx.lineTo(x + tam, y);
				ctx.lineTo(x, y + tam);
				ctx.lineTo(x - tam, y);
				ctx.closePath();
				ctx.stroke();
				break;
			case 'ovalo':
				ctx.save();
				ctx.translate(x, y);
				ctx.scale(1.5, 1);
				ctx.beginPath();
				ctx.arc(0, 0, tam, 0, 2 * Math.PI);
				ctx.restore();
				ctx.fill();
				break;
		}
		// ayuda
		if (/^ayuda$/.test(linea)) {
			mostrar('Comandos principales:');
			mostrar('Variables: mi_num = 5, mi_texto = "Hola"');
			mostrar('mostrar "texto" | sumar 2 + 3 | restar 5 - 2 | multiplicar 4 * 6 | dividir 8 / 2 | potencia 2 ^ 3');
			mostrar('dibujar circulo rojo en 100 150 tamaño 30');
			mostrar('crear objeto bola circulo rojo en 100 50 tamaño 20 gravedad');
			mostrar('mover objeto bola a 200 100');
			mostrar('simular orbita bola 200 150 radio 80 velocidad 0.05');
			mostrar('simular rebote bola fric 0.98 rebote 0.8');
			mostrar('simular browniano bola');
			mostrar('simular onda amplitud 40 frecuencia 1 velocidad 0.1 color azul');
			mostrar('simular crecimiento p0 10 r 0.2 k 100 pasos 50');
			mostrar('simular caida bola g 9.8 aire');
			mostrar('graficar funcion Math.sin(x) color morado');
			mostrar('animar bola dx 5 dy 0 pasos 20 ms 30');
			mostrar('explosion en 200 150 color rojo');
			mostrar('crear jugador heroe en 200 250 color azul tamaño 20');
			mostrar('mover jugador heroe con teclas');
			mostrar('aumentar puntaje | mostrar puntaje');
			mostrar('¡Y mucho más!');
			return;
		}
		ctx.restore();
	}

	// --- Simulación de gravedad y colisión ---
	function simularGravedad() {
		if (gravedadInterval) clearInterval(gravedadInterval);
		gravedadInterval = setInterval(() => {
			let colision = false;
			for (let nombre in objetos) {
				let obj = objetos[nombre];
				if (!obj.gravedad) continue;
				if (typeof obj.vy !== 'number') obj.vy = 0;
				obj.vy += 0.5; // gravedad
				obj.y += obj.vy;
				// Colisión con suelo
				if (obj.y + obj.tam > canvas.height) {
					obj.y = canvas.height - obj.tam;
					obj.vy *= -0.6; // rebote
					colision = true;
				}
			}
			// Redibujar
			limpiarCanvas();
			for (let nombre in objetos) {
				let obj = objetos[nombre];
				dibujarFigura(obj.tipo, obj.color, obj.x, obj.y, obj.tam);
			}
		}, 30);
	}

	function detenerGravedad() {
		if (gravedadInterval) clearInterval(gravedadInterval);
	}

	// --- Interprete ---
	// --- Bucles y condicionales ---
	// --- Esperar (pausa) y temporizadores ---
	function esperarSegundos(segundos) {
		return new Promise(resolve => setTimeout(resolve, segundos * 1000));
	}

	// --- Evaluar expresiones simples (suma, resta, concatenación) ---
	function evalExpr(expr) {
		// Reemplazar variables
		expr = expr.replace(/[a-zA-Z_ñÑáéíóúÁÉÍÓÚ0-9]+/g, m => {
			if (variables[m] !== undefined) return JSON.stringify(variables[m]);
			return m;
		});
		try {
			// eslint-disable-next-line no-eval
			return eval(expr);
		} catch {
			return expr;
		}
	}

	async function interpretarBloques(lineas) {
		let i = 0;
		let romperBucle = false;
		function evalCond(cond) {
			// Solo soporta comparaciones simples: a > b, a < b, a == b, a >= b, a <= b
			let m = cond.match(/^([a-zA-Z0-9_]+)\s*([><=!]+)\s*([a-zA-Z0-9_"']+)$/);
			if (!m) return false;
			let a = variables[m[1]] !== undefined ? variables[m[1]] : Number(m[1]);
			let b = variables[m[3]] !== undefined ? variables[m[3]] : Number(m[3].replace(/['"]/g, ''));
			switch (m[2]) {
				case '>': return a > b;
				case '<': return a < b;
				case '==': return a == b;
				case '>=': return a >= b;
				case '<=': return a <= b;
				case '!=': return a != b;
			}
			return false;
		}
		while (i < lineas.length) {
			let linea = lineas[i].trim();
			if (/^repetir (\d+) veces$/.test(linea)) {
				let n = Number(linea.match(/^repetir (\d+) veces$/)[1]);
				let bloque = [];
				i++;
				while (i < lineas.length && !/^fin repetir$/.test(lineas[i].trim())) {
					bloque.push(lineas[i]);
					i++;
				}
				for (let j = 0; j < n; j++) {
					romperBucle = false;
					await interpretarBloques(bloque);
					if (romperBucle) break;
				}
			} else if (/^si /.test(linea)) {
				let cond = linea.replace(/^si /, '');
				let bloqueSi = [];
				let bloqueSino = [];
				let enSino = false;
				i++;
				while (i < lineas.length && !/^fin si$/.test(lineas[i].trim())) {
					if (/^sino$/.test(lineas[i].trim())) {
						enSino = true;
						i++;
						continue;
					}
					if (!enSino) bloqueSi.push(lineas[i]);
					else bloqueSino.push(lineas[i]);
					i++;
				}
				if (evalCond(cond)) {
					await interpretarBloques(bloqueSi);
				} else {
					await interpretarBloques(bloqueSino);
				}
			} else if (/^esperar (\d+) segundos$/.test(linea)) {
				let s = Number(linea.match(/^esperar (\d+) segundos$/)[1]);
				await esperarSegundos(s);
			} else if (/^romper bucle$/.test(linea)) {
				romperBucle = true;
				break;
			} else {
				interpretarLinea(linea);
			}
			i++;
		}
	}

	// --- Simulaciones extra ---
	function simularOrbita(nombre, centroX, centroY, radio, velocidad) {
		if (!objetos[nombre]) return;
		let angulo = 0;
		if (objetos[nombre].orbitaInterval) clearInterval(objetos[nombre].orbitaInterval);
		objetos[nombre].orbitaInterval = setInterval(() => {
			angulo += velocidad;
			objetos[nombre].x = centroX + radio * Math.cos(angulo);
			objetos[nombre].y = centroY + radio * Math.sin(angulo);
			limpiarCanvas();
			for (let n in objetos) {
				let obj = objetos[n];
				dibujarFigura(obj.tipo, obj.color, obj.x, obj.y, obj.tam);
			}
		}, 30);
	}
	function simularMovimientoAleatorio(nombre) {
		if (!objetos[nombre]) return;
		if (objetos[nombre].aleatorioInterval) clearInterval(objetos[nombre].aleatorioInterval);
		objetos[nombre].aleatorioInterval = setInterval(() => {
			objetos[nombre].x += Math.floor(Math.random()*11)-5;
			objetos[nombre].y += Math.floor(Math.random()*11)-5;
			limpiarCanvas();
			for (let n in objetos) {
				let obj = objetos[n];
				dibujarFigura(obj.tipo, obj.color, obj.x, obj.y, obj.tam);
			}
		}, 60);
	}

	// --- Sonidos ---
	function reproducirSonido(tipo) {
		let url = '';
		if (tipo === 'beep') url = 'https://cdn.pixabay.com/audio/2022/07/26/audio_124bfae7b2.mp3';
		if (tipo === 'aplausos') url = 'https://cdn.pixabay.com/audio/2022/03/15/audio_115b9b4b7c.mp3';
		if (tipo === 'campana') url = 'https://cdn.pixabay.com/audio/2022/03/15/audio_115b9b4b7c.mp3';
		if (url) {
			let audio = new Audio(url);
			audio.play();
		}
	}

	// --- Preguntar ---
	async function preguntarUsuario(pregunta) {
		return prompt(pregunta);
	}

	// --- Animaciones y videojuegos inspiradas en el avanzado ---
	let animacionesActivas = {};
	// Interpolación suave (easing)
	function easeInOut(t) {
		return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
	}
	// Animar movimiento con easing
	function animarObjeto(nombre, dx, dy, pasos, ms) {
		if (!objetos[nombre]) return;
		let paso = 0;
		let obj = objetos[nombre];
		let x0 = obj.x, y0 = obj.y;
		if (animacionesActivas[nombre]) clearInterval(animacionesActivas[nombre]);
		animacionesActivas[nombre] = setInterval(() => {
			let t = paso / pasos;
			let factor = easeInOut(t);
			obj.x = x0 + dx * paso;
			obj.y = y0 + dy * paso;
			limpiarCanvas();
			for (let n in objetos) {
				let o = objetos[n];
				dibujarFigura(o.tipo, o.color, o.x, o.y, o.tam);
			}
			paso++;
			if (paso > pasos) {
				clearInterval(animacionesActivas[nombre]);
				delete animacionesActivas[nombre];
			}
		}, ms);
	}
	// Animar a posición absoluta con easing
	function animarA(nombre, x2, y2, pasos, ms) {
		if (!objetos[nombre]) return;
		let obj = objetos[nombre];
		let x0 = obj.x, y0 = obj.y;
		let dx = (x2 - x0);
		let dy = (y2 - y0);
		let paso = 0;
		if (animacionesActivas[nombre]) clearInterval(animacionesActivas[nombre]);
		animacionesActivas[nombre] = setInterval(() => {
			let t = paso / pasos;
			let factor = easeInOut(t);
			obj.x = x0 + dx * factor;
			obj.y = y0 + dy * factor;
			limpiarCanvas();
			for (let n in objetos) {
				let o = objetos[n];
				dibujarFigura(o.tipo, o.color, o.x, o.y, o.tam);
			}
			paso++;
			if (paso > pasos) {
				obj.x = x2; obj.y = y2;
				clearInterval(animacionesActivas[nombre]);
				delete animacionesActivas[nombre];
			}
		}, ms);
	}
	// Animar color con interpolación
	function animarColor(nombre, colorFinal, pasos, ms) {
		if (!objetos[nombre]) return;
		let obj = objetos[nombre];
		let colorIni = traducirColor(obj.color);
		let colorFin = traducirColor(colorFinal);
		if (animacionesActivas[nombre + '_color']) clearInterval(animacionesActivas[nombre + '_color']);
		let paso = 0;
		animacionesActivas[nombre + '_color'] = setInterval(() => {
			obj.color = paso < pasos/2 ? colorIni : colorFin;
			limpiarCanvas();
			for (let n in objetos) {
				let o = objetos[n];
				dibujarFigura(o.tipo, o.color, o.x, o.y, o.tam);
			}
			paso++;
			if (paso > pasos) {
				obj.color = colorFin;
				clearInterval(animacionesActivas[nombre + '_color']);
				delete animacionesActivas[nombre + '_color'];
			}
		}, ms);
	}
	// Animar tamaño con interpolación
	function animarTam(nombre, tamFinal, pasos, ms) {
		if (!objetos[nombre]) return;
		let obj = objetos[nombre];
		let tamIni = obj.tam;
		let dtam = (tamFinal - tamIni);
		let paso = 0;
		if (animacionesActivas[nombre + '_tam']) clearInterval(animacionesActivas[nombre + '_tam']);
		animacionesActivas[nombre + '_tam'] = setInterval(() => {
			let t = paso / pasos;
			let factor = easeInOut(t);
			obj.tam = tamIni + dtam * factor;
			limpiarCanvas();
			for (let n in objetos) {
				let o = objetos[n];
				dibujarFigura(o.tipo, o.color, o.x, o.y, o.tam);
			}
			paso++;
			if (paso > pasos) {
				obj.tam = tamFinal;
				clearInterval(animacionesActivas[nombre + '_tam']);
				delete animacionesActivas[nombre + '_tam'];
			}
		}, ms);
	}
	// Animar grupo de objetos
	function animarGrupo(tipo, dx, dy, pasos, ms) {
		for (let n in objetos) {
			if (objetos[n].tipo === tipo) {
				animarObjeto(n, dx, dy, pasos, ms);
			}
		}
	}
	// Detener animaciones
	function detenerAnimaciones(nombre = null) {
		if (nombre) {
			for (let key in animacionesActivas) {
				if (key.startsWith(nombre)) {
					clearInterval(animacionesActivas[key]);
					delete animacionesActivas[key];
				}
			}
		} else {
			for (let key in animacionesActivas) {
				clearInterval(animacionesActivas[key]);
			}
			animacionesActivas = {};
		}
	}
	// Partículas mejoradas
	let particulas = [];
	function crearExplosion(x, y, color) {
		for (let i = 0; i < 15; i++) {
			particulas.push({
				x: x, y: y,
				vx: (Math.random() - 0.5) * 10,
				vy: (Math.random() - 0.5) * 10,
				color: color,
				life: 30,
				maxLife: 30,
				size: Math.random() * 5 + 2
			});
		}
	}
	function updateParticulas() {
		particulas = particulas.filter(p => {
			p.x += p.vx;
			p.y += p.vy;
			p.vx *= 0.98;
			p.vy *= 0.98;
			p.life--;
			return p.life > 0;
		});
	}
	function renderParticulas() {
		particulas.forEach(p => {
			const alpha = p.life / p.maxLife;
			ctx.save();
			ctx.globalAlpha = alpha;
			ctx.fillStyle = p.color;
			ctx.beginPath();
			ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
		});
	}

	function interpretarLinea(linea) {
		linea = linea.trim();
		if (linea === '') return;


		// Variables: mi_numero = 5 o expresiones
		let asignacion = linea.match(/^([a-zA-Z_ñÑáéíóúÁÉÍÓÚ0-9]+)\s*=\s*(.+)$/);
		if (asignacion) {
			let nombre = asignacion[1];
			let valor = asignacion[2];
			// Evaluar expresiones y concatenaciones
			if (/^".*"$/.test(valor) || /^'.*'$/.test(valor)) {
				variables[nombre] = valor.slice(1, -1);
			} else {
				variables[nombre] = evalExpr(valor);
			}
			return;
		}


		// mostrar "Hola" o expresiones
		let mostrarMatch = linea.match(/^mostrar\s+(.+)$/);
		if (mostrarMatch) {
			let texto = mostrarMatch[1];
			if (variables[texto] !== undefined) {
				mostrar(variables[texto]);
			} else if (/^".*"$/.test(texto) || /^'.*'$/.test(texto)) {
				mostrar(texto.slice(1, -1));
			} else {
				mostrar(evalExpr(texto));
			}
			return;
		}
		// preguntar "¿Tu nombre?"
		let preguntarMatch = linea.match(/^preguntar\s+"(.+)"$/);
		if (preguntarMatch) {
			let pregunta = preguntarMatch[1];
			preguntarUsuario(pregunta).then(resp => {
				variables['respuesta'] = resp;
				mostrar('Respuesta: ' + resp);
			});
			return;
		}

		// sonido beep/aplausos/campana
		let sonidoMatch = linea.match(/^sonido\s+(beep|aplausos|campana)$/);
		if (sonidoMatch) {
			reproducirSonido(sonidoMatch[1]);
			mostrar('Sonido: ' + sonidoMatch[1]);
			return;
		}

		// animar objeto: animar bola dx 5 dy 0 pasos 20 ms 30
		let animarMatch = linea.match(/^animar ([a-zA-Z0-9_]+) dx (-?\d+) dy (-?\d+) pasos (\d+) ms (\d+)$/);
		if (animarMatch) {
			let nombre = animarMatch[1];
			let dx = Number(animarMatch[2]);
			let dy = Number(animarMatch[3]);
			let pasos = Number(animarMatch[4]);
			let ms = Number(animarMatch[5]);
			animarObjeto(nombre, dx, dy, pasos, ms);
			mostrar('Animando ' + nombre);
			return;
		}
		// animar grupo: animargrupo circulo dx 5 dy 0 pasos 20 ms 30
		let animarGrupoMatch = linea.match(/^animargrupo ([a-zA-Z0-9_]+) dx (-?\d+) dy (-?\d+) pasos (\d+) ms (\d+)$/);
		if (animarGrupoMatch) {
			let tipo = animarGrupoMatch[1];
			let dx = Number(animarGrupoMatch[2]);
			let dy = Number(animarGrupoMatch[3]);
			let pasos = Number(animarGrupoMatch[4]);
			let ms = Number(animarGrupoMatch[5]);
			animarGrupo(tipo, dx, dy, pasos, ms);
			mostrar('Animando grupo ' + tipo);
			return;
		}
		// explosion en x y color color
		let explosionMatch = linea.match(/^explosion en (\d+) (\d+) color ([a-zA-Záéíóúñ]+)$/);
		if (explosionMatch) {
			let x = Number(explosionMatch[1]);
			let y = Number(explosionMatch[2]);
			let color = traducirColor(explosionMatch[3]);
			crearExplosion(x, y, color);
			mostrar('¡Explosión!');
			return;
		}
		// animar a: animar bola a 200 100 pasos 30 ms 20
		let animarAMatch = linea.match(/^animar ([a-zA-Z0-9_]+) a (\d+) (\d+) pasos (\d+) ms (\d+)$/);
		if (animarAMatch) {
			let nombre = animarAMatch[1];
			let x2 = Number(animarAMatch[2]);
			let y2 = Number(animarAMatch[3]);
			let pasos = Number(animarAMatch[4]);
			let ms = Number(animarAMatch[5]);
			animarA(nombre, x2, y2, pasos, ms);
			mostrar('Animando a posición ' + x2 + ',' + y2);
			return;
		}
		// animar color: animarcolor bola a rojo pasos 20 ms 50
		let animarColorMatch = linea.match(/^animarcolor ([a-zA-Z0-9_]+) a ([a-zA-Záéíóúñ]+) pasos (\d+) ms (\d+)$/);
		if (animarColorMatch) {
			let nombre = animarColorMatch[1];
			let colorFin = animarColorMatch[2];
			let pasos = Number(animarColorMatch[3]);
			let ms = Number(animarColorMatch[4]);
			animarColor(nombre, colorFin, pasos, ms);
			mostrar('Animando color de ' + nombre);
			return;
		}
		// animar tamaño: animartam bola a 60 pasos 20 ms 50
		let animarTamMatch = linea.match(/^animartam ([a-zA-Z0-9_]+) a (\d+) pasos (\d+) ms (\d+)$/);
		if (animarTamMatch) {
			let nombre = animarTamMatch[1];
			let tamFin = Number(animarTamMatch[2]);
			let pasos = Number(animarTamMatch[3]);
			let ms = Number(animarTamMatch[4]);
			animarTam(nombre, tamFin, pasos, ms);
			mostrar('Animando tamaño de ' + nombre);
			return;
		}
		// detener animaciones: detener animaciones bola
		let detenerAnimMatch = linea.match(/^detener animaciones( ([a-zA-Z0-9_]+))?$/);
		if (detenerAnimMatch) {
			let nombre = detenerAnimMatch[2];
			detenerAnimaciones(nombre);
			mostrar('Animaciones detenidas' + (nombre ? ' de ' + nombre : ''));
			return;
		}

		// sumar 2 + 3
		let sumarMatch = linea.match(/^sumar\s+([\d\.]+)\s*\+\s*([\d\.]+)$/);
		if (sumarMatch) {
			let res = Number(sumarMatch[1]) + Number(sumarMatch[2]);
			mostrar(res);
			return;
		}
		// restar 5 - 2
		let restarMatch = linea.match(/^restar\s+([\d\.]+)\s*-\s*([\d\.]+)$/);
		if (restarMatch) {
			let res = Number(restarMatch[1]) - Number(restarMatch[2]);
			mostrar(res);
			return;
		}
		// multiplicar 4 * 6
		let multMatch = linea.match(/^multiplicar\s+([\d\.]+)\s*\*\s*([\d\.]+)$/);
		if (multMatch) {
			let res = Number(multMatch[1]) * Number(multMatch[2]);
			mostrar(res);
			return;
		}
		// dividir 8 / 2
		let divMatch = linea.match(/^dividir\s+([\d\.]+)\s*\/\s*([\d\.]+)$/);
		if (divMatch) {
			let res = Number(divMatch[1]) / Number(divMatch[2]);
			mostrar(res);
			return;
		}
		// potencia 2 ^ 3
		let potMatch = linea.match(/^potencia\s+([\d\.]+)\s*\^\s*([\d\.]+)$/);
		if (potMatch) {
			let res = Math.pow(Number(potMatch[1]), Number(potMatch[2]));
			mostrar(res);
			return;
		}


		// dibujar figura avanzada: dibujar circulo rojo en 100 150 tamaño 30
		let dibujarAdv = linea.match(/^dibujar\s+(circulo|cuadrado|triangulo|estrella|corazon|linea|arco|poligono)\s*([a-zA-Záéíóúñ]*)?(?:\s+en\s+(\d+)\s+(\d+))?(?:\s+tamaño\s*(\d+))?$/);
		if (dibujarAdv) {
			let figura = dibujarAdv[1];
			let color = dibujarAdv[2] || 'black';
			let x = dibujarAdv[3] ? Number(dibujarAdv[3]) : null;
			let y = dibujarAdv[4] ? Number(dibujarAdv[4]) : null;
			let tam = dibujarAdv[5] ? Number(dibujarAdv[5]) : 40;
			dibujarFigura(figura, color, x, y, tam);
			mostrar('Dibujado ' + figura + ' ' + color);
			return;
		}

		// crear objeto: crear objeto bola circulo rojo en 100 50 tamaño 20 gravedad
		let crearObj = linea.match(/^crear objeto ([a-zA-Z0-9_]+) (circulo|cuadrado|triangulo|estrella|corazon) ([a-zA-Záéíóúñ]+) en (\d+) (\d+) tamaño (\d+)( gravedad)?$/);
		if (crearObj) {
			let nombre = crearObj[1];
			let tipo = crearObj[2];
			let color = crearObj[3];
			let x = Number(crearObj[4]);
			let y = Number(crearObj[5]);
			let tam = Number(crearObj[6]);
			let gravedad = !!crearObj[7];
			objetos[nombre] = { tipo, color, x, y, tam, gravedad, vy: 0 };
			dibujarFigura(tipo, color, x, y, tam);
			mostrar('Objeto ' + nombre + ' creado');
			return;
		}

		// mover objeto: mover objeto bola a 200 100
		let moverObj = linea.match(/^mover objeto ([a-zA-Z0-9_]+) a (\d+) (\d+)$/);
		if (moverObj) {
			let nombre = moverObj[1];
			let x = Number(moverObj[2]);
			let y = Number(moverObj[3]);
			if (objetos[nombre]) {
				objetos[nombre].x = x;
				objetos[nombre].y = y;
				limpiarCanvas();
				for (let n in objetos) {
					let obj = objetos[n];
					dibujarFigura(obj.tipo, obj.color, obj.x, obj.y, obj.tam);
				}
				mostrar('Objeto ' + nombre + ' movido');
			}
			return;
		}

		// simular gravedad
		if (/^simular gravedad$/.test(linea)) {
			simularGravedad();
			mostrar('Simulación de gravedad iniciada');
			return;
		}
		// detener gravedad
		if (/^detener gravedad$/.test(linea)) {
			detenerGravedad();
			mostrar('Simulación de gravedad detenida');
			return;
		}

		// detectar colisión entre dos objetos
		let colisionMatch = linea.match(/^detectar colision ([a-zA-Z0-9_]+) ([a-zA-Z0-9_]+)$/);
		if (colisionMatch) {
			let a = objetos[colisionMatch[1]];
			let b = objetos[colisionMatch[2]];
			if (a && b) {
				let dx = a.x - b.x;
				let dy = a.y - b.y;
				let dist = Math.sqrt(dx*dx + dy*dy);
				if (dist < a.tam + b.tam) {
					mostrar('¡Colisión detectada!');
				} else {
					mostrar('Sin colisión');
				}
			}
			return;
		}

		// crear jugador: crear jugador mi_jugador en 50 250 color azul tamaño 20
		let crearJugador = linea.match(/^crear jugador ([a-zA-Z0-9_]+) en (\d+) (\d+) color ([a-zA-Záéíóúñ]+) tamaño (\d+)$/);
		if (crearJugador) {
			let nombre = crearJugador[1];
			let x = Number(crearJugador[2]);
			let y = Number(crearJugador[3]);
			let color = crearJugador[4];
			let tam = Number(crearJugador[5]);
			objetos[nombre] = { tipo: 'cuadrado', color, x, y, tam, jugador: true };
			dibujarFigura('cuadrado', color, x, y, tam);
			mostrar('Jugador ' + nombre + ' creado');
			return;
		}

		// mover jugador con teclas: mover jugador mi_jugador con teclas
		let moverTeclas = linea.match(/^mover jugador ([a-zA-Z0-9_]+) con teclas$/);
		if (moverTeclas) {
			let nombre = moverTeclas[1];
			if (objetos[nombre]) {
				document.onkeydown = function(e) {
					let obj = objetos[nombre];
					let paso = 10;
					if (e.key === 'ArrowUp') obj.y -= paso;
					if (e.key === 'ArrowDown') obj.y += paso;
					if (e.key === 'ArrowLeft') obj.x -= paso;
					if (e.key === 'ArrowRight') obj.x += paso;
					limpiarCanvas();
					for (let n in objetos) {
						let o = objetos[n];
						dibujarFigura(o.tipo, o.color, o.x, o.y, o.tam);
					}
				};
				mostrar('Jugador ' + nombre + ' se puede mover con flechas');
			}
			return;
		}

		// puntaje: puntaje = 0, aumentar puntaje, mostrar puntaje
		let aumentarPuntaje = linea.match(/^aumentar puntaje$/);
		if (aumentarPuntaje) {
			if (!variables['puntaje']) variables['puntaje'] = 0;
			variables['puntaje']++;
			mostrar('Puntaje: ' + variables['puntaje']);
			return;
		}
		if (/^mostrar puntaje$/.test(linea)) {
			mostrar('Puntaje: ' + (variables['puntaje'] || 0));
			return;
		}

		// limpiar canvas
		if (/^limpiar canvas$/.test(linea)) {
			limpiarCanvas();
			mostrar('Canvas limpio');
			return;
		}

		// fondo azul
		let fondoMatch = linea.match(/^fondo\s+([a-zA-Záéíóúñ]+)$/);
		if (fondoMatch) {
			ctx.save();
			ctx.fillStyle = traducirColor(fondoMatch[1]);
			ctx.fillRect(0, 0, canvas.width, canvas.height);
			ctx.restore();
			mostrar('Fondo cambiado a ' + fondoMatch[1]);
			return;
		}
		// simular orbita: simular orbita bola 200 150 radio 80 velocidad 0.05
		let orbitaMatch = linea.match(/^simular orbita ([a-zA-Z0-9_]+) (\d+) (\d+) radio (\d+) velocidad ([\d\.]+)$/);
		if (orbitaMatch) {
			let nombre = orbitaMatch[1];
			let cx = Number(orbitaMatch[2]);
			let cy = Number(orbitaMatch[3]);
			let radio = Number(orbitaMatch[4]);
			let vel = Number(orbitaMatch[5]);
			simularOrbita(nombre, cx, cy, radio, vel);
			mostrar('Simulación de órbita iniciada');
			return;
		}
		// simular movimiento aleatorio: simular aleatorio bola
		let aleaMatch = linea.match(/^simular aleatorio ([a-zA-Z0-9_]+)$/);
		if (aleaMatch) {
			let nombre = aleaMatch[1];
			simularMovimientoAleatorio(nombre);
			mostrar('Movimiento aleatorio iniciado');
			return;
		}

		// aleatorio 1 10
		let aleatorioMatch = linea.match(/^aleatorio\s+(\d+)\s+(\d+)$/);
		if (aleatorioMatch) {
			let min = Number(aleatorioMatch[1]);
			let max = Number(aleatorioMatch[2]);
			let res = Math.floor(Math.random() * (max - min + 1)) + min;
			mostrar(res);
			return;
		}

		// lanzar moneda
		if (/^lanzar moneda$/.test(linea)) {
			mostrar(Math.random() < 0.5 ? 'Cara' : 'Sello');
			return;
		}
		// lanzar dado
		if (/^lanzar dado$/.test(linea)) {
			mostrar(Math.floor(Math.random() * 6) + 1);
			return;
		}

		// Si no reconoce el comando
		mostrar('Comando no reconocido: ' + linea);
	}

	async function interpretarCodigo(codigo) {
		output.innerHTML = '';
		limpiarCanvas();
		variables = {};
		objetos = {};
		particulas = [];
		detenerTodasSimulaciones();
		document.onkeydown = null;
		let lineas = codigo.split(/\n|\r/);
		try {
			await interpretarBloques(lineas);
		} catch (e) {
			mostrar('Error de ejecución: ' + e.message);
		}
		// Redibujar todos los objetos y partículas
		limpiarCanvas();
		for (let nombre in objetos) {
			let obj = objetos[nombre];
			dibujarFigura(obj.tipo, obj.color, obj.x, obj.y, obj.tam);
		}
		renderParticulas();
	}

	btnRun.addEventListener('click', () => {
		interpretarCodigo(editor.value);
		// Animación de partículas en loop si hay
		function loopParticulas() {
			updateParticulas();
			renderParticulas();
			requestAnimationFrame(loopParticulas);
		}
		loopParticulas();
	});

	btnClear.addEventListener('click', () => {
		editor.value = '';
		output.innerHTML = '';
		limpiarCanvas();
		detenerTodasSimulaciones();
	});

	btnExample.addEventListener('click', () => {
		editor.value = 'mi_nombre = "Ana"\nmostrar "Hola " + mi_nombre\ndibujar circulo rojo\nsumar 2 + 3';
	});
});
