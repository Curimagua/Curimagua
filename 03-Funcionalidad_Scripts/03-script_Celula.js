// Constructor de Células - Script Principal
document.addEventListener('DOMContentLoaded', function() {
    // Referencias a elementos del DOM
    const cellCanvas = document.getElementById('cellCanvas');
    const ctx = cellCanvas.getContext('2d');
    const organelleItems = document.querySelectorAll('.organelle-item');
    const environmentSelect = document.getElementById('environmentSelect');
    const startSimulationBtn = document.getElementById('startSimulation');
    const pauseSimulationBtn = document.getElementById('pauseSimulation');
    const resetCellBtn = document.getElementById('resetCell');
    const dnaViewer = document.getElementById('dnaViewer');
    const cellInfo = document.getElementById('cellInfo');
    const energyEfficiency = document.getElementById('energyEfficiency');
    const cellHealth = document.getElementById('cellHealth');
    const adaptability = document.getElementById('adaptability');
  
    // Configuración del canvas
    function setupCanvas() {
        cellCanvas.width = cellCanvas.offsetWidth;
        cellCanvas.height = cellCanvas.offsetHeight;
        
        // Dibujar membrana celular inicial
        drawCellMembrane();
    }

    // Variables para la simulación
    let isSimulationRunning = false;
    let animationFrameId = null;
    let organelles = [];
    let currentEnvironment = 'normal';
    let score = 0;
    let achievements = {
        firstCell: { name: 'Primera Célula', description: 'Crear tu primera célula', unlocked: false },
        energyMaster: { name: 'Maestro de la Energía', description: 'Alcanzar 100% de eficiencia energética', unlocked: false },
        completeCell: { name: 'Célula Completa', description: 'Añadir todos los organelos', unlocked: false },
        environmentalist: { name: 'Ambientalista', description: 'Sobrevivir en todos los ambientes', unlocked: false },
        scientist: { name: 'Científico Celular', description: 'Realizar 10 interacciones con organelos', unlocked: false }
    };
    let interactionCount = 0;

    // Sistema de eventos aleatorios
    const randomEvents = [
        { name: 'División Celular', description: 'La célula comienza el proceso de división', effect: triggerCellDivision },
        { name: 'Ataque Viral', description: '¡Un virus está atacando la célula!', effect: handleViralAttack },
        { name: 'Lluvia de Nutrientes', description: 'Lluvia de nutrientes disponibles', effect: addNutrients },
        { name: 'Estrés Oxidativo', description: 'Aumento del estrés oxidativo', effect: handleOxidativeStress },
        { name: 'Señal Hormonal', description: 'Recepción de señal hormonal', effect: handleHormoneSignal }
    ];

    // Función para mostrar logros
    function showAchievement(achievement) {
        const achievementDiv = document.createElement('div');
        achievementDiv.className = 'achievement-notification';
        achievementDiv.innerHTML = `
            <h3>¡Logro Desbloqueado!</h3>
            <p>${achievement.name}</p>
            <p>${achievement.description}</p>
        `;
        document.body.appendChild(achievementDiv);
        setTimeout(() => achievementDiv.remove(), 3000);
        score += 100;
    }

    // Funciones para eventos aleatorios
    function triggerCellDivision() {
        if (organelles.some(org => org.type === 'nucleus')) {
            showMessage('¡La célula está comenzando su división!', 'info');
            // Animación de división celular
        }
    }

    function handleViralAttack() {
        showMessage('¡Ataque viral! Los lisosomas están respondiendo.', 'warning');
        if (organelles.some(org => org.type === 'lysosome')) {
            score += 50;
            showMessage('¡Los lisosomas han neutralizado el virus!', 'success');
        }
    }

    function addNutrients() {
        showMessage('¡Lluvia de nutrientes! La célula está absorbiendo recursos.', 'success');
        if (organelles.some(org => org.type === 'vacuole')) {
            score += 30;
        }
    }

    function handleOxidativeStress() {
        showMessage('¡Estrés oxidativo detectado!', 'warning');
        if (organelles.some(org => org.type === 'peroxisome')) {
            score += 40;
            showMessage('¡Los peroxisomas están neutralizando las especies reactivas de oxígeno!', 'success');
        }
    }

    function handleHormoneSignal() {
        showMessage('¡Señal hormonal recibida!', 'info');
        if (organelles.some(org => org.type === 'golgi')) {
            score += 35;
            showMessage('¡El aparato de Golgi está procesando la respuesta!', 'success');
        }
    }

    function handleProteinSynthesis() {
        if (organelles.some(org => org.type === 'roughER')) {
            score += 45;
            showMessage('¡El Retículo Endoplásmico Rugoso está sintetizando proteínas!', 'success');
        }
    }

    function handleLipidSynthesis() {
        if (organelles.some(org => org.type === 'smoothER')) {
            score += 40;
            showMessage('¡El Retículo Endoplásmico Liso está sintetizando lípidos!', 'success');
        }
    }

    function handleXInactivation() {
        if (organelles.some(org => org.type === 'barr')) {
            score += 30;
            showMessage('¡El Cuerpo de Barr está regulando la expresión génica!', 'success');
        }
    }

    function handleMelaninProduction() {
        if (organelles.some(org => org.type === 'melanosomes')) {
            score += 35;
            showMessage('¡Los Melanosomas están produciendo pigmentos!', 'success');
        }
    }

    function handleLipidConversion() {
        if (organelles.some(org => org.type === 'glyoxysomes')) {
            score += 40;
            showMessage('¡Los Glioxisomas están convirtiendo lípidos en azúcares!', 'success');
        }
    }

    function handlePlastidFunction() {
        if (organelles.some(org => org.type === 'plastids')) {
            score += 35;
            showMessage('¡Los Plastos están almacenando nutrientes y pigmentos!', 'success');
        }
    }
    
    // Colores para los diferentes entornos
    const environmentColors = {
        normal: 'rgba(220, 240, 255, 0.3)',
        acidic: 'rgba(255, 200, 200, 0.3)',
        basic: 'rgba(200, 255, 200, 0.3)',
        hypotonic: 'rgba(200, 200, 255, 0.3)',
        hypertonic: 'rgba(255, 255, 200, 0.3)'
    };

    // Propiedades de los organelos
    const organelleProperties = {
        nucleus: {
            name: 'Núcleo',
            color: '#8A2BE2',
            size: 50,
            description: 'Centro de control de la célula que contiene el material genético.',
            dnaSequence: 'ATGCAAGTCGATCG',
            function: 'Almacena y protege el ADN, controla la expresión génica.',
            interactivity: 'Pulsa para ver la división celular'
        },
        mitochondria: {
            name: 'Mitocondria',
            color: '#FF5733',
            size: 30,
            description: 'Centrales energéticas de la célula.',
            dnaSequence: 'GCTATAGCTAGCTA',
            function: 'Produce ATP a través de la respiración celular.',
            interactivity: 'Pulsa para aumentar la producción de energía'
        },
        chloroplast: {
            name: 'Cloroplasto',
            color: '#33FF57',
            size: 35,
            description: 'Organelos que realizan la fotosíntesis en células vegetales.',
            dnaSequence: 'TAGCATGCATGCAT',
            function: 'Convierte la energía solar en energía química mediante la fotosíntesis.',
            interactivity: 'Pulsa para activar la fotosíntesis'
        },
        golgi: {
            name: 'Aparato de Golgi',
            color: '#FFC300',
            size: 40,
            description: 'Procesa y empaqueta proteínas para su transporte.',
            dnaSequence: 'CGTAGCTAGCTAGC',
            function: 'Modifica, clasifica y empaqueta proteínas para su secreción o uso celular.',
            interactivity: 'Pulsa para empaquetar proteínas'
        },
        er: {
            name: 'Retículo Endoplásmico',
            color: '#3498DB',
            size: 45,
            description: 'Red de membranas que transporta materiales dentro de la célula.',
            dnaSequence: 'ATCGATCGATCGAT',
            function: 'Sintetiza lípidos y proteínas, transporta materiales dentro de la célula.',
            interactivity: 'Pulsa para sintetizar proteínas'
        },
        lysosome: {
            name: 'Lisosoma',
            color: '#9B59B6',
            size: 25,
            description: 'Vesículas que contienen enzimas digestivas.',
            dnaSequence: 'GCTAGCTAGCTAGC',
            function: 'Digiere materiales celulares y descompone desechos.',
            interactivity: 'Pulsa para digerir desechos'
        },
        ribosome: {
            name: 'Ribosoma',
            color: '#2C3E50',
            size: 15,
            description: 'Estructuras que sintetizan proteínas.',
            dnaSequence: 'ATGCATGCATGCAT',
            function: 'Ensambla proteínas siguiendo las instrucciones del ARN mensajero.',
            interactivity: 'Pulsa para sintetizar proteínas'
        },
        vacuole: {
            name: 'Vacuola',
            color: '#85C1E9',
            size: 55,
            description: 'Sacos llenos de líquido que almacenan nutrientes y desechos.',
            dnaSequence: 'TAGCTAGCTAGCTA',
            function: 'Almacena agua, nutrientes y desechos, mantiene la turgencia celular.',
            interactivity: 'Pulsa para almacenar nutrientes'
        },
        peroxisome: {
            name: 'Peroxisoma',
            color: '#E67E22',
            size: 20,
            description: 'Organelos que descomponen sustancias tóxicas y participan en el metabolismo.',
            dnaSequence: 'CGTAGCTAGCTAGT',
            function: 'Descompone peróxido de hidrógeno y otras toxinas.',
            interactivity: 'Pulsa para descomponer toxinas'
        },
        centrosome: {
            name: 'Centrosoma',
            color: '#27AE60',
            size: 25,
            description: 'Centro organizador de microtúbulos durante la división celular.',
            dnaSequence: 'TAGCTAGCTAGCTT',
            function: 'Organiza los microtúbulos y participa en la división celular.',
            interactivity: 'Pulsa para iniciar la mitosis'
        },
        cilia: {
            name: 'Cilios',
            color: '#95A5A6',
            size: 30,
            description: 'Extensiones móviles de la membrana celular.',
            dnaSequence: 'ATCGATCGATCGAA',
            function: 'Permite el movimiento celular y la detección de señales externas.',
            interactivity: 'Pulsa para mover los cilios'
        },
        cytoskeleton: {
            name: 'Citoesqueleto',
            color: '#34495E',
            size: 35,
            description: 'Red de filamentos que da forma y soporte a la célula.',
            dnaSequence: 'GCTAGCTAGCTAGT',
            function: 'Mantiene la forma celular y permite el movimiento de organelos.',
            interactivity: 'Pulsa para reorganizar el citoesqueleto'
        },
        microfilaments: {
            name: 'Microfilamentos',
            color: '#7F8C8D',
            size: 20,
            description: 'Filamentos de actina que participan en el movimiento celular.',
            dnaSequence: 'TAGCTAGCTAGCTA',
            function: 'Participa en la contracción celular y el movimiento de organelos.',
            interactivity: 'Pulsa para activar los microfilamentos'
        },
        microtubules: {
            name: 'Microtúbulos',
            color: '#BDC3C7',
            size: 25,
            description: 'Túbulos que forman parte del citoesqueleto.',
            dnaSequence: 'ATCGATCGATCGAT',
            function: 'Mantiene la estructura celular y participa en el transporte de vesículas.',
            interactivity: 'Pulsa para reorganizar los microtúbulos'
        },
        vesicles: {
            name: 'Vesículas de Transporte',
            color: '#F1C40F',
            size: 15,
            description: 'Pequeñas bolsas que transportan materiales dentro de la célula.',
            dnaSequence: 'CGTAGCTAGCTAGT',
            function: 'Transporta proteínas y lípidos entre organelos.',
            interactivity: 'Pulsa para transportar materiales'
        },
        roughER: {
            name: 'Retículo Endoplásmico Rugoso',
            color: '#3498DB',
            size: 40,
            description: 'Retículo endoplásmico con ribosomas adheridos.',
            dnaSequence: 'GCTAGCTAGCTAGT',
            function: 'Sintetiza proteínas y las procesa para su exportación.',
            interactivity: 'Pulsa para sintetizar proteínas'
        },
        smoothER: {
            name: 'Retículo Endoplásmico Liso',
            color: '#2980B9',
            size: 35,
            description: 'Retículo endoplásmico sin ribosomas.',
            dnaSequence: 'ATCGATCGATCGAT',
            function: 'Sintetiza lípidos y desintoxica sustancias nocivas.',
            interactivity: 'Pulsa para sintetizar lípidos'
        },
        barr: {
            name: 'Cuerpo de Barr',
            color: '#8E44AD',
            size: 20,
            description: 'Cromosoma X inactivo en células femeninas.',
            dnaSequence: 'TAGCTAGCTAGCTA',
            function: 'Compensa la dosis génica en células femeninas.',
            interactivity: 'Pulsa para ver la inactivación del cromosoma X'
        },
        melanosomes: {
            name: 'Melanosomas',
            color: '#4A235A',
            size: 25,
            description: 'Organelos que producen y almacenan melanina.',
            dnaSequence: 'CGTAGCTAGCTAGT',
            function: 'Sintetiza y almacena pigmentos de melanina.',
            interactivity: 'Pulsa para producir melanina'
        },
        glyoxysomes: {
            name: 'Glioxisomas',
            color: '#D35400',
            size: 20,
            description: 'Organelos que participan en la conversión de lípidos a carbohidratos.',
            dnaSequence: 'ATCGATCGATCGAT',
            function: 'Convierte ácidos grasos en azúcares.',
            interactivity: 'Pulsa para convertir lípidos'
        },
        plastids: {
            name: 'Plastos',
            color: '#27AE60',
            size: 30,
            description: 'Familia de organelos que incluye cloroplastos y cromoplastos.',
            dnaSequence: 'GCTAGCTAGCTAGT',
            function: 'Almacena nutrientes y pigmentos.',
            interactivity: 'Pulsa para ver los diferentes tipos de plastos'
        }
    };

    // Inicializar el sistema de arrastrar y soltar
    function initDragAndDrop() {
        organelleItems.forEach(item => {
            item.addEventListener('dragstart', handleDragStart);
            item.addEventListener('dragend', handleDragEnd);
        });

        cellCanvas.addEventListener('dragover', handleDragOver);
        cellCanvas.addEventListener('drop', handleDrop);
    }

    // Manejadores de eventos para arrastrar y soltar
    function handleDragStart(e) {
        this.classList.add('dragging');
        e.dataTransfer.setData('text/plain', this.getAttribute('data-type'));
    }

    function handleDragEnd() {
        this.classList.remove('dragging');
    }

    function handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
    }

    function handleDrop(e) {
        e.preventDefault();
        const organelleType = e.dataTransfer.getData('text/plain');
        const rect = cellCanvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Verificar si el organelo está dentro de la membrana celular
        const centerX = cellCanvas.width / 2;
        const centerY = cellCanvas.height / 2;
        const cellRadius = Math.min(centerX, centerY) * 0.85;
        
        const distanceFromCenter = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
        
        if (distanceFromCenter <= cellRadius) {
            addOrganelle(organelleType, x, y);
            updateCellInfo();
            updateDNAViewer();
            updateCellStats();
        }
    }

    // Añadir un organelo a la célula
    function addOrganelle(type, x, y) {
        if (organelleProperties[type]) {
            // Verificar si ya existe un núcleo (solo puede haber uno)
            if (type === 'nucleus' && organelles.some(org => org.type === 'nucleus')) {
                showMessage('¡La célula ya tiene un núcleo!', 'warning');
                return;
            }

            const props = organelleProperties[type];
            const organelle = {
                type: type,
                x: x,
                y: y,
                size: props.size,
                color: props.color,
                rotation: 0,
                velocity: {
                    x: Math.random() * 0.4 - 0.2,
                    y: Math.random() * 0.4 - 0.2
                }
            };

            organelles.push(organelle);
            drawCell();
            
            // Mostrar mensaje de información
            showMessage(`¡${props.name} añadido a la célula!`, 'success');
        }
    }

    // Dibujar la membrana celular
    let time = 0;
    function drawCellMembrane() {
        const centerX = cellCanvas.width / 2;
        const centerY = cellCanvas.height / 2;
        const baseRadius = Math.min(centerX, centerY) * 0.85;

        // Crear deformación orgánica
        time += 0.01;
        ctx.beginPath();
        ctx.moveTo(centerX + baseRadius * Math.cos(0), centerY + baseRadius * Math.sin(0));

        for (let angle = 0; angle <= Math.PI * 2; angle += 0.01) {
            const noiseX = Math.sin(angle * 3 + time) * 10;
            const noiseY = Math.cos(angle * 4 + time) * 10;
            const deformedRadius = baseRadius + Math.sin(angle * 6 + time) * 15;
            const x = centerX + (deformedRadius + noiseX) * Math.cos(angle);
            const y = centerY + (deformedRadius + noiseY) * Math.sin(angle);
            ctx.lineTo(x, y);
        }
        ctx.closePath();

        // Dibujar citoplasma con gradiente
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, baseRadius);
        gradient.addColorStop(0, 'rgba(220, 240, 255, 0.6)');
        gradient.addColorStop(1, environmentColors[currentEnvironment]);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Dibujar membrana con efecto de doble capa lipídica
        ctx.lineWidth = 8;
        ctx.strokeStyle = 'rgba(26, 46, 77, 0.8)';
        ctx.stroke();

        // Dibujar segunda capa lipídica con efecto ondulante
        ctx.beginPath();
        for (let angle = 0; angle <= Math.PI * 2; angle += 0.01) {
            const noiseX = Math.sin(angle * 3 + time) * 8;
            const noiseY = Math.cos(angle * 4 + time) * 8;
            const deformedRadius = baseRadius - 4 + Math.sin(angle * 6 + time) * 12;
            const x = centerX + (deformedRadius + noiseX) * Math.cos(angle);
            const y = centerY + (deformedRadius + noiseY) * Math.sin(angle);
            if (angle === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = 'rgba(13, 71, 39, 0.8)';
        ctx.stroke();

        // Añadir proteínas de membrana con movimiento
        for (let i = 0; i < 40; i++) {
            const baseAngle = (Math.PI * 2 * i) / 40;
            const angle = baseAngle + Math.sin(time + i) * 0.1;
            const proteinRadius = baseRadius + Math.sin(baseAngle * 6 + time) * 15;
            const x = centerX + proteinRadius * Math.cos(angle);
            const y = centerY + proteinRadius * Math.sin(angle);
            
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#2980b9';
            ctx.fill();
        }

        // Añadir canales iónicos con movimiento
        for (let i = 0; i < 12; i++) {
            const baseAngle = (Math.PI * 2 * i) / 12;
            const angle = baseAngle + Math.cos(time + i) * 0.1;
            const channelRadius = baseRadius + Math.sin(baseAngle * 6 + time) * 15;
            const x = centerX + channelRadius * Math.cos(angle);
            const y = centerY + channelRadius * Math.sin(angle);
            
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#e74c3c';
            ctx.fill();
            ctx.strokeStyle = '#c0392b';
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    }

    // Dibujar la célula completa con todos sus organelos
    function drawCell() {
        ctx.clearRect(0, 0, cellCanvas.width, cellCanvas.height);
        drawCellMembrane();

        // Dibujar citoplasma
        const centerX = cellCanvas.width / 2;
        const centerY = cellCanvas.height / 2;

        // Dibujar organelos
        organelles.forEach(organelle => {
            drawOrganelle(organelle);
        });
    }

    // Dibujar un organelo individual
    function drawOrganelle(organelle) {
        ctx.save();
        ctx.translate(organelle.x, organelle.y);
        ctx.rotate(organelle.rotation);

        // Dibujar formas específicas según el tipo de organelo
        switch(organelle.type) {
            case 'nucleus':
                // Núcleo con membrana nuclear y efecto ondulante
                const nucleusWave = Math.sin(time * 2) * 3;
                
                // Efecto de brillo alrededor del núcleo
                const glowRadius = organelle.size + nucleusWave + 5;
                const glow = ctx.createRadialGradient(0, 0, organelle.size, 0, 0, glowRadius);
                glow.addColorStop(0, 'rgba(65, 105, 225, 0.7)');
                glow.addColorStop(1, 'rgba(65, 105, 225, 0)');
                ctx.beginPath();
                ctx.arc(0, 0, glowRadius, 0, Math.PI * 2);
                ctx.fillStyle = glow;
                ctx.fill();
                
                // Núcleo con gradiente
                const nucleusGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, organelle.size + nucleusWave);
                nucleusGradient.addColorStop(0, '#6A89CC');
                nucleusGradient.addColorStop(0.7, '#4A69BD');
                nucleusGradient.addColorStop(1, '#1E3799');
                
                ctx.beginPath();
                ctx.arc(0, 0, organelle.size + nucleusWave, 0, Math.PI * 2);
                ctx.fillStyle = nucleusGradient;
                ctx.fill();
                ctx.lineWidth = 2;
                ctx.strokeStyle = '#000';
                ctx.stroke();
                
                // Cromatina con movimiento y brillo
                for (let i = 0; i < 12; i++) {
                    const angle = (Math.PI * 2 * i / 12) + time;
                    const distance = (Math.sin(time + i) * 0.3 + 0.7) * organelle.size * 0.7;
                    const x = Math.cos(angle) * distance;
                    const y = Math.sin(angle) * distance;
                    
                    // Efecto de brillo para la cromatina
                    ctx.beginPath();
                    ctx.arc(x, y, 5, 0, Math.PI * 2);
                    const chromatinGlow = ctx.createRadialGradient(x, y, 0, x, y, 5);
                    chromatinGlow.addColorStop(0, 'rgba(44, 62, 80, 0.8)');
                    chromatinGlow.addColorStop(1, 'rgba(44, 62, 80, 0)');
                    ctx.fillStyle = chromatinGlow;
                    ctx.fill();
                    
                    ctx.beginPath();
                    ctx.arc(x, y, 3, 0, Math.PI * 2);
                    ctx.fillStyle = '#2C3E50';
                    ctx.fill();
                }
                break;
                
            case 'mitochondria':
                // Mitocondria con crestas dinámicas y efectos de energía
                const mitochondriaWave = Math.sin(time * 3) * 3;
                
                // Efecto de energía alrededor de la mitocondria
                const energyGlow = ctx.createRadialGradient(0, 0, organelle.size, 0, 0, organelle.size + 8);
                energyGlow.addColorStop(0, 'rgba(231, 76, 60, 0.5)');
                energyGlow.addColorStop(1, 'rgba(231, 76, 60, 0)');
                ctx.beginPath();
                ctx.ellipse(0, 0, organelle.size + mitochondriaWave + 8, (organelle.size + mitochondriaWave) / 2 + 8, 0, 0, Math.PI * 2);
                ctx.fillStyle = energyGlow;
                ctx.fill();
                
                // Cuerpo de la mitocondria con gradiente
                const mitoGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, organelle.size + mitochondriaWave);
                mitoGradient.addColorStop(0, '#E74C3C');
                mitoGradient.addColorStop(0.7, '#C0392B');
                mitoGradient.addColorStop(1, '#922B21');
                
                ctx.beginPath();
                ctx.ellipse(0, 0, organelle.size + mitochondriaWave, (organelle.size + mitochondriaWave) / 2, 0, 0, Math.PI * 2);
                ctx.fillStyle = mitoGradient;
                ctx.fill();
                ctx.lineWidth = 1.5;
                ctx.strokeStyle = '#641E16';
                ctx.stroke();
                
                // Crestas mitocondriales animadas con efecto de energía
                for (let i = -3; i <= 3; i++) {
                    ctx.beginPath();
                    ctx.moveTo(-organelle.size + 5, i * 3);
                    const waveOffset = Math.sin(time * 2 + i) * 4;
                    ctx.quadraticCurveTo(0, i * 3 + waveOffset, organelle.size - 5, i * 3);
                    ctx.lineWidth = 1.5;
                    
                    // Efecto de brillo en las crestas
                    const crestaGlow = ctx.createLinearGradient(-organelle.size + 5, i * 3, organelle.size - 5, i * 3);
                    crestaGlow.addColorStop(0, '#7D3C98');
                    crestaGlow.addColorStop(0.5, '#AF7AC5');
                    crestaGlow.addColorStop(1, '#7D3C98');
                    ctx.strokeStyle = crestaGlow;
                    ctx.stroke();
                    
                    // Partículas de energía
                    if (Math.random() > 0.7) {
                        const particleX = Math.random() * organelle.size * 2 - organelle.size;
                        const particleY = i * 3 + waveOffset;
                        ctx.beginPath();
                        ctx.arc(particleX, particleY, 1, 0, Math.PI * 2);
                        ctx.fillStyle = '#F39C12';
                        ctx.fill();
                    }
                }
                break;
                
            case 'chloroplast':
                // Cloroplasto con tilacoides dinámicos y efecto fotosintético
                const chloroplastWave = Math.sin(time * 2.5) * 3;
                
                // Efecto de fotosíntesis alrededor del cloroplasto
                const photoGlow = ctx.createRadialGradient(0, 0, organelle.size, 0, 0, organelle.size + 10);
                photoGlow.addColorStop(0, 'rgba(46, 204, 113, 0.4)');
                photoGlow.addColorStop(1, 'rgba(46, 204, 113, 0)');
                ctx.beginPath();
                ctx.ellipse(0, 0, organelle.size + chloroplastWave + 10, (organelle.size + chloroplastWave) / 2 + 10, 0, 0, Math.PI * 2);
                ctx.fillStyle = photoGlow;
                ctx.fill();
                
                // Cuerpo del cloroplasto con gradiente
                const chloroGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, organelle.size + chloroplastWave);
                chloroGradient.addColorStop(0, '#2ECC71');
                chloroGradient.addColorStop(0.7, '#27AE60');
                chloroGradient.addColorStop(1, '#1E8449');
                
                ctx.beginPath();
                ctx.ellipse(0, 0, organelle.size + chloroplastWave, (organelle.size + chloroplastWave) / 2, 0, 0, Math.PI * 2);
                ctx.fillStyle = chloroGradient;
                ctx.fill();
                ctx.lineWidth = 1.5;
                ctx.strokeStyle = '#145A32';
                ctx.stroke();
                
                // Tilacoides con movimiento y efecto de luz
                for (let i = -2; i <= 2; i++) {
                    const offset = Math.sin(time * 2 + i) * 4;
                    
                    // Efecto de brillo en los tilacoides
                    const thylakoidGlow = ctx.createRadialGradient(offset, i * 5, 0, offset, i * 5, organelle.size * 0.7);
                    thylakoidGlow.addColorStop(0, 'rgba(39, 174, 96, 0.8)');
                    thylakoidGlow.addColorStop(1, 'rgba(39, 174, 96, 0.2)');
                    
                    ctx.beginPath();
                    ctx.ellipse(offset, i * 5, organelle.size * 0.7, 2, Math.sin(time) * 0.3, 0, Math.PI * 2);
                    ctx.fillStyle = thylakoidGlow;
                    ctx.fill();
                    
                    // Partículas de luz fotosintética
                    if (Math.random() > 0.8) {
                        const particleAngle = Math.random() * Math.PI * 2;
                        const particleDistance = Math.random() * organelle.size * 0.6;
                        const particleX = offset + Math.cos(particleAngle) * particleDistance;
                        const particleY = i * 5 + Math.sin(particleAngle) * particleDistance;
                        ctx.beginPath();
                        ctx.arc(particleX, particleY, 1, 0, Math.PI * 2);
                        ctx.fillStyle = '#F1C40F';
                        ctx.fill();
                    }
                }
                break;
                
            case 'golgi':
                // Aparato de Golgi con cisternas dinámicas y efecto de transporte
                
                // Efecto de transporte vesicular
                const golgiGlow = ctx.createRadialGradient(0, 0, organelle.size * 0.8, 0, 0, organelle.size * 1.5);
                golgiGlow.addColorStop(0, 'rgba(155, 89, 182, 0.3)');
                golgiGlow.addColorStop(1, 'rgba(155, 89, 182, 0)');
                ctx.beginPath();
                ctx.arc(0, 0, organelle.size * 1.5, 0, Math.PI * 2);
                ctx.fillStyle = golgiGlow;
                ctx.fill();
                
                // Cisternas con gradiente y movimiento ondulante
                for (let i = 0; i < 6; i++) {
                    const offset = Math.sin(time + i * 0.5) * 4;
                    
                    // Gradiente para cada cisterna
                    const cisternaGradient = ctx.createLinearGradient(-organelle.size, i * 6 - 15, organelle.size, i * 6 - 15);
                    cisternaGradient.addColorStop(0, '#9B59B6');
                    cisternaGradient.addColorStop(0.5, '#8E44AD');
                    cisternaGradient.addColorStop(1, '#9B59B6');
                    
                    ctx.beginPath();
                    ctx.ellipse(offset, i * 6 - 15, organelle.size * 0.8, 4, 0, 0, Math.PI * 2);
                    ctx.fillStyle = cisternaGradient;
                    ctx.fill();
                    ctx.lineWidth = 1.5;
                    ctx.strokeStyle = '#6C3483';
                    ctx.stroke();
                    
                    // Vesículas de transporte
                    if (i > 0 && i < 5 && Math.random() > 0.8) {
                        const vesicleX = offset + (Math.random() * organelle.size * 1.6 - organelle.size * 0.8);
                        const vesicleY = i * 6 - 15 + (Math.random() * 8 - 4);
                        ctx.beginPath();
                        ctx.arc(vesicleX, vesicleY, 2, 0, Math.PI * 2);
                        ctx.fillStyle = '#D2B4DE';
                        ctx.fill();
                        ctx.lineWidth = 0.5;
                        ctx.strokeStyle = '#6C3483';
                        ctx.stroke();
                    }
                }
                break;

            case 'roughER':
                // Retículo Endoplásmico Rugoso con ribosomas y efecto de síntesis
                
                // Efecto de síntesis proteica
                const erGlow = ctx.createRadialGradient(0, 0, organelle.size * 0.8, 0, 0, organelle.size * 1.3);
                erGlow.addColorStop(0, 'rgba(52, 152, 219, 0.3)');
                erGlow.addColorStop(1, 'rgba(52, 152, 219, 0)');
                ctx.beginPath();
                ctx.arc(0, 0, organelle.size * 1.3, 0, Math.PI * 2);
                ctx.fillStyle = erGlow;
                ctx.fill();
                
                // Membrana con gradiente
                const erGradient = ctx.createLinearGradient(-organelle.size, 0, organelle.size, 0);
                erGradient.addColorStop(0, '#3498DB');
                erGradient.addColorStop(0.5, '#2980B9');
                erGradient.addColorStop(1, '#3498DB');
                
                ctx.beginPath();
                ctx.moveTo(-organelle.size, 0);
                for (let x = -organelle.size; x <= organelle.size; x += 3) {
                    const y = Math.sin(x * 0.2 + time * 1.5) * 12;
                    ctx.lineTo(x, y);
                }
                ctx.lineWidth = 8;
                ctx.strokeStyle = erGradient;
                ctx.stroke();
                
                // Añadir ribosomas con efecto de síntesis
                for (let x = -organelle.size + 5; x <= organelle.size - 5; x += 6) {
                    const y = Math.sin(x * 0.2 + time * 1.5) * 12;
                    
                    // Brillo de ribosoma activo
                    if (Math.random() > 0.7) {
                        ctx.beginPath();
                        ctx.arc(x, y - 6, 4, 0, Math.PI * 2);
                        const riboGlow = ctx.createRadialGradient(x, y - 6, 0, x, y - 6, 4);
                        riboGlow.addColorStop(0, 'rgba(241, 196, 15, 0.8)');
                        riboGlow.addColorStop(1, 'rgba(241, 196, 15, 0)');
                        ctx.fillStyle = riboGlow;
                        ctx.fill();
                    }
                    
                    // Ribosoma
                    ctx.beginPath();
                    ctx.arc(x, y - 6, 2.5, 0, Math.PI * 2);
                    ctx.fillStyle = '#34495E';
                    ctx.fill();
                    
                    // Partículas de proteína sintetizada
                    if (Math.random() > 0.9) {
                        const proteinX = x + (Math.random() * 6 - 3);
                        const proteinY = y - 10 - Math.random() * 5;
                        ctx.beginPath();
                        ctx.arc(proteinX, proteinY, 1, 0, Math.PI * 2);
                        ctx.fillStyle = '#ECF0F1';
                        ctx.fill();
                    }
                }
                break;

            case 'smoothER':
                // Retículo Endoplásmico Liso con membranas lisas y efecto de síntesis lipídica
                
                // Efecto de síntesis lipídica
                const smoothErGlow = ctx.createRadialGradient(0, 0, organelle.size * 0.8, 0, 0, organelle.size * 1.3);
                smoothErGlow.addColorStop(0, 'rgba(41, 128, 185, 0.2)');
                smoothErGlow.addColorStop(1, 'rgba(41, 128, 185, 0)');
                ctx.beginPath();
                ctx.arc(0, 0, organelle.size * 1.3, 0, Math.PI * 2);
                ctx.fillStyle = smoothErGlow;
                ctx.fill();
                
                // Membrana con gradiente
                const smoothErGradient = ctx.createLinearGradient(-organelle.size, 0, organelle.size, 0);
                smoothErGradient.addColorStop(0, '#3498DB');
                smoothErGradient.addColorStop(0.5, '#2980B9');
                smoothErGradient.addColorStop(1, '#3498DB');
                
                ctx.beginPath();
                ctx.moveTo(-organelle.size, 0);
                for (let x = -organelle.size; x <= organelle.size; x += 2) {
                    const y = Math.sin(x * 0.3 + time * 1.2) * 10;
                    ctx.lineTo(x, y);
                }
                ctx.lineWidth = 6;
                ctx.strokeStyle = smoothErGradient;
                ctx.stroke();
                
                // Partículas lipídicas
                for (let i = 0; i < 8; i++) {
                    const angle = Math.random() * Math.PI * 2;
                    const distance = Math.random() * organelle.size * 0.8;
                    const x = Math.cos(angle) * distance;
                    const y = Math.sin(angle) * distance;
                    
                    ctx.beginPath();
                    ctx.arc(x, y, 1.5, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
                    ctx.fill();
                }
                break;

            case 'melanosomes':
                // Melanosomas con gránulos de melanina y efecto de pigmentación
                
                // Efecto de pigmentación
                const melanoGlow = ctx.createRadialGradient(0, 0, organelle.size * 0.7, 0, 0, organelle.size * 1.2);
                melanoGlow.addColorStop(0, 'rgba(44, 62, 80, 0.3)');
                melanoGlow.addColorStop(1, 'rgba(44, 62, 80, 0)');
                ctx.beginPath();
                ctx.ellipse(0, 0, organelle.size * 1.2, organelle.size * 0.9, 0, 0, Math.PI * 2);
                ctx.fillStyle = melanoGlow;
                ctx.fill();
                
                // Cuerpo del melanosoma con gradiente
                const melanoGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, organelle.size);
                melanoGradient.addColorStop(0, '#34495E');
                melanoGradient.addColorStop(0.7, '#2C3E50');
                melanoGradient.addColorStop(1, '#1B2631');
                
                ctx.beginPath();
                ctx.ellipse(0, 0, organelle.size, organelle.size * 0.7, 0, 0, Math.PI * 2);
                ctx.fillStyle = melanoGradient;
                ctx.fill();
                ctx.lineWidth = 1.5;
                ctx.strokeStyle = '#17202A';
                ctx.stroke();
                
                // Gránulos de melanina con efecto de brillo
                for (let i = 0; i < 12; i++) {
                    const angle = (Math.PI * 2 * i / 12) + time * 0.8;
                    const x = Math.cos(angle) * organelle.size * 0.5;
                    const y = Math.sin(angle) * organelle.size * 0.35;
                    
                    // Brillo de gránulo
                    ctx.beginPath();
                    ctx.arc(x, y, 3, 0, Math.PI * 2);
                    const granuleGlow = ctx.createRadialGradient(x, y, 0, x, y, 3);
                    granuleGlow.addColorStop(0, 'rgba(27, 20, 100, 0.7)');
                    granuleGlow.addColorStop(1, 'rgba(27, 20, 100, 0)');
                    ctx.fillStyle = granuleGlow;
                    ctx.fill();
                    
                    // Gránulo
                    ctx.beginPath();
                    ctx.arc(x, y, 2, 0, Math.PI * 2);
                    ctx.fillStyle = '#1B1464';
                    ctx.fill();
                }
                
                // Partículas de melanina en formación
                for (let i = 0; i < 5; i++) {
                    if (Math.random() > 0.7) {
                        const angle = Math.random() * Math.PI * 2;
                        const distance = Math.random() * organelle.size * 0.4;
                        const x = Math.cos(angle) * distance;
                        const y = Math.sin(angle) * distance;
                        
                        ctx.beginPath();
                        ctx.arc(x, y, 1, 0, Math.PI * 2);
                        ctx.fillStyle = '#2E4053';
                        ctx.fill();
                    }
                }
                break;

            case 'glyoxysomes':
                // Glioxisomas con estructura enzimática y efecto metabólico
                
                // Efecto metabólico
                const glyoxyGlow = ctx.createRadialGradient(0, 0, organelle.size * 0.8, 0, 0, organelle.size * 1.3);
                glyoxyGlow.addColorStop(0, 'rgba(211, 84, 0, 0.3)');
                glyoxyGlow.addColorStop(1, 'rgba(211, 84, 0, 0)');
                ctx.beginPath();
                ctx.arc(0, 0, organelle.size * 1.3, 0, Math.PI * 2);
                ctx.fillStyle = glyoxyGlow;
                ctx.fill();
                
                // Cuerpo del glioxisoma con gradiente
                const glyoxyGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, organelle.size);
                glyoxyGradient.addColorStop(0, '#E67E22');
                glyoxyGradient.addColorStop(0.7, '#D35400');
                glyoxyGradient.addColorStop(1, '#A04000');
                
                ctx.beginPath();
                ctx.arc(0, 0, organelle.size, 0, Math.PI * 2);
                ctx.fillStyle = glyoxyGradient;
                ctx.fill();
                ctx.lineWidth = 1.5;
                ctx.strokeStyle = '#873600';
                ctx.stroke();
                
                // Patrón enzimático con efecto pulsante
                for (let i = 0; i < 8; i++) {
                    const angle = (Math.PI * 2 * i / 8) + time;
                    const pulseSize = (Math.sin(time * 2) * 0.1 + 0.9);
                    const x = Math.cos(angle) * organelle.size * 0.6 * pulseSize;
                    const y = Math.sin(angle) * organelle.size * 0.6 * pulseSize;
                    
                    // Líneas enzimáticas con gradiente
                    const enzymeGradient = ctx.createLinearGradient(0, 0, x, y);
                    enzymeGradient.addColorStop(0, '#D35400');
                    enzymeGradient.addColorStop(1, '#A04000');
                    
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.lineTo(x, y);
                    ctx.lineWidth = 2;
                    ctx.strokeStyle = enzymeGradient;
                    ctx.stroke();
                    
                    // Puntos de actividad enzimática
                    ctx.beginPath();
                    ctx.arc(x, y, 2, 0, Math.PI * 2);
                    ctx.fillStyle = '#F39C12';
                    ctx.fill();
                }
                
                // Partículas metabólicas
                for (let i = 0; i < 5; i++) {
                    if (Math.random() > 0.8) {
                        const angle = Math.random() * Math.PI * 2;
                        const distance = Math.random() * organelle.size * 0.5;
                        const x = Math.cos(angle) * distance;
                        const y = Math.sin(angle) * distance;
                        
                        ctx.beginPath();
                        ctx.arc(x, y, 1, 0, Math.PI * 2);
                        ctx.fillStyle = '#FDEBD0';
                        ctx.fill();
                    }
                }
                break;

            case 'plastids':
                // Plastos con estructura interna y efecto de almacenamiento
                
                // Efecto de almacenamiento
                const plastidGlow = ctx.createRadialGradient(0, 0, organelle.size * 0.8, 0, 0, organelle.size * 1.3);
                plastidGlow.addColorStop(0, 'rgba(39, 174, 96, 0.3)');
                plastidGlow.addColorStop(1, 'rgba(39, 174, 96, 0)');
                ctx.beginPath();
                ctx.arc(0, 0, organelle.size * 1.3, 0, Math.PI * 2);
                ctx.fillStyle = plastidGlow;
                ctx.fill();
                
                // Cuerpo del plasto con gradiente
                const plastidGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, organelle.size);
                plastidGradient.addColorStop(0, '#2ECC71');
                plastidGradient.addColorStop(0.7, '#27AE60');
                plastidGradient.addColorStop(1, '#1E8449');
                
                ctx.beginPath();
                ctx.arc(0, 0, organelle.size, 0, Math.PI * 2);
                ctx.fillStyle = plastidGradient;
                ctx.fill();
                ctx.lineWidth = 1.5;
                ctx.strokeStyle = '#145A32';
                ctx.stroke();
                
                // Membranas internas con rotación y brillo
                for (let i = 0; i < 5; i++) {
                    const angle = (Math.PI * 2 * i / 5) + time * 0.5;
                    
                    // Brillo de membrana
                    const membraneGlow = ctx.createLinearGradient(
                        Math.cos(angle) * organelle.size * 0.7,
                        Math.sin(angle) * organelle.size * 0.4,
                        Math.cos(angle + Math.PI) * organelle.size * 0.7,
                        Math.sin(angle + Math.PI) * organelle.size * 0.4
                    );
                    membraneGlow.addColorStop(0, 'rgba(46, 204, 113, 0.8)');
                    membraneGlow.addColorStop(0.5, 'rgba(39, 174, 96, 0.8)');
                    membraneGlow.addColorStop(1, 'rgba(46, 204, 113, 0.8)');
                    
                    ctx.beginPath();
                    ctx.ellipse(0, 0, organelle.size * 0.7, organelle.size * 0.4, angle, 0, Math.PI * 2);
                    ctx.strokeStyle = membraneGlow;
                    ctx.lineWidth = 2;
                    ctx.stroke();
                }
                break;
                
            case 'golgi_old':
                for (let i = 0; i < 5; i++) {
                    const offset = Math.sin(time * 2 + i) * 2;
                    ctx.beginPath();
                    ctx.ellipse(offset, i * 6 - 12, organelle.size - i * 3, 3, Math.sin(time + i) * 0.1, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255, ${195 + i * 10}, 0, 0.8)`;
                    ctx.fill();
                    ctx.lineWidth = 1;
                    ctx.strokeStyle = '#000';
                    ctx.stroke();
                }
                break;
                
            case 'er':
                // Retículo endoplásmico con ondulaciones dinámicas
                ctx.beginPath();
                ctx.moveTo(-organelle.size, -organelle.size / 2);
                
                for (let i = -organelle.size; i <= organelle.size; i += 5) {
                    const y = Math.sin(i * 0.1 + time * 2) * 10;
                    ctx.lineTo(i, y);
                }
                
                ctx.lineTo(organelle.size, -organelle.size / 2);
                ctx.closePath();
                ctx.fillStyle = organelle.color;
                ctx.fill();
                ctx.lineWidth = 1;
                ctx.strokeStyle = '#000';
                ctx.stroke();
                
                // Ribosomas animados
                for (let i = -organelle.size + 5; i <= organelle.size - 5; i += 8) {
                    const offset = Math.sin(time * 2 + i) * 2;
                    ctx.beginPath();
                    ctx.arc(i, -organelle.size / 2 + 3 + offset, 2, 0, Math.PI * 2);
                    ctx.fillStyle = '#2C3E50';
                    ctx.fill();
                }
                break;
                
            case 'lysosome':
                // Lisosoma con forma dinámica
                const lysosomeWave = Math.sin(time * 3) * 2;
                ctx.beginPath();
                ctx.arc(0, 0, organelle.size + lysosomeWave, 0, Math.PI * 2);
                ctx.fillStyle = organelle.color;
                ctx.fill();
                ctx.lineWidth = 1;
                ctx.strokeStyle = '#000';
                ctx.stroke();
                
                // Enzimas digestivas animadas
                for (let i = 0; i < 12; i++) {
                    const angle = (Math.PI * 2 * i / 12) + time * 2;
                    const distance = (Math.sin(time + i) * 0.2 + 0.8) * organelle.size * 0.7;
                    const x = Math.cos(angle) * distance;
                    const y = Math.sin(angle) * distance;
                    
                    ctx.beginPath();
                    ctx.arc(x, y, 1.5, 0, Math.PI * 2);
                    ctx.fillStyle = '#E74C3C';
                    ctx.fill();
                }
                break;
                
            case 'ribosome':
                // Ribosoma con subunidades dinámicas
                const ribosomeOffset = Math.sin(time * 3) * 1;
                ctx.beginPath();
                ctx.arc(-2 - ribosomeOffset, -2 - ribosomeOffset, organelle.size / 2, 0, Math.PI * 2);
                ctx.fillStyle = organelle.color;
                ctx.fill();
                
                ctx.beginPath();
                ctx.arc(2 + ribosomeOffset, 2 + ribosomeOffset, organelle.size / 1.5, 0, Math.PI * 2);
                ctx.fillStyle = organelle.color;
                ctx.fill();
                break;
                
            case 'vacuole':
                // Vacuola con forma dinámica
                const vacuoleWave = Math.sin(time * 2) * 3;
                ctx.beginPath();
                ctx.arc(0, 0, organelle.size + vacuoleWave, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(133, 193, 233, 0.7)';
                ctx.fill();
                ctx.lineWidth = 1;
                ctx.strokeStyle = '#000';
                ctx.stroke();
                
                // Contenido de la vacuola
                for (let i = 0; i < 15; i++) {
                    const angle = Math.random() * Math.PI * 2;
                    const distance = Math.random() * (organelle.size * 0.8);
                    const x = Math.cos(angle) * distance;
                    const y = Math.sin(angle) * distance;
                    const size = Math.random() * 3 + 1;
                    
                    ctx.beginPath();
                    ctx.arc(x, y, size, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(133, 193, 233, 0.9)';
                    ctx.fill();
                }
                break;
                
            case 'barr':
                // Cuerpo de Barr con estructura compacta
                ctx.beginPath();
                const barrWave = Math.sin(time * 2) * 2;
                ctx.arc(0, 0, organelle.size + barrWave, 0, Math.PI * 2);
                ctx.fillStyle = organelle.color;
                ctx.fill();
                
                // Patrón de cromatina condensada
                for (let i = 0; i < 6; i++) {
                    const angle = (Math.PI * 2 * i / 6) + time;
                    const x = Math.cos(angle) * (organelle.size * 0.6);
                    const y = Math.sin(angle) * (organelle.size * 0.6);
                    
                    ctx.beginPath();
                    ctx.arc(x, y, 2, 0, Math.PI * 2);
                    ctx.fillStyle = '#4A235A';
                    ctx.fill();
                }
                break;

            default:
                // Forma predeterminada para otros organelos
                ctx.beginPath();
                ctx.arc(0, 0, organelle.size, 0, Math.PI * 2);
                ctx.fillStyle = organelle.color;
                ctx.fill();
                ctx.lineWidth = 1;
                ctx.strokeStyle = '#000';
                ctx.stroke();
        }

        ctx.restore();
    }

    // Actualizar la información de la célula
    function updateCellInfo() {
        let infoHTML = '<h3>Componentes Celulares:</h3><ul>';
        
        if (organelles.length === 0) {
            infoHTML = '<p>Arrastra y suelta organelos desde el panel izquierdo para construir tu célula.</p>';
        } else {
            // Agrupar organelos por tipo y contar
            const organelleCounts = {};
            organelles.forEach(org => {
                const type = org.type;
                organelleCounts[type] = (organelleCounts[type] || 0) + 1;
            });
            
            // Crear lista de organelos
            Object.keys(organelleCounts).forEach(type => {
                const props = organelleProperties[type];
                infoHTML += `<li><strong>${props.name}</strong> (${organelleCounts[type]}): ${props.description}</li>`;
            });
            
            infoHTML += '</ul>';
            
            // Añadir información sobre el tipo de célula
            if (organelles.some(org => org.type === 'nucleus')) {
                if (organelles.some(org => org.type === 'chloroplast')) {
                    infoHTML += '<p><strong>Tipo de célula:</strong> Célula vegetal (eucariota)</p>';
                } else {
                    infoHTML += '<p><strong>Tipo de célula:</strong> Célula animal (eucariota)</p>';
                }
            } else {
                infoHTML += '<p><strong>Tipo de célula:</strong> Célula procariota</p>';
            }
        }
        
        cellInfo.innerHTML = infoHTML;
    }

    // Actualizar el visor de ADN
function updateDNAViewer() {
    if (organelles.length === 0) {
        dnaViewer.innerHTML = '<p>La secuencia de ADN se mostrará aquí cuando agregues organelos...</p>';
        return;
    }
    
    // Limpiar el visor de ADN
    dnaViewer.innerHTML = '';
    
    // Crear el contenedor para la visualización 3D del ADN
    const dnaContainer = document.createElement('div');
    dnaContainer.className = 'dna-helix-container';
    dnaViewer.appendChild(dnaContainer);
    
    // Combinar secuencias de ADN de todos los organelos
    let dnaSequence = '';
    organelles.forEach(org => {
        const props = organelleProperties[org.type];
        dnaSequence += props.dnaSequence;
    });
    
    // Limitar la longitud para evitar sobrecarga visual
    const maxLength = 30;
    if (dnaSequence.length > maxLength) {
        dnaSequence = dnaSequence.substring(0, maxLength);
    }
    
    // Crear la doble hélice de ADN
    createDNAHelix(dnaContainer, dnaSequence);
    
    // Añadir información sobre la secuencia
    const dnaInfo = document.createElement('div');
    dnaInfo.className = 'dna-info';
    dnaInfo.innerHTML = `<p>Longitud de la secuencia: ${dnaSequence.length} pares de bases</p>`;
    dnaViewer.appendChild(dnaInfo);
    
    // Añadir leyenda de colores
    const dnaLegend = document.createElement('div');
    dnaLegend.className = 'dna-legend';
    dnaLegend.innerHTML = `
        <div class="legend-item"><span style="color: #FF5733">A</span> - Adenina</div>
        <div class="legend-item"><span style="color: #33FF57">T</span> - Timina</div>
        <div class="legend-item"><span style="color: #3498DB">G</span> - Guanina</div>
        <div class="legend-item"><span style="color: #FFC300">C</span> - Citosina</div>
    `;
    dnaViewer.appendChild(dnaLegend);
}

// Crear la visualización de la doble hélice de ADN
function createDNAHelix(container, sequence) {
    // Estilos CSS para la animación
    const style = document.createElement('style');
    style.textContent = `
        .dna-helix-container {
            position: relative;
            height: 100px;
            overflow: hidden;
            display: flex;
            justify-content: center;
            perspective: 800px;
        }
        
        .dna-strand {
            position: absolute;
            height: 100%;
            width: 10px;
            background: rgba(255, 255, 255, 0.2);
            transform-style: preserve-3d;
            animation: rotateDNA 8s linear infinite;
        }
        
        .dna-strand.strand-1 {
            transform: translateZ(15px);
        }
        
        .dna-strand.strand-2 {
            transform: translateZ(-15px);
        }
        
        .dna-base {
            position: absolute;
            width: 20px;
            height: 8px;
            border-radius: 4px;
            left: -5px;
            transform-style: preserve-3d;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 10px;
            color: white;
            text-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
        }
        
        .dna-base-pair {
            position: absolute;
            width: 30px;
            height: 2px;
            background: rgba(255, 255, 255, 0.7);
            transform: translateX(-10px);
        }
        
        @keyframes rotateDNA {
            0% { transform: rotateY(0deg); }
            100% { transform: rotateY(360deg); }
        }
        
        .dna-legend {
            display: flex;
            justify-content: space-around;
            margin-top: 5px;
            font-size: 10px;
        }
        
        .legend-item {
            display: flex;
            align-items: center;
            margin: 0 5px;
        }
        
        .legend-item span {
            font-weight: bold;
            margin-right: 3px;
        }
        
        .dna-info {
            text-align: center;
            font-size: 10px;
            margin-top: 5px;
        }
    `;
    document.head.appendChild(style);
    
    // Crear las dos hebras de ADN
    const strand1 = document.createElement('div');
    strand1.className = 'dna-strand strand-1';
    container.appendChild(strand1);
    
    const strand2 = document.createElement('div');
    strand2.className = 'dna-strand strand-2';
    container.appendChild(strand2);
    
    // Definir los colores y pares complementarios
    const baseColors = {
        'A': '#FF5733', // Adenina
        'T': '#33FF57', // Timina
        'G': '#3498DB', // Guanina
        'C': '#FFC300'  // Citosina
    };
    
    const complementaryBase = {
        'A': 'T',
        'T': 'A',
        'G': 'C',
        'C': 'G'
    };
    
    // Crear las bases y los enlaces
    for (let i = 0; i < sequence.length; i++) {
        const base1 = sequence[i];
        const base2 = complementaryBase[base1];
        
        // Posición vertical
        const yPos = 10 + (i * 15);
        
        // Base en la primera hebra
        const baseElement1 = document.createElement('div');
        baseElement1.className = 'dna-base';
        baseElement1.style.backgroundColor = baseColors[base1];
        baseElement1.style.top = `${yPos}px`;
        baseElement1.textContent = base1;
        strand1.appendChild(baseElement1);
        
        // Base en la segunda hebra
        const baseElement2 = document.createElement('div');
        baseElement2.className = 'dna-base';
        baseElement2.style.backgroundColor = baseColors[base2];
        baseElement2.style.top = `${yPos}px`;
        baseElement2.textContent = base2;
        strand2.appendChild(baseElement2);
        
        // Enlace entre las bases
        const basePair = document.createElement('div');
        basePair.className = 'dna-base-pair';
        basePair.style.top = `${yPos + 4}px`;
        container.appendChild(basePair);
    }
    
    // Ajustar la altura del contenedor según el número de bases
    container.style.height = `${sequence.length * 15 + 20}px`;
}

    // Actualizar estadísticas de la célula
    function updateCellStats() {
        // Calcular eficiencia energética
        let energyValue = 0;
        const hasMitochondria = organelles.some(org => org.type === 'mitochondria');
        const hasChloroplast = organelles.some(org => org.type === 'chloroplast');
        
        if (hasMitochondria) energyValue += 40;
        if (hasChloroplast) energyValue += 40;
        if (organelles.some(org => org.type === 'nucleus')) energyValue += 20;
        
        energyEfficiency.textContent = `${energyValue}%`;
        
        // Calcular salud celular
        let healthValue = 100;
        if (!organelles.some(org => org.type === 'nucleus')) healthValue -= 30;
        if (!hasMitochondria) healthValue -= 20;
        if (currentEnvironment !== 'normal') healthValue -= 10;
        
        cellHealth.textContent = `${healthValue}%`;
        
        // Calcular adaptabilidad
        let adaptValue = 'Baja';
        const organelleTypes = new Set(organelles.map(org => org.type));
        
        if (organelleTypes.size >= 6) {
            adaptValue = 'Alta';
        } else if (organelleTypes.size >= 3) {
            adaptValue = 'Media';
        }
        
        adaptability.textContent = adaptValue;
    }

    // Iniciar simulación
    function startSimulation() {
        if (isSimulationRunning) return;
        
        isSimulationRunning = true;
        animateCell();
        showMessage('Simulación iniciada', 'info');
    }

    // Pausar simulación
    function pauseSimulation() {
        isSimulationRunning = false;
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
        showMessage('Simulación pausada', 'info');
    }

    // Reiniciar célula
    function resetCell() {
        pauseSimulation();
        organelles = [];
        drawCell();
        updateCellInfo();
        updateDNAViewer();
        updateCellStats();
        showMessage('Célula reiniciada', 'info');
    }

    // Animar la célula
    function animateCell() {
        if (!isSimulationRunning) return;

        // Animación del citoplasma
        const time = Date.now() * 0.001;
        const citoplasmWave = Math.sin(time) * 2;
        
        // Actualizar posición y rotación de organelos
        organelles.forEach(organelle => {
            // Movimiento browniano
            organelle.x += organelle.velocity.x;
            organelle.y += organelle.velocity.y;
            
            // Mantener dentro de la célula
            const centerX = cellCanvas.width / 2;
            const centerY = cellCanvas.height / 2;
            const radius = Math.min(centerX, centerY) * 0.75;
            const dx = organelle.x - centerX;
            const dy = organelle.y - centerY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance > radius) {
                const angle = Math.atan2(dy, dx);
                organelle.x = centerX + Math.cos(angle) * radius;
                organelle.y = centerY + Math.sin(angle) * radius;
                organelle.velocity.x *= -0.8;
                organelle.velocity.y *= -0.8;
            }
            
            // Rotación suave
            organelle.rotation += 0.01;
            
            // Añadir aleatoriedad al movimiento
            if (Math.random() < 0.05) {
                organelle.velocity.x += (Math.random() - 0.5) * 0.2;
                organelle.velocity.y += (Math.random() - 0.5) * 0.2;
            }
            
            // Limitar velocidad
            const maxSpeed = 0.5;
            const speed = Math.sqrt(organelle.velocity.x * organelle.velocity.x + 
                                  organelle.velocity.y * organelle.velocity.y);
            if (speed > maxSpeed) {
                organelle.velocity.x = (organelle.velocity.x / speed) * maxSpeed;
                organelle.velocity.y = (organelle.velocity.y / speed) * maxSpeed;
            }
        });
        
        // Redibujar célula
        drawCell();
        
        // Limpiar canvas y redibujar
        drawCell();
        
        // Actualizar posición y rotación de organelos
        const centerX = cellCanvas.width / 2;
        const centerY = cellCanvas.height / 2;
        const cellRadius = Math.min(centerX, centerY) * 0.85;
        
        organelles.forEach(organelle => {
            // Mover organelos
            organelle.x += organelle.velocity.x;
            organelle.y += organelle.velocity.y;
            
            // Rotar organelos
            organelle.rotation += 0.01;
            
            // Mantener organelos dentro de la célula
            const distanceFromCenter = Math.sqrt(Math.pow(organelle.x - centerX, 2) + Math.pow(organelle.y - centerY, 2));
            if (distanceFromCenter + organelle.size > cellRadius) {
                // Calcular vector desde el centro hacia el organelo
                const dx = organelle.x - centerX;
                const dy = organelle.y - centerY;
                const angle = Math.atan2(dy, dx);
                
                // Colocar el organelo dentro de la célula
                const newDistance = cellRadius - organelle.size;
                organelle.x = centerX + Math.cos(angle) * newDistance;
                organelle.y = centerY + Math.sin(angle) * newDistance;
                
                // Invertir velocidad (rebote)
                organelle.velocity.x *= -0.8;
                organelle.velocity.y *= -0.8;
            }
            
            // Aplicar efectos del entorno
            applyEnvironmentEffects(organelle);
        });
        
        // Continuar animación
        animationFrameId = requestAnimationFrame(animateCell);
    }

    // Aplicar efectos del entorno a los organelos
    function applyEnvironmentEffects(organelle) {
        switch(currentEnvironment) {
            case 'acidic':
                // En entorno ácido, los organelos se mueven más rápido
                organelle.velocity.x *= 1.001;
                organelle.velocity.y *= 1.001;
                break;
                
            case 'basic':
                // En entorno básico, los organelos se mueven más lento
                organelle.velocity.x *= 0.999;
                organelle.velocity.y *= 0.999;
                break;
                
            case 'hypotonic':
                // En entorno hipotónico, la célula se expande
                organelle.size *= 1.0001;
                break;
                
            case 'hypertonic':
                // En entorno hipertónico, la célula se contrae
                if (organelle.size > 5) {
                    organelle.size *= 0.9999;
                }
                break;
        }
        
        // Limitar velocidad máxima
        const maxSpeed = 1;
        const speed = Math.sqrt(organelle.velocity.x * organelle.velocity.x + organelle.velocity.y * organelle.velocity.y);
        if (speed > maxSpeed) {
            organelle.velocity.x = (organelle.velocity.x / speed) * maxSpeed;
            organelle.velocity.y = (organelle.velocity.y / speed) * maxSpeed;
        }
    }

    // Mostrar mensajes
    function showMessage(text, type = 'info') {
        const messageContainer = document.createElement('div');
        messageContainer.className = `message ${type}`;
        messageContainer.textContent = text;
        
        document.body.appendChild(messageContainer);
        
        // Animar entrada
        setTimeout(() => {
            messageContainer.classList.add('show');
        }, 10);
        
        // Eliminar después de 3 segundos
        setTimeout(() => {
            messageContainer.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(messageContainer);
            }, 300);
        }, 3000);
    }

    // Cambiar entorno
    environmentSelect.addEventListener('change', function() {
        currentEnvironment = this.value;
        drawCell();
        updateCellStats();
        showMessage(`Entorno cambiado a: ${this.options[this.selectedIndex].text}`, 'info');
    });

    // Eventos de botones
    startSimulationBtn.addEventListener('click', startSimulation);
    pauseSimulationBtn.addEventListener('click', pauseSimulation);
    resetCellBtn.addEventListener('click', resetCell);

    // Ajustar tamaño del canvas cuando cambia el tamaño de la ventana
    window.addEventListener('resize', function() {
        setupCanvas();
        drawCell();
    });

    // Inicializar
    setupCanvas();
    initDragAndDrop();
    updateCellInfo();
    updateDNAViewer();
    updateCellStats();
});