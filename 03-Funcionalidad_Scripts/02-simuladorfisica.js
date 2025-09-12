
// Simulador de Física Visual para Niños
// Autor: Curimagua

const canvas = document.getElementById('simuladorFisica');
const ctx = canvas.getContext('2d');


// Parámetros iniciales
let gravedad = 1;
let friccion = 0.05;
let empuje = 0;
let magnetismo = 0;
let viento = 0;
let rebote = 0.7;
let aire = 1;

// Cuerpos (bolas y cajas)
let cuerpos = [];
// Obstáculos (rectángulos fijos)
let obstaculos = [];

function crearBola(x, y) {
	return {
		tipo: 'bola',
		x,
		y,
		radio: 25,
		color: '#4a90e2',
		vx: 0,
		vy: 0,
		arrastrando: false,
		masa: 1,
		friccion: 0.05,
		rebote: 0.7
	};
}

function crearCaja(x, y) {
	return {
		tipo: 'caja',
		x,
		y,
		w: 50,
		h: 50,
		color: '#e67e22',
		vx: 0,
		vy: 0,
		arrastrando: false,
		masa: 1.5,
		friccion: 0.08,
		rebote: 0.5
	};
}

function crearObstaculo(x, y, w, h) {
	return { x, y, w, h, color: '#888' };
}

// Inicial: una bola
cuerpos.push(crearBola(canvas.width / 2, 60));

function dibujarCuerpo(c) {
	ctx.save();
	if (c.tipo === 'bola') {
		ctx.beginPath();
		ctx.arc(c.x, c.y, c.radio, 0, Math.PI * 2);
		ctx.fillStyle = c.color;
		ctx.shadowColor = '#222';
		ctx.shadowBlur = 10;
		ctx.fill();
		ctx.shadowBlur = 0;
		ctx.closePath();
	} else if (c.tipo === 'caja') {
		ctx.beginPath();
		ctx.rect(c.x - c.w/2, c.y - c.h/2, c.w, c.h);
		ctx.fillStyle = c.color;
		ctx.shadowColor = '#222';
		ctx.shadowBlur = 10;
		ctx.fill();
		ctx.shadowBlur = 0;
		ctx.closePath();
	}
	ctx.restore();
}

function dibujarObstaculo(o) {
	ctx.save();
	ctx.beginPath();
	ctx.rect(o.x, o.y, o.w, o.h);
	ctx.fillStyle = o.color;
	ctx.globalAlpha = 0.7;
	ctx.fill();
	ctx.globalAlpha = 1;
	ctx.closePath();
	ctx.restore();
}

function actualizarFisica() {
	for (let c of cuerpos) {
		if (!c.arrastrando) {
			// Gravedad (afectada por masa)
			c.vy += gravedad * c.masa;
			// Empuje (vertical)
			c.vy -= empuje * c.masa;
			// Magnetismo (horizontal)
			c.vx += magnetismo * c.masa;
			// Viento (horizontal, afectado por densidad aire)
			c.vx += viento * aire;
			// Fricción (propia y global)
			c.vx *= (1 - (friccion + c.friccion));
			c.vy *= (1 - (friccion + c.friccion));
			// Movimiento
			c.x += c.vx;
			c.y += c.vy;
			// Rebote en bordes
			let reb = (typeof c.rebote === 'number' ? c.rebote : rebote);
			if (c.tipo === 'bola') {
				if (c.x + c.radio > canvas.width) {
					c.x = canvas.width - c.radio;
					c.vx *= -reb;
				}
				if (c.x - c.radio < 0) {
					c.x = c.radio;
					c.vx *= -reb;
				}
				if (c.y + c.radio > canvas.height) {
					c.y = canvas.height - c.radio;
					c.vy *= -reb;
					c.vx *= 0.9;
				}
				if (c.y - c.radio < 0) {
					c.y = c.radio;
					c.vy *= -reb;
				}
			} else if (c.tipo === 'caja') {
				if (c.x + c.w/2 > canvas.width) {
					c.x = canvas.width - c.w/2;
					c.vx *= -reb;
				}
				if (c.x - c.w/2 < 0) {
					c.x = c.w/2;
					c.vx *= -reb;
				}
				if (c.y + c.h/2 > canvas.height) {
					c.y = canvas.height - c.h/2;
					c.vy *= -reb;
					c.vx *= 0.9;
				}
				if (c.y - c.h/2 < 0) {
					c.y = c.h/2;
					c.vy *= -reb;
				}
			}
			// Colisión con obstáculos
			for (let o of obstaculos) {
				if (c.tipo === 'bola') {
					// Colisión simple círculo-rectángulo
					let closestX = Math.max(o.x, Math.min(c.x, o.x + o.w));
					let closestY = Math.max(o.y, Math.min(c.y, o.y + o.h));
					let dist = Math.hypot(c.x - closestX, c.y - closestY);
					if (dist < c.radio) {
						// Rebote simple
						if (Math.abs(c.x - closestX) > Math.abs(c.y - closestY)) {
							c.vx *= -reb;
						} else {
							c.vy *= -reb;
						}
					}
				} else if (c.tipo === 'caja') {
					// Colisión simple caja-rectángulo
					let cx1 = c.x - c.w/2, cx2 = c.x + c.w/2;
					let cy1 = c.y - c.h/2, cy2 = c.y + c.h/2;
					let ox1 = o.x, ox2 = o.x + o.w;
					let oy1 = o.y, oy2 = o.y + o.h;
					if (cx2 > ox1 && cx1 < ox2 && cy2 > oy1 && cy1 < oy2) {
						c.vy *= -reb;
						c.vx *= -reb;
					}
				}
			}
			// Detener si la velocidad es muy baja
			if (Math.abs(c.vx) < 0.01) c.vx = 0;
			if (Math.abs(c.vy) < 0.01) c.vy = 0;
		}
	}
}

