// Intérprete de Pseudocódigo SÚPER AVANZADO para Videojuegos
class PseudocodigoInterpreter {
    constructor() {
        this.variables = {};
        this.listas = {};
        this.canvas = document.getElementById('drawing-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.output = document.getElementById('text-output');
        this.currentX = 50;
        this.currentY = 50;
        this.currentColor = '#ff6b6b';
        this.currentSize = 30;
        this.rotation = 0;
        this.cronometro = null;
        this.cronometroInicio = null;
        
        // Sistema de videojuegos AVANZADO
        this.sprites = {};
        this.gameLoop = null;
        this.gameRunning = false;
        this.keys = {};
        this.gameScore = 0;
        this.gameLevel = 1;
        this.gameSpeed = 1;
        this.collisions = [];
        this.sounds = {};
        this.gameEvents = [];
        this.particles = [];
        this.powerUps = {};
        this.gameTime = 0;
        this.gameState = 'menu'; // menu, playing, paused, gameover
        this.backgrounds = {};
        this.animations = {};
        this.trails = {};
        this.physics = {
            gravity: 0.5,
            friction: 0.8,
            bounce: 0.7
        };
        
        // Configurar controles del juego
        this.setupGameControls();
        
        this.colors = {
            'rojo': '#ff6b6b',
            'azul': '#74b9ff',
            'verde': '#00b894',
            'amarillo': '#fdcb6e',
            'rosa': '#fd79a8',
            'morado': '#a29bfe',
            'naranja': '#e17055',
            'negro': '#2d3436',
            'blanco': '#ffffff',
            'gris': '#636e72',
            'celeste': '#81ecec',
            'lima': '#00ff00',
            'dorado': '#f39c12',
            'plateado': '#95a5a6',
            'cobre': '#d35400',
            'turquesa': '#1abc9c',
            'violeta': '#8e44ad',
            'marron': '#8d5524',
            'fucsia': '#e84393',
            'cyan': '#00fff7',
            'magenta': '#e040fb',
            'oliva': '#808000',
            'beige': '#f5f5dc',
            'salmon': '#fa8072',
            'azulmarino': '#001f3f',
            'verdeoscuro': '#145a32',
            'oro': '#ffd700',
            'plata': '#c0c0c0',
            'lavanda': '#b57edc',
            'coral': '#ff7f50',
            'limon': '#e1ff00',
            'arena': '#f4e2d8',
            'vino': '#800000',
            'menta': '#98ff98',
            'perla': '#f8f6f0',
            'grisclaro': '#d3d3d3',
            'grisoscuro': '#333333'
        };

        // Nuevas formas geométricas
        this.formas = [
            'circulo', 'cuadrado', 'triangulo', 'estrella', 'corazon',
            'hexagono', 'pentagono', 'rombo', 'ovalo', 'cruz',
            'flecha', 'rayo', 'luna', 'sol', 'diamante'
        ];
        // --- Simulaciones y arte ---
        this.simulaciones = [];
        this.simulacionActiva = null;
    }

    // ========== SISTEMA DE VIDEOJUEGOS SÚPER AVANZADO ==========
    
    // Configurar controles del juego
    setupGameControls() {
        document.addEventListener('keydown', (e) => {
            // Prevenir scroll cuando se usan las flechas del teclado durante el juego
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) && this.gameRunning) {
                e.preventDefault();
            }
            
            this.keys[e.key.toLowerCase()] = true;
            this.keys[e.code.toLowerCase()] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            // Prevenir scroll cuando se usan las flechas del teclado durante el juego
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) && this.gameRunning) {
                e.preventDefault();
            }
            
