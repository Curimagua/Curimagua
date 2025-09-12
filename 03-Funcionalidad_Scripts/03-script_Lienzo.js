document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('drawingCanvas');
    const ctx = canvas.getContext('2d');
    const colorPicker = document.getElementById('colorPicker');
    const brushSize = document.getElementById('brushSize');
    const pencilTool = document.getElementById('pencilTool');
    const brushTool = document.getElementById('brushTool');
    const eraserTool = document.getElementById('eraserTool');
    const clearCanvas = document.getElementById('clearCanvas');
    const sprayTool = document.getElementById('sprayTool');
    const dottedTool = document.getElementById('dottedTool');
    const wavyTool = document.getElementById('wavyTool');
    const dashedTool = document.getElementById('dashedTool');
    const downloadCanvas = document.getElementById('downloadCanvas');
    const paintingName = document.getElementById('paintingName');
    const artistName = document.getElementById('artistName');

    // Estado del dibujo
    let isDrawing = false;
    let currentTool = 'pencil';
    let lastX = 0;
    let lastY = 0;
    let angle = 0;
    let sprayInterval;
    const SPRAY_DENSITY = 50;

    // Configurar canvas
    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        // Establecer fondo blanco
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Inicializar canvas
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Configurar herramienta actual
    function setTool(tool) {
        if (currentTool === 'spray') {
            clearInterval(sprayInterval);
        }
        currentTool = tool;
        [pencilTool, brushTool, eraserTool, sprayTool, dottedTool, wavyTool, dashedTool].forEach(btn => btn.classList.remove('active'));
        document.getElementById(`${tool}Tool`).classList.add('active');
    }

    // Eventos de dibujo
    function startDrawing(e) {
        isDrawing = true;
        [lastX, lastY] = [e.offsetX, e.offsetY];
        if (currentTool === 'spray') {
            sprayInterval = setInterval(() => drawSpray(e.offsetX, e.offsetY), 50);
        }
    }

    function draw(e) {
        if (!isDrawing) return;

        const currentX = e.offsetX;
        const currentY = e.offsetY;

        switch (currentTool) {
            case 'pencil':
                drawLine(currentX, currentY);
                break;
            case 'brush':
                drawBrush(currentX, currentY);
                break;
            case 'eraser':
                erase(currentX, currentY);
                break;
            case 'spray':
                drawSpray(currentX, currentY);
                break;
            case 'dotted':
                drawDotted(currentX, currentY);
                break;
            case 'wavy':
                drawWavy(currentX, currentY);
                break;
            case 'dashed':
                drawDashed(currentX, currentY);
                break;
        }

        [lastX, lastY] = [currentX, currentY];
    }

    function drawLine(x, y) {
        ctx.beginPath();
        ctx.globalCompositeOperation = 'source-over';
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.lineWidth = brushSize.value;
        ctx.strokeStyle = colorPicker.value;
        ctx.lineCap = 'round';
        ctx.stroke();
    }

    function drawBrush(x, y) {
        ctx.beginPath();
        ctx.globalCompositeOperation = 'source-over';
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.lineWidth = brushSize.value * 2;
        ctx.strokeStyle = colorPicker.value;
        ctx.lineCap = 'round';
        ctx.stroke();
    }

    function erase(x, y) {
        ctx.beginPath();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.lineWidth = brushSize.value * 2;
        ctx.strokeStyle = '#ffffff';
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.globalCompositeOperation = 'source-over';
    }

    function drawSpray(x, y) {
        const radius = brushSize.value;
        for (let i = 0; i < SPRAY_DENSITY; i++) {
            const offsetX = radius * Math.random() * 2 - radius;
            const offsetY = radius * Math.random() * 2 - radius;
            if (offsetX * offsetX + offsetY * offsetY <= radius * radius) {
                ctx.beginPath();
                ctx.fillStyle = colorPicker.value;
                ctx.arc(x + offsetX, y + offsetY, 0.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function drawDotted(x, y) {
        const spacing = brushSize.value * 2;
        const dx = x - lastX;
        const dy = y - lastY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const dots = Math.floor(distance / spacing);
        
        for (let i = 0; i <= dots; i++) {
            const t = dots === 0 ? 0 : i / dots;
            const dotX = lastX + dx * t;
            const dotY = lastY + dy * t;
            
            ctx.beginPath();
            ctx.arc(dotX, dotY, brushSize.value / 2, 0, Math.PI * 2);
            ctx.fillStyle = colorPicker.value;
            ctx.fill();
        }
    }

    function drawWavy(x, y) {
        const amplitude = brushSize.value;
        const frequency = 0.1;
        const dx = x - lastX;
        const dy = y - lastY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const steps = Math.floor(distance);
        
        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const px = lastX + dx * t;
            const py = lastY + dy * t;
            const offset = Math.sin(angle + t * Math.PI * 2 * frequency) * amplitude;
            
            const perpX = -dy / distance;
            const perpY = dx / distance;
            
            ctx.lineTo(px + perpX * offset, py + perpY * offset);
        }
        
        ctx.strokeStyle = colorPicker.value;
        ctx.lineWidth = brushSize.value / 2;
        ctx.stroke();
        angle += 0.2;
    }

    function drawDashed(x, y) {
        const dashLength = brushSize.value * 3;
        const dx = x - lastX;
        const dy = y - lastY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const dashes = Math.floor(distance / dashLength);
        
        ctx.beginPath();
        ctx.setLineDash([dashLength / 2]);
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.strokeStyle = colorPicker.value;
        ctx.lineWidth = brushSize.value;
        ctx.stroke();
        ctx.setLineDash([]);
    }

    function stopDrawing() {
        isDrawing = false;
        if (currentTool === 'spray') {
            clearInterval(sprayInterval);
        }
    }

    function cleanup() {
        if (currentTool === 'spray') {
            clearInterval(sprayInterval);
        }
        canvas.removeEventListener('mousedown', startDrawing);
        canvas.removeEventListener('mousemove', draw);
        canvas.removeEventListener('mouseup', stopDrawing);
        canvas.removeEventListener('mouseout', stopDrawing);
        window.removeEventListener('resize', resizeCanvas);
    }

    // Event Listeners
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);

    pencilTool.addEventListener('click', () => setTool('pencil'));
    brushTool.addEventListener('click', () => setTool('brush'));
    eraserTool.addEventListener('click', () => setTool('eraser'));
    sprayTool.addEventListener('click', () => setTool('spray'));
    dottedTool.addEventListener('click', () => setTool('dotted'));
    wavyTool.addEventListener('click', () => setTool('wavy'));
    dashedTool.addEventListener('click', () => setTool('dashed'));

    clearCanvas.addEventListener('click', () => {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    });

    downloadCanvas.addEventListener('click', () => {
        // Crear un canvas temporal para la descarga
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = canvas.width;
        tempCanvas.height = canvas.height;
        const tempCtx = tempCanvas.getContext('2d');

        // Establecer fondo blanco en el canvas temporal
        tempCtx.fillStyle = '#ffffff';
        tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

        // Copiar el contenido del canvas original
        tempCtx.drawImage(canvas, 0, 0);

        // Añadir el nombre de la pintura y el artista
        const title = paintingName.value.trim() || 'Sin título';
        const artist = artistName.value.trim() || 'Anónimo';
        
        tempCtx.font = '16px Arial';
        tempCtx.fillStyle = '#000000';
        tempCtx.fillText(`${title} - ${artist}`, 10, tempCanvas.height - 10);

        // Convertir el canvas temporal a una imagen JPG
        const dataURL = tempCanvas.toDataURL('image/jpeg', 0.8);
        
        // Crear un enlace temporal para la descarga
        const link = document.createElement('a');
        link.download = `${title} por ${artist}.jpg`.replace(/[\/:*?"<>|]/g, '_');
        link.href = dataURL;
        
        // Simular clic en el enlace para iniciar la descarga
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    // Cleanup on page unload
    window.addEventListener('unload', cleanup);
}); // Close DOMContentLoaded event listener