function dibujarFlechas(c) {
	// Flechas de fuerzas para cada cuerpo
	// Gravedad (abajo)
	if (gravedad > 0) {
		ctx.beginPath();
		ctx.moveTo(c.x, c.y);
		ctx.lineTo(c.x, c.y + 40);
		ctx.strokeStyle = '#e67e22';
		ctx.lineWidth = 4;
		ctx.stroke();
		ctx.closePath();
		ctx.beginPath();
		ctx.moveTo(c.x - 7, c.y + 30);
		ctx.lineTo(c.x, c.y + 40);
		ctx.lineTo(c.x + 7, c.y + 30);
		ctx.stroke();
		ctx.closePath();
	}
	// Empuje (arriba)
	if (empuje > 0) {
		ctx.beginPath();
		ctx.moveTo(c.x, c.y);
		ctx.lineTo(c.x, c.y - 40);
		ctx.strokeStyle = '#27ae60';
		ctx.lineWidth = 4;
		ctx.stroke();
		ctx.closePath();
		ctx.beginPath();
		ctx.moveTo(c.x - 7, c.y - 30);
		ctx.lineTo(c.x, c.y - 40);
		ctx.lineTo(c.x + 7, c.y - 30);
		ctx.stroke();
		ctx.closePath();
	}
	// Magnetismo (izq/der)
	if (magnetismo !== 0) {
		ctx.beginPath();
		ctx.moveTo(c.x, c.y);
		ctx.lineTo(c.x + 40 * Math.sign(magnetismo), c.y);
		ctx.strokeStyle = '#8e44ad';
		ctx.lineWidth = 4;
		ctx.stroke();
		ctx.closePath();
		ctx.beginPath();
		ctx.moveTo(c.x + 30 * Math.sign(magnetismo), c.y - 7);
		ctx.lineTo(c.x + 40 * Math.sign(magnetismo), c.y);
		ctx.lineTo(c.x + 30 * Math.sign(magnetismo), c.y + 7);
		ctx.stroke();
		ctx.closePath();
	}
	// Viento (izq/der, flecha más fina)
	if (viento !== 0) {
		ctx.beginPath();
		ctx.moveTo(c.x, c.y - 20);
		ctx.lineTo(c.x + 30 * Math.sign(viento), c.y - 20);
		ctx.strokeStyle = '#3498db';
		ctx.lineWidth = 2;
		ctx.stroke();
		ctx.closePath();
		ctx.beginPath();
		ctx.moveTo(c.x + 25 * Math.sign(viento), c.y - 23);
		ctx.lineTo(c.x + 30 * Math.sign(viento), c.y - 20);
		ctx.lineTo(c.x + 25 * Math.sign(viento), c.y - 17);
		ctx.stroke();
		ctx.closePath();
	}
}

function dibujar() {
	ctx.clearRect(0, 0, canvas.width, canvas.height);
	// Suelo
	ctx.fillStyle = '#e0e0e0';
	ctx.fillRect(0, canvas.height - 20, canvas.width, 20);
	// Obstáculos
	for (let o of obstaculos) dibujarObstaculo(o);
	// Cuerpos
	for (let c of cuerpos) {
		dibujarCuerpo(c);
		dibujarFlechas(c);
	}
}