            this.keys[e.key.toLowerCase()] = false;
            this.keys[e.code.toLowerCase()] = false;
        });
        
        // Hacer el canvas enfocable para recibir eventos de teclado
        if (this.canvas) {
            this.canvas.tabIndex = 1;
        }
    }

    // Procesar comandos de videojuegos AVANZADOS
    procesarVideojuegos(linea) {
        // ========== COMANDOS BÁSICOS MEJORADOS ==========
        
        // Crear sprite con propiedades avanzadas
        const crearSpriteMatch = linea.match(/^crear\s+sprite\s+(\w+)\s+(\w+)\s+(\w+)\s+en\s+(\d+)\s+(\d+)(?:\s+tamaño\s+(\d+))?$/);
        if (crearSpriteMatch) {
            const nombre = crearSpriteMatch[1];
            const forma = crearSpriteMatch[2].toLowerCase();
            const color = crearSpriteMatch[3].toLowerCase();
            const x = parseInt(crearSpriteMatch[4]);
            const y = parseInt(crearSpriteMatch[5]);
            const tamaño = crearSpriteMatch[6] ? parseInt(crearSpriteMatch[6]) : 30;
            
            this.sprites[nombre] = {
                x: x, y: y, forma: forma,
                color: this.colors[color] || color,
                tamaño: tamaño,
                velocidadX: 0, velocidadY: 0,
                aceleracionX: 0, aceleracionY: 0,
                visible: true, vida: 100, vidaMax: 100,
                puntos: 0, tipo: 'sprite',
                rotacion: 0, escala: 1,
                transparencia: 1,
                animacion: null,
                trail: false,
                physics: false,
                invulnerable: false,
                invulnerabilityTime: 0
            };
            
            this.mostrar(`🎮 Sprite ${nombre} creado: ${forma} ${color} (${tamaño}px) en (${x}, ${y})`);
            return true;
        }

        // ========== COMANDOS DE MOVIMIENTO AVANZADO ==========
        
        // Mover sprite a posición específica
        const moverSpriteMatch = linea.match(/^mover\s+(\w+)\s+a\s+(\d+)\s+(\d+)$/);
        if (moverSpriteMatch) {
            const nombre = moverSpriteMatch[1];
            const x = parseInt(moverSpriteMatch[2]);
            const y = parseInt(moverSpriteMatch[3]);
            
            if (this.sprites[nombre]) {
                this.sprites[nombre].x = x;
                this.sprites[nombre].y = y;
                this.mostrar(`🚀 ${nombre} movido a (${x}, ${y})`);
            }
            return true;
        }

        // Establecer velocidad de sprite
        const velocidadMatch = linea.match(/^(\w+)\s+velocidad\s+(-?\d+)\s+(-?\d+)$/);
        if (velocidadMatch) {
            const nombre = velocidadMatch[1];
            const vx = parseInt(velocidadMatch[2]);
            const vy = parseInt(velocidadMatch[3]);
            
            if (this.sprites[nombre]) {
                this.sprites[nombre].velocidadX = vx;
                this.sprites[nombre].velocidadY = vy;
                this.mostrar(`⚡ ${nombre} velocidad: (${vx}, ${vy})`);
            }
            return true;
        }

        // Rotar sprite
        const rotarMatch = linea.match(/^rotar\s+(\w+)\s+(\d+)\s+grados$/);
        if (rotarMatch) {
            const nombre = rotarMatch[1];
            const grados = parseInt(rotarMatch[2]);
            
            if (this.sprites[nombre]) {
                this.sprites[nombre].rotacion = grados * Math.PI / 180;
                this.mostrar(`🔄 ${nombre} rotado ${grados}°`);
            }
            return true;
        }

        // Escalar sprite
        const escalarMatch = linea.match(/^escalar\s+(\w+)\s+([\d.]+)$/);
        if (escalarMatch) {
            const nombre = escalarMatch[1];
            const escala = parseFloat(escalarMatch[2]);
            
            if (this.sprites[nombre]) {
                this.sprites[nombre].escala = escala;
                this.mostrar(`📏 ${nombre} escalado a ${escala}x`);
            }
            return true;
        }

        // ========== EFECTOS VISUALES ==========
        
        // Activar trail (estela)
        const trailMatch = linea.match(/^(\w+)\s+trail\s+(activar|desactivar)$/);
        if (trailMatch) {
            const nombre = trailMatch[1];
            const accion = trailMatch[2];
            
            if (this.sprites[nombre]) {
                this.sprites[nombre].trail = accion === 'activar';
                if (accion === 'activar') {
                    this.trails[nombre] = [];
                }
                this.mostrar(`✨ Trail de ${nombre} ${accion === 'activar' ? 'activado' : 'desactivado'}`);
            }
            return true;
        }

        // Cambiar transparencia
        const transparenciaMatch = linea.match(/^(\w+)\s+transparencia\s+([\d.]+)$/);
        if (transparenciaMatch) {
            const nombre = transparenciaMatch[1];
            const alpha = parseFloat(transparenciaMatch[2]);
            
            if (this.sprites[nombre]) {
                this.sprites[nombre].transparencia = Math.max(0, Math.min(1, alpha));
                this.mostrar(`👻 ${nombre} transparencia: ${alpha}`);
            }
            return true;
        }

        // ========== FÍSICA AVANZADA ==========
        
        // Activar física
        const fisicaMatch = linea.match(/^(\w+)\s+fisica\s+(activar|desactivar)$/);
        if (fisicaMatch) {
            const nombre = fisicaMatch[1];
            const accion = fisicaMatch[2];
            
            if (this.sprites[nombre]) {
                this.sprites[nombre].physics = accion === 'activar';
                this.mostrar(`🌍 Física de ${nombre} ${accion === 'activar' ? 'activada' : 'desactivada'}`);
            }
            return true;
        }

        // Configurar gravedad
        const gravedadMatch = linea.match(/^gravedad\s+([\d.]+)$/);
        if (gravedadMatch) {
            this.physics.gravity = parseFloat(gravedadMatch[1]);
            this.mostrar(`🌍 Gravedad establecida: ${this.physics.gravity}`);
            return true;
        }

        // ========== ANIMACIONES ==========
        
        // Crear animación
        const animacionMatch = linea.match(/^(\w+)\s+animar\s+(\w+)\s+(\d+)\s+veces$/);
        if (animacionMatch) {
            const nombre = animacionMatch[1];
            const tipo = animacionMatch[2];
            const repeticiones = parseInt(animacionMatch[3]);
            
            if (this.sprites[nombre]) {
                this.sprites[nombre].animacion = {
                    tipo: tipo,
                    frame: 0,
                    repeticiones: repeticiones,
                    maxFrames: 60
                };
                this.mostrar(`🎬 ${nombre} animando: ${tipo} (${repeticiones} veces)`);
            }
            return true;
        }

        // ========== PARTÍCULAS Y EFECTOS ==========
        
        // Crear explosión de partículas
        const explosionMatch = linea.match(/^explosion\s+en\s+(\d+)\s+(\d+)\s+color\s+(\w+)$/);
        if (explosionMatch) {
            const x = parseInt(explosionMatch[1]);
            const y = parseInt(explosionMatch[2]);
            const color = explosionMatch[3];
            
            this.crearExplosion(x, y, this.colors[color] || color);
            this.mostrar(`💥 Explosión creada en (${x}, ${y})`);
            return true;
        }

        // ========== POWER-UPS Y MEJORAS ==========
        
        // Crear power-up
        const powerUpMatch = linea.match(/^crear\s+powerup\s+(\w+)\s+(\w+)\s+en\s+(\d+)\s+(\d+)$/);
        if (powerUpMatch) {
            const nombre = powerUpMatch[1];
            const tipo = powerUpMatch[2]; // velocidad, vida, puntos, invulnerabilidad
            const x = parseInt(powerUpMatch[3]);
            const y = parseInt(powerUpMatch[4]);
            
            this.sprites[nombre] = {
                x: x, y: y, forma: 'estrella',
                color: this.colors['dorado'],
                tamaño: 25, tipo: 'powerup',
                powerType: tipo,
                visible: true, puntos: 0,
                velocidadX: 0, velocidadY: 0,
                rotacion: 0, escala: 1,
                transparencia: 1
            };
            
            this.mostrar(`��� Power-up ${nombre} (${tipo}) creado en (${x}, ${y})`);
            return true;
        }

        // ========== ENEMIGOS AVANZADOS ==========
        
        // Crear enemigo con IA
        const enemigoIAMatch = linea.match(/^crear\s+enemigo\s+(\w+)\s+(\w+)\s+(\w+)\s+en\s+(\d+)\s+(\d+)\s+ia\s+(\w+)$/);
        if (enemigoIAMatch) {
            const nombre = enemigoIAMatch[1];
            const forma = enemigoIAMatch[2];
            const color = enemigoIAMatch[3];
            const x = parseInt(enemigoIAMatch[4]);
            const y = parseInt(enemigoIAMatch[5]);
            const ia = enemigoIAMatch[6]; // perseguir, patrullar, esquivar
            
            this.sprites[nombre] = {
                x: x, y: y, forma: forma,
                color: this.colors[color] || color,
                tamaño: 25, tipo: 'enemigo',
                ia: ia, visible: true,
                vida: 50, puntos: 20,
                velocidadX: 0, velocidadY: 0,
                target: null, patrolPoints: [],
                rotacion: 0, escala: 1,
                transparencia: 1
            };
            
            this.mostrar(`🤖 Enemigo IA ${nombre} creado: ${ia}`);
            return true;
        }

        // ========== CONFIGURACIÓN DE JUEGO ==========
        
        // Establecer fondo del juego
        const fondoJuegoMatch = linea.match(/^fondo\s+juego\s+(\w+)$/);
        if (fondoJuegoMatch) {
            const tipo = fondoJuegoMatch[1]; // estrellas, grid, gradiente
            this.backgrounds.tipo = tipo;
            this.mostrar(`🌌 Fondo de juego: ${tipo}`);
            return true;
        }

        // Configurar límites del mundo
        const limitesMatch = linea.match(/^limites\s+(rebote|teletransporte|parar)$/);
        if (limitesMatch) {
            this.physics.limites = limitesMatch[1];
            this.mostrar(`🚧 Límites del mundo: ${limitesMatch[1]}`);
            return true;
        }

        // ========== COMANDOS BÁSICOS MEJORADOS ==========
        
        // Configurar controles (ahora con más opciones)
        const controlMatch = linea.match(/^sprite\s+(\w+)\s+control\s+(flechas|wasd|mouse|automatico)$/);
        if (controlMatch) {
            const nombre = controlMatch[1];
            const tipo = controlMatch[2];
            
            if (this.sprites[nombre]) {
                this.sprites[nombre].control = tipo;
                this.mostrar(`🎮 ${nombre} controlado con ${tipo}`);
            }
            return true;
        }

        // Crear enemigo básico (mantenido para compatibilidad)
        const crearEnemigoMatch = linea.match(/^crear\s+enemigo\s+(\w+)\s+(\w+)\s+(\w+)\s+en\s+(\d+)\s+(\d+)$/);
        if (crearEnemigoMatch) {
            const nombre = crearEnemigoMatch[1];
            const forma = crearEnemigoMatch[2].toLowerCase();
            const color = crearEnemigoMatch[3].toLowerCase();
            const x = parseInt(crearEnemigoMatch[4]);
            const y = parseInt(crearEnemigoMatch[5]);
            
            this.sprites[nombre] = {
                x: x, y: y, forma: forma,
                color: this.colors[color] || color,
                tamaño: 25, tipo: 'enemigo',
                velocidadX: this.aleatorio(-2, 2),
                velocidadY: this.aleatorio(-2, 2),
                visible: true, vida: 50, puntos: 10,
                rotacion: 0, escala: 1, transparencia: 1
            };
            
            this.mostrar(`👹 Enemigo ${nombre} creado: ${forma} ${color}`);
            return true;
        }

        // Crear coleccionable básico (mantenido para compatibilidad)
        const crearColeccionableMatch = linea.match(/^crear\s+coleccionable\s+(\w+)\s+(\w+)\s+(\w+)\s+en\s+(\d+)\s+(\d+)$/);
        if (crearColeccionableMatch) {
            const nombre = crearColeccionableMatch[1];
            const forma = crearColeccionableMatch[2].toLowerCase();
            const color = crearColeccionableMatch[3].toLowerCase();
            const x = parseInt(crearColeccionableMatch[4]);
            const y = parseInt(crearColeccionableMatch[5]);
            
            this.sprites[nombre] = {
                x: x, y: y, forma: forma,
                color: this.colors[color] || color,
                tamaño: 20, tipo: 'coleccionable',
                velocidadX: 0, velocidadY: 0,
                visible: true, vida: 1, puntos: 50,
                rotacion: 0, escala: 1, transparencia: 1
            };
            
            this.mostrar(`💎 Coleccionable ${nombre} creado: ${forma} ${color}`);
            return true;
        }

        // ========== COMANDOS DE CONTROL DE JUEGO ==========
        
        // Iniciar juego
        const iniciarJuegoMatch = linea.match(/^iniciar\s+juego$/);
        if (iniciarJuegoMatch) {
            this.startGame();
            this.mostrar(`🎮 ¡Juego iniciado con funciones avanzadas!`);
            return true;
        }

        // Parar juego
        const pararJuegoMatch = linea.match(/^parar\s+juego$/);
        if (pararJuegoMatch) {
            this.stopGame();
            this.mostrar(`⏸️ Juego pausado`);
            return true;
        }

        // Mostrar puntuación
        const mostrarPuntuacionMatch = linea.match(/^mostrar\s+puntuacion$/);
        if (mostrarPuntuacionMatch) {
            this.mostrar(`🏆 Puntuación: ${this.gameScore} | Nivel: ${this.gameLevel} | Tiempo: ${Math.floor(this.gameTime/60)}s`);
            return true;
        }

        // Cambiar nivel
        const cambiarNivelMatch = linea.match(/^nivel\s+(\d+)$/);
        if (cambiarNivelMatch) {
            this.gameLevel = parseInt(cambiarNivelMatch[1]);
            this.gameSpeed = 1 + (this.gameLevel - 1) * 0.3;
            this.mostrar(`🎮 Nivel ${this.gameLevel} (velocidad: ${this.gameSpeed.toFixed(1)}x)`);
            return true;
        }

        return false;
    }

    // ========== MÉTODOS AVANZADOS ==========
    
    // Crear explosión de partículas
    crearExplosion(x, y, color) {
        for (let i = 0; i < 15; i++) {
            this.particles.push({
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

    // Actualizar partículas
    updateParticles() {
        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vx *= 0.98;
            particle.vy *= 0.98;
            particle.life--;
            return particle.life > 0;
        });
    }

    // Renderizar partículas
    renderParticles() {
        this.particles.forEach(particle => {
            const alpha = particle.life / particle.maxLife;
            this.ctx.save();
            this.ctx.globalAlpha = alpha;
            this.ctx.fillStyle = particle.color;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
    }

    // IA para enemigos
    updateEnemyAI(sprite, nombre) {
        if (!sprite.ia) return;

        // Encontrar el jugador más cercano
        let jugador = null;
        let minDist = Infinity;
        
        for (let name in this.sprites) {
            const s = this.sprites[name];
            if (s.tipo === 'sprite' && s.control) {
                const dist = Math.sqrt((s.x - sprite.x) ** 2 + (s.y - sprite.y) ** 2);
                if (dist < minDist) {
                    minDist = dist;
                    jugador = s;
                }
            }
        }

        if (!jugador) return;

        switch (sprite.ia) {
            case 'perseguir':
                const dx = jugador.x - sprite.x;
                const dy = jugador.y - sprite.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist > 0) {
                    sprite.velocidadX = (dx / dist) * 2;
                    sprite.velocidadY = (dy / dist) * 2;
                }
                break;
                
            case 'esquivar':
                const edx = jugador.x - sprite.x;
                const edy = jugador.y - sprite.y;
                const edist = Math.sqrt(edx * edx + edy * edy);
                if (edist > 0 && edist < 100) {
                    sprite.velocidadX = -(edx / edist) * 3;
                    sprite.velocidadY = -(edy / edist) * 3;
                } else {
                    sprite.velocidadX *= 0.9;
                    sprite.velocidadY *= 0.9;
                }
                break;
                
            case 'patrullar':
                if (Math.random() < 0.02) {
                    sprite.velocidadX = this.aleatorio(-2, 2);
                    sprite.velocidadY = this.aleatorio(-2, 2);
                }
                break;
        }
    }

    // Actualizar trails
    updateTrails() {
        for (let nombre in this.sprites) {
            const sprite = this.sprites[nombre];
            if (sprite.trail && sprite.visible) {
                if (!this.trails[nombre]) this.trails[nombre] = [];
                
                this.trails[nombre].push({
                    x: sprite.x,
                    y: sprite.y,
                    alpha: 1,
                    size: sprite.tamaño
                });
                
                // Mantener solo los últimos 10 puntos
                if (this.trails[nombre].length > 10) {
                    this.trails[nombre].shift();
                }
                
                // Reducir alpha de los puntos del trail
                this.trails[nombre].forEach((point, index) => {
                    point.alpha = (index + 1) / this.trails[nombre].length * 0.5;
                });
            }
        }
    }

    // Renderizar trails
    renderTrails() {
        for (let nombre in this.trails) {
            const sprite = this.sprites[nombre];
            if (!sprite || !sprite.visible) continue;
            
            this.trails[nombre].forEach(point => {
                this.ctx.save();
                this.ctx.globalAlpha = point.alpha;
                this.ctx.fillStyle = sprite.color;
                this.ctx.beginPath();
                this.ctx.arc(point.x, point.y, point.size / 4, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.restore();
            });
        }
    }

    // Renderizar fondo avanzado
    renderBackground() {
        if (!this.backgrounds.tipo) return;
        
        switch (this.backgrounds.tipo) {
            case 'estrellas':
                this.ctx.fillStyle = '#000011';
                this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
                
                // Dibujar estrellas
                this.ctx.fillStyle = '#ffffff';
                for (let i = 0; i < 50; i++) {
                    const x = (i * 37) % this.canvas.width;
                    const y = (i * 23) % this.canvas.height;
                    this.ctx.fillRect(x, y, 1, 1);
                }
                break;
                
            case 'grid':
                this.ctx.fillStyle = '#001122';
                this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
                
                // Dibujar grid
                this.ctx.strokeStyle = '#003344';
                this.ctx.lineWidth = 1;
                for (let x = 0; x < this.canvas.width; x += 20) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(x, 0);
                    this.ctx.lineTo(x, this.canvas.height);
                    this.ctx.stroke();
                }
                for (let y = 0; y < this.canvas.height; y += 20) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(0, y);
                    this.ctx.lineTo(this.canvas.width, y);
                    this.ctx.stroke();
                }
                break;
                
            case 'gradiente':
                const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
                gradient.addColorStop(0, '#001122');
                gradient.addColorStop(1, '#003366');
                this.ctx.fillStyle = gradient;
                this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
                break;
                
            default:
                this.ctx.fillStyle = '#000011';
                this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }

    // Dibujar formas avanzadas
    dibujarFormaAvanzada(forma, x, y, tamaño, rotacion, escala) {
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate(rotacion);
        this.ctx.scale(escala, escala);
        
        switch (forma) {
            case 'hexagono':
                this.ctx.beginPath();
                for (let i = 0; i < 6; i++) {
                    const angle = (i * Math.PI) / 3;
                    const px = Math.cos(angle) * tamaño / 2;
                    const py = Math.sin(angle) * tamaño / 2;
                    if (i === 0) this.ctx.moveTo(px, py);
                    else this.ctx.lineTo(px, py);
                }
                this.ctx.closePath();
                this.ctx.fill();
                break;
                
            case 'pentagono':
                this.ctx.beginPath();
                for (let i = 0; i < 5; i++) {
                    const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
                    const px = Math.cos(angle) * tamaño / 2;
                    const py = Math.sin(angle) * tamaño / 2;
                    if (i === 0) this.ctx.moveTo(px, py);
                    else this.ctx.lineTo(px, py);
                }
                this.ctx.closePath();
                this.ctx.fill();
                break;
                
            case 'rombo':
                this.ctx.beginPath();
                this.ctx.moveTo(0, -tamaño/2);
                this.ctx.lineTo(tamaño/2, 0);
                this.ctx.lineTo(0, tamaño/2);
                this.ctx.lineTo(-tamaño/2, 0);
                this.ctx.closePath();
                this.ctx.fill();
                break;
                
            case 'flecha':
                this.ctx.beginPath();
                this.ctx.moveTo(0, -tamaño/2);
                this.ctx.lineTo(tamaño/3, -tamaño/6);
                this.ctx.lineTo(tamaño/6, -tamaño/6);
                this.ctx.lineTo(tamaño/6, tamaño/2);
                this.ctx.lineTo(-tamaño/6, tamaño/2);
                this.ctx.lineTo(-tamaño/6, -tamaño/6);
                this.ctx.lineTo(-tamaño/3, -tamaño/6);
                this.ctx.closePath();
                this.ctx.fill();
                break;
                
            case 'rayo':
                this.ctx.beginPath();
                this.ctx.moveTo(-tamaño/4, -tamaño/2);
                this.ctx.lineTo(tamaño/4, -tamaño/4);
                this.ctx.lineTo(0, 0);
                this.ctx.lineTo(tamaño/2, tamaño/4);
                this.ctx.lineTo(0, tamaño/2);
                this.ctx.lineTo(-tamaño/4, 0);
                this.ctx.closePath();
                this.ctx.fill();
                break;
                
            default:
                // Formas básicas existentes
                switch (forma) {
                    case 'circulo':
                        this.ctx.beginPath();
                        this.ctx.arc(0, 0, tamaño / 2, 0, 2 * Math.PI);
                        this.ctx.fill();
                        break;
                    case 'cuadrado':
                        this.ctx.fillRect(-tamaño/2, -tamaño/2, tamaño, tamaño);
                        break;
                    case 'triangulo':
                        this.ctx.beginPath();
                        this.ctx.moveTo(0, -tamaño/2);
                        this.ctx.lineTo(-tamaño/2, tamaño/2);
                        this.ctx.lineTo(tamaño/2, tamaño/2);
                        this.ctx.closePath();
                        this.ctx.fill();
                        break;
                    case 'estrella':
                        this.dibujarEstrella(0, 0, tamaño / 2, 5);
                        break;
                    case 'corazon':
                        this.dibujarCorazon(0, 0, tamaño);
                        break;
                }
        }
        
        this.ctx.restore();
    }

    // ========== MÉTODOS BÁSICOS MEJORADOS ==========
    
    // Iniciar el bucle del juego
    startGame() {
        if (this.gameRunning) return;
        
        this.gameRunning = true;
        this.gameState = 'playing';
        this.gameTime = 0;
        
        if (this.canvas) {
            this.canvas.focus();
        }
        
        const gameLoop = () => {
            if (!this.gameRunning) return;
            
            this.gameTime++;
            this.updateGame();
            this.renderGame();
            
            this.gameLoop = requestAnimationFrame(gameLoop);
        };
        
        gameLoop();
    }

    // Parar el juego
    stopGame() {
        this.gameRunning = false;
        this.gameState = 'paused';
        if (this.gameLoop) {
            cancelAnimationFrame(this.gameLoop);
            this.gameLoop = null;
        }
    }

    // Actualizar lógica del juego AVANZADA
    updateGame() {
        // Actualizar partículas
        this.updateParticles();
        
        // Actualizar trails
        this.updateTrails();
        
        // Actualizar sprites
        for (let nombre in this.sprites) {
            const sprite = this.sprites[nombre];
            if (!sprite.visible) continue;
            
            // Actualizar invulnerabilidad
            if (sprite.invulnerable) {
                sprite.invulnerabilityTime--;
                if (sprite.invulnerabilityTime <= 0) {
                    sprite.invulnerable = false;
                }
            }
            
            // Controles del jugador
            if (sprite.control === 'flechas') {
                if (this.keys['arrowleft']) sprite.velocidadX = -4;
                else if (this.keys['arrowright']) sprite.velocidadX = 4;
                else sprite.velocidadX *= 0.8;
                
                if (this.keys['arrowup']) sprite.velocidadY = -4;
                else if (this.keys['arrowdown']) sprite.velocidadY = 4;
                else sprite.velocidadY *= 0.8;
            }
            
            if (sprite.control === 'wasd') {
                if (this.keys['a']) sprite.velocidadX = -4;
                else if (this.keys['d']) sprite.velocidadX = 4;
                else sprite.velocidadX *= 0.8;
                
                if (this.keys['w']) sprite.velocidadY = -4;
                else if (this.keys['s']) sprite.velocidadY = 4;
                else sprite.velocidadY *= 0.8;
            }
            
            // IA de enemigos
            if (sprite.tipo === 'enemigo' && sprite.ia) {
                this.updateEnemyAI(sprite, nombre);
            }
            
            // Física avanzada
            if (sprite.physics) {
                sprite.velocidadY += this.physics.gravity;
                sprite.velocidadX *= this.physics.friction;
                sprite.velocidadY *= this.physics.friction;
            }
            
            // Aplicar velocidad
            sprite.x += sprite.velocidadX * this.gameSpeed;
            sprite.y += sprite.velocidadY * this.gameSpeed;
            
            // Límites del mundo
            const limites = this.physics.limites || 'rebote';
            
            if (limites === 'rebote') {
                if (sprite.x <= sprite.tamaño/2 || sprite.x >= this.canvas.width - sprite.tamaño/2) {
                    sprite.velocidadX *= -this.physics.bounce;
                    sprite.x = Math.max(sprite.tamaño/2, Math.min(this.canvas.width - sprite.tamaño/2, sprite.x));
                }
                if (sprite.y <= sprite.tamaño/2 || sprite.y >= this.canvas.height - sprite.tamaño/2) {
                    sprite.velocidadY *= -this.physics.bounce;
                    sprite.y = Math.max(sprite.tamaño/2, Math.min(this.canvas.height - sprite.tamaño/2, sprite.y));
                }
            } else if (limites === 'teletransporte') {
                if (sprite.x < 0) sprite.x = this.canvas.width;
                if (sprite.x > this.canvas.width) sprite.x = 0;
                if (sprite.y < 0) sprite.y = this.canvas.height;
                if (sprite.y > this.canvas.height) sprite.y = 0;
            } else {
                // Parar en los bordes
                sprite.x = Math.max(sprite.tamaño/2, Math.min(this.canvas.width - sprite.tamaño/2, sprite.x));
                sprite.y = Math.max(sprite.tamaño/2, Math.min(this.canvas.height - sprite.tamaño/2, sprite.y));
            }
            
            // Actualizar animaciones
            if (sprite.animacion) {
                sprite.animacion.frame++;
                if (sprite.animacion.frame >= sprite.animacion.maxFrames) {
                    sprite.animacion.repeticiones--;
                    sprite.animacion.frame = 0;
                    if (sprite.animacion.repeticiones <= 0) {
                        sprite.animacion = null;
                    }
                }
            }
            
            // Comportamiento de enemigos básicos
            if (sprite.tipo === 'enemigo' && !sprite.ia) {
                if (Math.random() < 0.02) {
                    sprite.velocidadX = this.aleatorio(-2, 2);
                    sprite.velocidadY = this.aleatorio(-2, 2);
                }
            }
        }
        
        // Detectar colisiones
        this.detectCollisions();
    }

    // Manejar colisión AVANZADA
    handleCollision(nombre1, nombre2, sprite1, sprite2) {
        // Jugador vs Enemigo
        if ((sprite1.tipo === 'sprite' && sprite2.tipo === 'enemigo') ||
            (sprite1.tipo === 'enemigo' && sprite2.tipo === 'sprite')) {
            
            const jugador = sprite1.tipo === 'sprite' ? sprite1 : sprite2;
            const enemigo = sprite1.tipo === 'enemigo' ? sprite1 : sprite2;
            
            if (!jugador.invulnerable) {
                jugador.vida -= 15;
                jugador.invulnerable = true;
                jugador.invulnerabilityTime = 60; // 1 segundo de invulnerabilidad
                
                // Crear explosión
                this.crearExplosion(jugador.x, jugador.y, '#ff6b6b');
                
                this.mostrar(`💥 ¡Colisión! Vida: ${jugador.vida}`);
                
                if (jugador.vida <= 0) {
                    this.mostrar(`💀 ¡Game Over! Puntuación final: ${this.gameScore}`);
                    this.gameState = 'gameover';
                    this.stopGame();
                }
            }
        }
        
        // Jugador vs Coleccionable
        if ((sprite1.tipo === 'sprite' && sprite2.tipo === 'coleccionable') ||
            (sprite1.tipo === 'coleccionable' && sprite2.tipo === 'sprite')) {
            
            const coleccionable = sprite1.tipo === 'coleccionable' ? sprite1 : sprite2;
            const nombreColeccionable = sprite1.tipo === 'coleccionable' ? nombre1 : nombre2;
            
            this.gameScore += coleccionable.puntos;
            
            // Crear explosión de partículas doradas
            this.crearExplosion(coleccionable.x, coleccionable.y, '#fdcb6e');
            
            coleccionable.visible = false;
            delete this.sprites[nombreColeccionable];
            
            this.mostrar(`⭐ ¡Coleccionado! +${coleccionable.puntos} puntos. Total: ${this.gameScore}`);
        }
        
        // Jugador vs Power-up
        if ((sprite1.tipo === 'sprite' && sprite2.tipo === 'powerup') ||
            (sprite1.tipo === 'powerup' && sprite2.tipo === 'sprite')) {
            
            const powerup = sprite1.tipo === 'powerup' ? sprite1 : sprite2;
            const jugador = sprite1.tipo === 'sprite' ? sprite1 : sprite2;
            const nombrePowerup = sprite1.tipo === 'powerup' ? nombre1 : nombre2;
            
            // Aplicar efecto del power-up
            switch (powerup.powerType) {
                case 'velocidad':
                    jugador.velocidadX *= 1.5;
                    jugador.velocidadY *= 1.5;
                    this.mostrar(`⚡ ¡Power-up de velocidad!`);
                    break;
                case 'vida':
                    jugador.vida = Math.min(jugador.vidaMax, jugador.vida + 30);
                    this.mostrar(`💖 ¡Power-up de vida! Vida: ${jugador.vida}`);
                    break;
                case 'puntos':
                    this.gameScore += 100;
                    this.mostrar(`💰 ¡Power-up de puntos! +100`);
                    break;
                case 'invulnerabilidad':
                    jugador.invulnerable = true;
                    jugador.invulnerabilityTime = 300; // 5 segundos
                    this.mostrar(`🛡️ ¡Invulnerabilidad activada!`);
                    break;
            }
            
            // Crear explosión especial
            this.crearExplosion(powerup.x, powerup.y, '#f39c12');
            
            powerup.visible = false;
            delete this.sprites[nombrePowerup];
        }
    }

    // Renderizar el juego AVANZADO
    renderGame() {
        if (!this.canvas || !this.ctx) return;
        
        // Limpiar canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Dibujar fondo avanzado
        this.renderBackground();
        
        // Dibujar trails
        this.renderTrails();
        
        // Dibujar sprites
        for (let nombre in this.sprites) {
            const sprite = this.sprites[nombre];
            if (!sprite.visible) continue;
            
            this.ctx.save();
            
            // Aplicar transparencia
            this.ctx.globalAlpha = sprite.transparencia;
            
            // Efecto de parpadeo para invulnerabilidad
            if (sprite.invulnerable && Math.floor(this.gameTime / 5) % 2) {
                this.ctx.globalAlpha *= 0.5;
            }
            
            this.ctx.fillStyle = sprite.color;
            this.ctx.strokeStyle = sprite.color;
            this.ctx.lineWidth = 2;
            
            // Dibujar forma avanzada
            this.dibujarFormaAvanzada(
                sprite.forma, 
                sprite.x, 
                sprite.y, 
                sprite.tamaño, 
                sprite.rotacion, 
                sprite.escala
            );
            
            this.ctx.restore();
            
            // Dibujar barra de vida para sprites del jugador
            if (sprite.tipo === 'sprite' && sprite.vida < sprite.vidaMax) {
                const barWidth = 40;
                const barHeight = 6;
                const x = sprite.x - barWidth/2;
                const y = sprite.y - sprite.tamaño/2 - 15;
                
                // Fondo de la barra
                this.ctx.fillStyle = '#333333';
                this.ctx.fillRect(x, y, barWidth, barHeight);
                
                // Barra de vida
                const healthPercent = sprite.vida / sprite.vidaMax;
                const healthColor = healthPercent > 0.6 ? '#00ff00' : 
                                  healthPercent > 0.3 ? '#ffff00' : '#ff0000';
                this.ctx.fillStyle = healthColor;
                this.ctx.fillRect(x, y, barWidth * healthPercent, barHeight);
                
                // Borde
                this.ctx.strokeStyle = '#ffffff';
                this.ctx.lineWidth = 1;
                this.ctx.strokeRect(x, y, barWidth, barHeight);
            }
        }
        
        // Dibujar partículas
        this.renderParticles();
        
        // Dibujar HUD avanzado
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.fillText(`Puntos: ${this.gameScore}`, 10, 25);
        this.ctx.fillText(`Nivel: ${this.gameLevel}`, 10, 45);
        this.ctx.fillText(`Tiempo: ${Math.floor(this.gameTime/60)}s`, 10, 65);
        
        // Mostrar estado del juego
        if (this.gameState === 'paused') {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = 'bold 24px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('PAUSADO', this.canvas.width/2, this.canvas.height/2);
            this.ctx.textAlign = 'left';
        }
        
        if (this.gameRunning) {
            this.ctx.font = '12px Arial';
            this.ctx.fillText('Controles: Flechas/WASD para mover', 10, this.canvas.height - 10);
        }
    }

    // ========== MÉTODOS ORIGINALES (mantenidos para compatibilidad) ==========

    // Limpiar todo
    clear() {
        if (this.ctx) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
        if (this.output) {
            this.output.textContent = '';
        }
        this.variables = {};
        this.listas = {};
        this.currentX = 50;
        this.currentY = 50;
        this.currentColor = '#ff6b6b';
        this.currentSize = 30;
        this.rotation = 0;
        if (this.cronometro) {
            clearInterval(this.cronometro);
            this.cronometro = null;
        }
        
        // Limpiar sistema de juegos avanzado
        this.stopGame();
        this.sprites = {};
        this.particles = [];
        this.trails = {};
        this.gameScore = 0;
        this.gameLevel = 1;
        this.gameSpeed = 1;
        this.gameTime = 0;
        this.collisions = [];
        this.gameEvents = [];
        this.backgrounds = {};
    }

    // Mostrar texto en la salida
    mostrar(texto) {
        if (this.output) {
            this.output.textContent += texto + '\n';
            this.output.scrollTop = this.output.scrollHeight;
        }
    }

    // Mostrar error
    mostrarError(mensaje) {
        if (this.output) {
            this.output.textContent += `❌ Error: ${mensaje}\n`;
        }
    }

    // Evaluar expresiones matemáticas
    evaluarExpresion(expresion) {
        try {
            let expr = expresion.toString();
            
            // Reemplazar variables
            for (let variable in this.variables) {
                const regex = new RegExp(`\\b${variable}\\b`, 'g');
                expr = expr.replace(regex, this.variables[variable]);
            }
            
            // Reemplazar operadores en español
            expr = expr.replace(/\^/g, '**');
            
            // Evaluar si es una expresión matemática válida
            if (/^[\d\s+\-*/().^**]+$/.test(expr)) {
                return eval(expr);
            }
            
            return expr;
        } catch (error) {
            return expresion;
        }
    }

    // Generar número aleatorio
    aleatorio(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Procesar comando de variable
    procesarVariable(linea) {
        const match = linea.match(/^(\w+)\s*=\s*(.+)$/);
        if (match) {
            const nombre = match[1];
            let valor = match[2].trim();
            
            // Lista
            if (valor.startsWith('[') && valor.endsWith(']')) {
                const elementos = valor.slice(1, -1).split(',').map(e => {
                    const trimmed = e.trim();
                    if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
                        return trimmed.slice(1, -1);
                    }
                    return isNaN(trimmed) ? trimmed : Number(trimmed);
                });
                this.listas[nombre] = elementos;
                this.variables[nombre] = elementos;
                this.mostrar(`✅ Lista ${nombre} = [${elementos.join(', ')}]`);
                return true;
            }
            
            // String
            if ((valor.startsWith('"') && valor.endsWith('"')) || 
                (valor.startsWith("'") && valor.endsWith("'"))) {
                valor = valor.slice(1, -1);
            } else {
                // Número o expresión
                valor = this.evaluarExpresion(valor);
            }
            
            this.variables[nombre] = valor;
            this.mostrar(`✅ Variable ${nombre} = ${valor}`);
            return true;
        }
        return false;
    }

    // Procesar comando mostrar
    procesarMostrar(linea) {
        const match = linea.match(/^mostrar\s+(.+)$/);
        if (match) {
            let contenido = match[1].trim();
            
            // String literal
            if ((contenido.startsWith('"') && contenido.endsWith('"')) || 
                (contenido.startsWith("'") && contenido.endsWith("'"))) {
                contenido = contenido.slice(1, -1);
            } else if (contenido.includes('+')) {
                // Concatenación
                const partes = contenido.split('+').map(p => p.trim());
                contenido = '';
                for (let parte of partes) {
                    if ((parte.startsWith('"') && parte.endsWith('"')) || 
                        (parte.startsWith("'") && parte.endsWith("'"))) {
                        contenido += parte.slice(1, -1);
                    } else if (this.variables[parte] !== undefined) {
                        if (Array.isArray(this.variables[parte])) {
                            contenido += `[${this.variables[parte].join(', ')}]`;
                        } else {
                            contenido += this.variables[parte];
                        }
                    } else {
                        contenido += parte;
                    }
                }
            } else if (this.variables[contenido] !== undefined) {
                if (Array.isArray(this.variables[contenido])) {
                    contenido = `[${this.variables[contenido].join(', ')}]`;
                } else {
                    contenido = this.variables[contenido];
                }
            } else {
                contenido = this.evaluarExpresion(contenido);
            }
            
            this.mostrar(`💬 ${contenido}`);
            return true;
        }
        return false;
    }

    // Detectar colisiones (mantenido)
    detectCollisions() {
        const sprites = Object.keys(this.sprites);
        
        for (let i = 0; i < sprites.length; i++) {
            for (let j = i + 1; j < sprites.length; j++) {
                const sprite1 = this.sprites[sprites[i]];
                const sprite2 = this.sprites[sprites[j]];
                
                if (!sprite1.visible || !sprite2.visible) continue;
                
                const dx = sprite1.x - sprite2.x;
                const dy = sprite1.y - sprite2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const minDistance = (sprite1.tamaño + sprite2.tamaño) / 2;
                
                if (distance < minDistance) {
                    this.handleCollision(sprites[i], sprites[j], sprite1, sprite2);
                }
            }
        }
    }

    // Dibujar estrella (mantenido)
    dibujarEstrella(x, y, radio, puntas) {
        if (!this.ctx) return;
        this.ctx.beginPath();
        for (let i = 0; i < puntas * 2; i++) {
            const r = i % 2 === 0 ? radio : radio / 2;
            const angle = (i * Math.PI) / puntas;
            const px = x + Math.cos(angle) * r;
            const py = y + Math.sin(angle) * r;
            if (i === 0) {
                this.ctx.moveTo(px, py);
            } else {
                this.ctx.lineTo(px, py);
            }
        }
        this.ctx.closePath();
        this.ctx.fill();
    }

    // Dibujar corazón (mantenido)
    dibujarCorazon(x, y, size) {
        if (!this.ctx) return;
        const scale = size / 30;
        this.ctx.beginPath();
        this.ctx.moveTo(x, y + 5 * scale);
        this.ctx.bezierCurveTo(x, y + 2 * scale, x - 5 * scale, y - 2 * scale, x - 10 * scale, y + 2 * scale);
        this.ctx.bezierCurveTo(x - 15 * scale, y + 7 * scale, x - 15 * scale, y + 12 * scale, x - 10 * scale, y + 17 * scale);
        this.ctx.bezierCurveTo(x - 5 * scale, y + 22 * scale, x, y + 27 * scale, x, y + 32 * scale);
        this.ctx.bezierCurveTo(x, y + 27 * scale, x + 5 * scale, y + 22 * scale, x + 10 * scale, y + 17 * range);
        this.ctx.bezierCurveTo(x + 15 * scale, y + 12 * scale, x + 15 * scale, y + 7 * scale, x + 10 * scale, y + 2 * scale);
        this.ctx.bezierCurveTo(x + 5 * scale, y - 2 * scale, x, y + 2 * scale, x, y + 5 * scale);
        this.ctx.fill();
    }

    // Procesar línea individual
    procesarLinea(linea) {
        if (this.procesarVariable(linea)) return;
        if (this.procesarMostrar(linea)) return;
        if (this.procesarVideojuegos(linea)) return;
        if (this.procesarSimulaciones(linea)) return;
        if (this.procesarArte(linea)) return;
        if (this.procesarMatematicas(linea)) return;
        if (linea.trim().toLowerCase() === 'eduardo') {
            this.cargarSuperJuegoEduardo();
            return;
        }
        if (this.procesarVariable(linea)) return;
        if (this.procesarMostrar(linea)) return;
        if (this.procesarVideojuegos(linea)) return;
        if (this.procesarSimulaciones(linea)) return;
        if (this.procesarArte(linea)) return;
        if (this.procesarMatematicas(linea)) return;
        this.mostrarError(`No entiendo el comando: "${linea}"`);
    }

    cargarSuperJuegoEduardo() {
        const codigo = `// 🎮 ¡SUPER JUEGO EDUARDOSCRIPT!

mostrar "¡Recoge todas las gemas y power-ups, esquiva enemigos y disfruta los efectos!"

// Fondo y física
fondo juego gradiente
gravedad 0.4
limites rebote

// Héroe con trail y física
crear sprite heroe circulo azul en 100 200 tamaño 35
sprite heroe control flechas
heroe trail activar
heroe fisica activar

// Enemigos con IA
crear enemigo perseguidor triangulo rojo en 400 100 ia perseguir
crear enemigo patrulla cuadrado morado en 500 250 ia patrullar
crear enemigo esquivo circulo verde en 300 300 ia esquivar

// Power-ups
crear powerup turbo velocidad en 200 80
crear powerup escudo invulnerabilidad en 350 250
crear powerup vida vida en 450 80

// Coleccionables artísticos
crear coleccionable gema1 estrella dorado en 180 120
crear coleccionable gema2 hexagono plateado en 320 180
crear coleccionable gema3 rombo cobre en 480 220

// Efectos artísticos y animaciones
explosion en 300 200 color amarillo
dibujar estrella en 200 100 color dorado tamaño 60
animar color cuadrado en 150 150 tamaño 50 de rojo a azul
animar tamaño circulo en 250 200 color rosa de 20 a 80

// Simulación científica decorativa
simular orbita en 600 100 radio 40 color celeste

mostrar "¡Usa las flechas para moverte! Esquiva enemigos y recoge todo lo que puedas."
iniciar juego`;
        const editor = document.getElementById('pseudocode-editor');
        if (editor) editor.value = codigo;
        this.interpretar(codigo);
    }


    // ================== SIMULACIONES CIENTÍFICAS ==================
    procesarSimulaciones(linea) {
        // Gravedad simple
        const gravedadMatch = linea.match(/^simular\s+gravedad\s+en\s+(\d+)\s+(\d+)\s+color\s+(\w+)$/);
        if (gravedadMatch) {
            const x = parseInt(gravedadMatch[1]);
            const y = parseInt(gravedadMatch[2]);
            const color = this.colors[gravedadMatch[3]] || gravedadMatch[3];
            this.simularGravedad(x, y, color);
            this.mostrar('🌍 Simulación de gravedad iniciada');
            return true;
        }
        // Órbita
        const orbitaMatch = linea.match(/^simular\s+orbita\s+en\s+(\d+)\s+(\d+)\s+radio\s+(\d+)\s+color\s+(\w+)$/);
        if (orbitaMatch) {
            const x = parseInt(orbitaMatch[1]);
            const y = parseInt(orbitaMatch[2]);
            const radio = parseInt(orbitaMatch[3]);
            const color = this.colors[orbitaMatch[4]] || orbitaMatch[4];
            this.simularOrbita(x, y, radio, color);
            this.mostrar('🪐 Simulación de órbita iniciada');
            return true;
        }
        // Rebote
        const reboteMatch = linea.match(/^simular\s+rebote\s+en\s+(\d+)\s+(\d+)\s+color\s+(\w+)$/);
        if (reboteMatch) {
            const x = parseInt(reboteMatch[1]);
            const y = parseInt(reboteMatch[2]);
            const color = this.colors[reboteMatch[3]] || reboteMatch[3];
            this.simularRebote(x, y, color);
            this.mostrar('🏀 Simulación de rebote iniciada');
            return true;
        }
        // Browniano
        const brownianoMatch = linea.match(/^simular\s+browniano\s+en\s+(\d+)\s+(\d+)\s+color\s+(\w+)$/);
        if (brownianoMatch) {
            const x = parseInt(brownianoMatch[1]);
            const y = parseInt(brownianoMatch[2]);
            const color = this.colors[brownianoMatch[3]] || brownianoMatch[3];
            this.simularBrowniano(x, y, color);
            this.mostrar('🦠 Simulación browniana iniciada');
            return true;
        }
        // Onda
        const ondaMatch = linea.match(/^simular\s+onda\s+color\s+(\w+)$/);
        if (ondaMatch) {
            const color = this.colors[ondaMatch[1]] || ondaMatch[1];
            this.simularOnda(color);
            this.mostrar('🌊 Simulación de onda iniciada');
            return true;
        }
        // Crecimiento poblacional
        const crecimientoMatch = linea.match(/^simular\s+crecimiento\s+poblacional$/);
        if (crecimientoMatch) {
            this.simularCrecimiento();
            this.mostrar('📈 Simulación de crecimiento poblacional iniciada');
            return true;
        }
        // Caída libre
        const caidaMatch = linea.match(/^simular\s+caida\s+libre\s+desde\s+(\d+)$/);
        if (caidaMatch) {
            const altura = parseInt(caidaMatch[1]);
            this.simularCaida(altura);
            this.mostrar('🪂 Simulación de caída libre iniciada');
            return true;
        }
        // Graficar función
        const graficarMatch = linea.match(/^graficar\s+funcion\s+(.+)$/);
        if (graficarMatch) {
            const funcion = graficarMatch[1];
            this.graficarFuncion(funcion);
            this.mostrar('📊 Gráfica generada');
            return true;
        }
        // Detener simulaciones
        if (/^detener\s+simulaciones?$/.test(linea)) {
            this.detenerSimulaciones();
            this.mostrar('⏹️ Simulaciones detenidas');
            return true;
        }
        return false;
    }

    // Métodos de simulación (implementaciones sencillas)
    simularGravedad(x, y, color) {
        this.detenerSimulaciones();
        let posY = y, vel = 0;
        this.simulacionActiva = setInterval(() => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.fillStyle = color;
            this.ctx.beginPath();
            this.ctx.arc(x, posY, 20, 0, 2 * Math.PI);
            this.ctx.fill();
            vel += 0.7;
            posY += vel;
            if (posY > this.canvas.height - 20) vel *= -0.7;
        }, 30);
    }
    simularOrbita(x, y, radio, color) {
        this.detenerSimulaciones();
        let ang = 0;
        this.simulacionActiva = setInterval(() => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.strokeStyle = '#888';
            this.ctx.beginPath();
            this.ctx.arc(x, y, radio, 0, 2 * Math.PI);
            this.ctx.stroke();
            this.ctx.fillStyle = color;
            this.ctx.beginPath();
            this.ctx.arc(x + Math.cos(ang) * radio, y + Math.sin(ang) * radio, 18, 0, 2 * Math.PI);
            this.ctx.fill();
            ang += 0.05;
        }, 30);
    }
    simularRebote(x, y, color) {
        this.detenerSimulaciones();
        let posX = x, posY = y, velX = 5, velY = 3;
        this.simulacionActiva = setInterval(() => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.fillStyle = color;
            this.ctx.beginPath();
            this.ctx.arc(posX, posY, 20, 0, 2 * Math.PI);
            this.ctx.fill();
            posX += velX; posY += velY;
            if (posX < 20 || posX > this.canvas.width - 20) velX *= -1;
            if (posY < 20 || posY > this.canvas.height - 20) velY *= -1;
        }, 30);
    }
    simularBrowniano(x, y, color) {
        this.detenerSimulaciones();
        let posX = x, posY = y;
        this.simulacionActiva = setInterval(() => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.fillStyle = color;
            this.ctx.beginPath();
            this.ctx.arc(posX, posY, 18, 0, 2 * Math.PI);
            this.ctx.fill();
            posX += this.aleatorio(-10, 10);
            posY += this.aleatorio(-10, 10);
            posX = Math.max(18, Math.min(this.canvas.width - 18, posX));
            posY = Math.max(18, Math.min(this.canvas.height - 18, posY));
        }, 40);
    }
    simularOnda(color) {
        this.detenerSimulaciones();
        let t = 0;
        this.simulacionActiva = setInterval(() => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.strokeStyle = color;
            this.ctx.beginPath();
            for (let x = 0; x < this.canvas.width; x += 2) {
                const y = 150 + 40 * Math.sin((x + t) * 0.04);
                if (x === 0) this.ctx.moveTo(x, y);
                else this.ctx.lineTo(x, y);
            }
            this.ctx.stroke();
            t += 5;
        }, 30);
    }
    simularCrecimiento() {
        this.detenerSimulaciones();
        let t = 0;
        this.simulacionActiva = setInterval(() => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.strokeStyle = '#00b894';
            this.ctx.beginPath();
            for (let x = 0; x < 300; x++) {
                const y = 250 - 100 * (1 - Math.exp(-0.03 * x));
                if (x === 0) this.ctx.moveTo(x + 50, y);
                else this.ctx.lineTo(x + 50, y);
            }
            this.ctx.stroke();
            t++;
        }, 40);
    }
    simularCaida(altura) {
        this.detenerSimulaciones();
        let posY = 50, vel = 0, g = 1;
        this.simulacionActiva = setInterval(() => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.fillStyle = '#fdcb6e';
            this.ctx.beginPath();
            this.ctx.arc(100, posY, 18, 0, 2 * Math.PI);
            this.ctx.fill();
            vel += g;
            posY += vel;
            if (posY > altura) vel *= -0.7;
        }, 30);
    }
    graficarFuncion(funcion) {
        this.detenerSimulaciones();
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.strokeStyle = '#0984e3';
        this.ctx.beginPath();
        for (let x = 0; x < this.canvas.width; x++) {
            let y;
            try {
                y = eval(funcion.replace(/x/g, x));
            } catch {
                y = 0;
            }
            if (x === 0) this.ctx.moveTo(x, y);
            else this.ctx.lineTo(x, y);
        }
        this.ctx.stroke();
    }
    detenerSimulaciones() {
        if (this.simulacionActiva) {
            clearInterval(this.simulacionActiva);
            this.simulacionActiva = null;
        }
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    // ================== ARTE Y ANIMACIONES ==================
    procesarArte(linea) {
        // Dibujar figura
        const dibujarMatch = linea.match(/^dibujar\s+(\w+)\s+en\s+(\d+)\s+(\d+)\s+color\s+(\w+)\s+tamaño\s+(\d+)$/);
        if (dibujarMatch) {
            const forma = dibujarMatch[1];
            const x = parseInt(dibujarMatch[2]);
            const y = parseInt(dibujarMatch[3]);
            const color = this.colors[dibujarMatch[4]] || dibujarMatch[4];
            const tam = parseInt(dibujarMatch[5]);
            this.ctx.fillStyle = color;
            this.dibujarFormaAvanzada(forma, x, y, tam, 0, 1);
            this.mostrar(`🎨 Figura ${forma} dibujada en (${x},${y})`);
            return true;
        }
        // Animar color
        const animarColorMatch = linea.match(/^animar\s+color\s+(\w+)\s+en\s+(\d+)\s+(\d+)\s+tamaño\s+(\d+)\s+de\s+(\w+)\s+a\s+(\w+)$/);
        if (animarColorMatch) {
            const forma = animarColorMatch[1];
            const x = parseInt(animarColorMatch[2]);
            const y = parseInt(animarColorMatch[3]);
            const tam = parseInt(animarColorMatch[4]);
            const color1 = this.colors[animarColorMatch[5]] || animarColorMatch[5];
            const color2 = this.colors[animarColorMatch[6]] || animarColorMatch[6];
            let t = 0;
            this.detenerSimulaciones();
            this.simulacionActiva = setInterval(() => {
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
                const c = t % 2 === 0 ? color1 : color2;
                this.ctx.fillStyle = c;
                this.dibujarFormaAvanzada(forma, x, y, tam, 0, 1);
                t++;
            }, 400);
            this.mostrar('🌈 Animación de color iniciada');
            return true;
        }
        // Animar tamaño
        const animarTamMatch = linea.match(/^animar\s+tamaño\s+(\w+)\s+en\s+(\d+)\s+(\d+)\s+color\s+(\w+)\s+de\s+(\d+)\s+a\s+(\d+)$/);
        if (animarTamMatch) {
            const forma = animarTamMatch[1];
            const x = parseInt(animarTamMatch[2]);
            const y = parseInt(animarTamMatch[3]);
            const color = this.colors[animarTamMatch[4]] || animarTamMatch[4];
            const tam1 = parseInt(animarTamMatch[5]);
            const tam2 = parseInt(animarTamMatch[6]);
            let t = tam1, dir = 1;
            this.detenerSimulaciones();
            this.simulacionActiva = setInterval(() => {
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
                this.ctx.fillStyle = color;
                this.dibujarFormaAvanzada(forma, x, y, t, 0, 1);
                t += dir * 2;
                if (t >= tam2 || t <= tam1) dir *= -1;
            }, 60);
            this.mostrar('📏 Animación de tamaño iniciada');
            return true;
        }
        return false;
    }

    // ================== MATEMÁTICAS ==================
    procesarMatematicas(linea) {
        // Operación matemática
        const opMatch = linea.match(/^calcular\s+(.+)$/);
        if (opMatch) {
            const expr = opMatch[1];
            let res = this.evaluarExpresion(expr);
            this.mostrar(`🧮 Resultado: ${res}`);
            return true;
        }
        return false;
    }

    // Interpretar código completo
    interpretar(codigo) {
        this.clear();
        const lineas = codigo.split('\n');
        
        let i = 0;
        while (i < lineas.length) {
            const linea = lineas[i].trim();
            
            // Ignorar líneas vacías y comentarios
            if (!linea || linea.startsWith('//')) {
                i++;
                continue;
            }
            
            this.procesarLinea(linea);
            i++;
        }
        
        if (this.output && this.output.textContent === '') {
            this.mostrar('✨ ¡Código ejecutado! Escribe algunos comandos para ver resultados.');
        }
    }
}