function loop() {
	actualizarFisica();
	dibujar();
	requestAnimationFrame(loop);
}

// Controles
function actualizarValores() {
	gravedad = parseFloat(document.getElementById('gravedad').value);
	friccion = parseFloat(document.getElementById('friccion').value);
	empuje = parseFloat(document.getElementById('empuje').value);
	magnetismo = parseFloat(document.getElementById('magnetismo').value);
	viento = parseFloat(document.getElementById('viento').value);
	rebote = parseFloat(document.getElementById('rebote').value);
	aire = parseFloat(document.getElementById('aire').value);
	document.getElementById('gravedadVal').textContent = gravedad;
	document.getElementById('friccionVal').textContent = friccion;
	document.getElementById('empujeVal').textContent = empuje;
	document.getElementById('magnetismoVal').textContent = magnetismo;
	document.getElementById('vientoVal').textContent = viento;
	document.getElementById('reboteVal').textContent = rebote;
	document.getElementById('aireVal').textContent = aire;
}

['gravedad','friccion','empuje','magnetismo','viento','rebote','aire'].forEach(id => {
	document.getElementById(id).addEventListener('input', actualizarValores);
});
// Selección de cuerpos y obstáculos
let cuerpoSeleccionado = null;
let obstaculoSeleccionado = null;

canvas.addEventListener('mousedown', e => {
	const rect = canvas.getBoundingClientRect();
	const mx = e.clientX - rect.left;
	const my = e.clientY - rect.top;
	cuerpoSeleccionado = null;
	obstaculoSeleccionado = null;
	// Selección de cuerpos
	for (let c of cuerpos) {
		if (c.tipo === 'bola' && Math.hypot(mx - c.x, my - c.y) < c.radio) {
			c.arrastrando = true;
			cuerpoArrastrando = c;
			cuerpoSeleccionado = c;
		} else if (c.tipo === 'caja' && mx > c.x-c.w/2 && mx < c.x+c.w/2 && my > c.y-c.h/2 && my < c.y+c.h/2) {
			c.arrastrando = true;
			cuerpoArrastrando = c;
			cuerpoSeleccionado = c;
		}
	}
	// Selección de obstáculos
	for (let o of obstaculos) {
		if (mx > o.x && mx < o.x+o.w && my > o.y && my < o.y+o.h) {
			obstaculoSeleccionado = o;
		}
	}
	mostrarControlesCuerpo();
	mostrarControlesObstaculo();
});

function mostrarControlesCuerpo() {
	const panel = document.getElementById('cuerpoControls');
	if (cuerpoSeleccionado) {
		panel.style.display = 'flex';
		document.getElementById('masaCuerpo').value = cuerpoSeleccionado.masa;
		document.getElementById('friccionCuerpo').value = cuerpoSeleccionado.friccion;
		document.getElementById('reboteCuerpo').value = cuerpoSeleccionado.rebote;
		document.getElementById('colorCuerpo').value = cuerpoSeleccionado.color;
	} else {
		panel.style.display = 'none';
	}
}
function mostrarControlesObstaculo() {
	const panel = document.getElementById('obstaculoControls');
	if (obstaculoSeleccionado) {
		panel.style.display = 'flex';
		document.getElementById('obsX').value = obstaculoSeleccionado.x;
		document.getElementById('obsY').value = obstaculoSeleccionado.y;
	} else {
		panel.style.display = 'none';
	}
}

document.getElementById('masaCuerpo').addEventListener('input', e => {
	if (cuerpoSeleccionado) {
		cuerpoSeleccionado.masa = parseFloat(e.target.value);
	}
});
document.getElementById('friccionCuerpo').addEventListener('input', e => {
	if (cuerpoSeleccionado) {
		cuerpoSeleccionado.friccion = parseFloat(e.target.value);
	}
});
document.getElementById('reboteCuerpo').addEventListener('input', e => {
	if (cuerpoSeleccionado) {
		cuerpoSeleccionado.rebote = parseFloat(e.target.value);
	}
});
document.getElementById('colorCuerpo').addEventListener('input', e => {
	if (cuerpoSeleccionado) {
		cuerpoSeleccionado.color = e.target.value;
	}
});
document.getElementById('borrarCuerpo').addEventListener('click', () => {
	if (cuerpoSeleccionado) {
		cuerpos = cuerpos.filter(c => c !== cuerpoSeleccionado);
		cuerpoSeleccionado = null;
		mostrarControlesCuerpo();
	}
});
document.getElementById('obsX').addEventListener('input', e => {
	if (obstaculoSeleccionado) {
		obstaculoSeleccionado.x = parseInt(e.target.value);
	}
});
document.getElementById('obsY').addEventListener('input', e => {
	if (obstaculoSeleccionado) {
		obstaculoSeleccionado.y = parseInt(e.target.value);
	}
});
document.getElementById('borrarObstaculo').addEventListener('click', () => {
	if (obstaculoSeleccionado) {
		obstaculos = obstaculos.filter(o => o !== obstaculoSeleccionado);
		obstaculoSeleccionado = null;
		mostrarControlesObstaculo();
	}
});

document.getElementById('resetSim').addEventListener('click', () => {
	cuerpos = [crearBola(canvas.width / 2, 60)];
	obstaculos = [];
	actualizarValores();
});

document.getElementById('addBall').addEventListener('click', () => {
	cuerpos.push(crearBola(80 + Math.random() * (canvas.width-160), 60));
});
document.getElementById('addBox').addEventListener('click', () => {
	cuerpos.push(crearCaja(80 + Math.random() * (canvas.width-160), 60));
});
document.getElementById('addObstacle').addEventListener('click', () => {
	// Añade obstáculo en zona aleatoria
	let w = 80 + Math.random()*60, h = 20 + Math.random()*30;
	let x = Math.random()*(canvas.width-w), y = 200 + Math.random()*(canvas.height-220-h);
	obstaculos.push(crearObstaculo(x, y, w, h));
});

// Arrastrar cuerpos
let cuerpoArrastrando = null;
canvas.addEventListener('mousedown', e => {
	const rect = canvas.getBoundingClientRect();
	const mx = e.clientX - rect.left;
	const my = e.clientY - rect.top;
	for (let c of cuerpos) {
		if (c.tipo === 'bola' && Math.hypot(mx - c.x, my - c.y) < c.radio) {
			c.arrastrando = true;
			cuerpoArrastrando = c;
		} else if (c.tipo === 'caja' && mx > c.x-c.w/2 && mx < c.x+c.w/2 && my > c.y-c.h/2 && my < c.y+c.h/2) {
			c.arrastrando = true;
			cuerpoArrastrando = c;
		}
	}
});
canvas.addEventListener('mousemove', e => {
	if (cuerpoArrastrando) {
		const rect = canvas.getBoundingClientRect();
		cuerpoArrastrando.x = e.clientX - rect.left;
		cuerpoArrastrando.y = e.clientY - rect.top;
		cuerpoArrastrando.vx = 0;
		cuerpoArrastrando.vy = 0;
	}
});
canvas.addEventListener('mouseup', () => {
	if (cuerpoArrastrando) cuerpoArrastrando.arrastrando = false;
	cuerpoArrastrando = null;
});
canvas.addEventListener('mouseleave', () => {
	if (cuerpoArrastrando) cuerpoArrastrando.arrastrando = false;
	cuerpoArrastrando = null;
});

// Touch para móviles
canvas.addEventListener('touchstart', e => {
	const rect = canvas.getBoundingClientRect();
	const touch = e.touches[0];
	const mx = touch.clientX - rect.left;
	const my = touch.clientY - rect.top;
	for (let c of cuerpos) {
		if (c.tipo === 'bola' && Math.hypot(mx - c.x, my - c.y) < c.radio) {
			c.arrastrando = true;
			cuerpoArrastrando = c;
		} else if (c.tipo === 'caja' && mx > c.x-c.w/2 && mx < c.x+c.w/2 && my > c.y-c.h/2 && my < c.y+c.h/2) {
			c.arrastrando = true;
			cuerpoArrastrando = c;
		}
	}
});
canvas.addEventListener('touchmove', e => {
	if (cuerpoArrastrando) {
		const rect = canvas.getBoundingClientRect();
		const touch = e.touches[0];
		cuerpoArrastrando.x = touch.clientX - rect.left;
		cuerpoArrastrando.y = touch.clientY - rect.top;
		cuerpoArrastrando.vx = 0;
		cuerpoArrastrando.vy = 0;
	}
});
canvas.addEventListener('touchend', () => {
	if (cuerpoArrastrando) cuerpoArrastrando.arrastrando = false;
	cuerpoArrastrando = null;
});

// Inicializar
actualizarValores();
dibujar();
loop();