// Inicializar el playground
document.addEventListener('DOMContentLoaded', function() {
    const interpreter = new PseudocodigoInterpreter();
    const editor = document.getElementById('pseudocode-editor');
    const btnRun = document.getElementById('btn-run');
    const btnClear = document.getElementById('btn-clear');
    const btnExample = document.getElementById('btn-example');

    // Botón ejecutar
    if (btnRun) {
        btnRun.addEventListener('click', function() {
            const codigo = editor.value;
            interpreter.interpretar(codigo);
        });
    }

    // Botón limpiar
    if (btnClear) {
        btnClear.addEventListener('click', function() {
            editor.value = '';
            interpreter.clear();
        });
    }

    // Botón ejemplo avanzado
    if (btnExample) {
        btnExample.addEventListener('click', function() {
            const ejemploCodigo = `// 🎮 ¡VIDEOJUEGO SÚPER AVANZADO!
// Demostración de todas las nuevas funciones

mostrar "🌟 ¡VIDEOJUEGO AVANZADO CON EFECTOS ESPECIALES!"

// Configurar el mundo del juego
fondo juego estrellas
gravedad 0.3
limites rebote

// Crear héroe con propiedades avanzadas
crear sprite heroe circulo azul en 100 150 tamaño 35
sprite heroe control flechas
heroe trail activar
heroe fisica activar

// Crear enemigos con IA
crear enemigo cazador triangulo rojo en 300 100 ia perseguir
crear enemigo esquivo circulo verde en 400 200 ia esquivar
crear enemigo guardian cuadrado morado en 500 150 ia patrullar

// Crear power-ups especiales
crear powerup velocidad velocidad en 200 100
crear powerup escudo invulnerabilidad en 350 250
crear powerup vida vida en 450 80

// Crear coleccionables con formas nuevas
crear coleccionable gema1 hexagono dorado en 180 120
crear coleccionable gema2 pentagono plateado en 320 180
crear coleccionable gema3 rombo cobre en 480 220

// Efectos visuales
explosion en 300 200 color amarillo
heroe transparencia 0.9
escalar cazador 1.2
rotar guardian 45 grados

mostrar "✨ Mundo creado con efectos avanzados"
mostrar "🎮 Controles: Flechas del teclado"
mostrar "⚡ Recolecta power-ups para habilidades especiales"
mostrar "🌟 Evita enemigos con IA avanzada"

// Iniciar la aventura
iniciar juego
mostrar puntuacion

mostrar "🚀 ¡Disfruta el juego avanzado!"`;

            editor.value = ejemploCodigo;
        });
    }

    // Ejecutar con Ctrl+Enter
    if (editor) {
        editor.addEventListener('keydown', function(e) {
            if (e.ctrlKey && e.key === 'Enter') {
                e.preventDefault();
                if (btnRun) btnRun.click();
            }
        });
    }

    // Mensaje inicial
    interpreter.mostrar('🌟 ¡Bienvenido al Playground SÚPER AVANZADO!');
    interpreter.mostrar('🎮 Sistema de videojuegos completamente renovado con:');
    interpreter.mostrar('⚡ Física avanzada, partículas, trails, IA, power-ups');
    interpreter.mostrar('🎨 Nuevas formas geométricas y efectos visuales');
    interpreter.mostrar('🚀 Animaciones, transparencias, rotaciones y escalado');
    interpreter.mostrar('💡 Usa Ctrl+Enter para ejecutar rápidamente');
    interpreter.mostrar('📋 Presiona "Ejemplo" para ver todas las funciones!');
});