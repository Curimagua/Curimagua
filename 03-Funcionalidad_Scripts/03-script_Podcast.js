// Variables globales para el control del audio
let currentAudio = null;
let isPlaying = false;

// Audio file mapping
const audioMapping = {
    'Actividad física en adolescentes': './Elementos_Audio/Podcast Gian Antonelli 5B.mp3',
    'El VPH, una pandemia silenciosa': './Elementos_Audio/Podcast Marcel lara 5B.mp3',
    'Explora y expresa tu creatividad': './Elementos_Audio/Podcast Victoria Florian. 5Amp3.mp3',
    'El Tenis como Herramienta para el Desarrollo de Valores': './Elementos_Audio/Podcast Daniel Blanco 5A.mp3',
    'Historia y evolución del Jazz': './Elementos_Audio/Podcast Elizabeth García 5A.mp3',
    'Calma en la tormenta': './Elementos_Audio/Podcast Valentina Coronel 5B.mp3',
    'Mente y Cuerpo en equilibrio: El ejercicio y la buena alimentación': './Elementos_Audio/Podcast Jhannymar Yanez 5B.mp3',
    'Boxeo: Disciplina, Defensa y Desahogo': './Elementos_Audio/Podcast Manuela Sulbaran 5A.mp3',
    'Conservación Animal': './Elementos_Audio/Podcast Gabriel Hernandez 5B.mp3',
};

function handleAudioPlayback(title, button) {
    const audioFile = audioMapping[title];
    if (!audioFile) return;

    if (!currentAudio || currentAudio.src !== new Audio(audioFile).src) {
        if (currentAudio) {
            currentAudio.pause();
            document.querySelectorAll('.cta-button').forEach(btn => {
                btn.textContent = 'Escuchar Ahora';
            });
        }
        currentAudio = new Audio(audioFile);
        currentAudio.onended = () => {
            isPlaying = false;
            button.textContent = 'Escuchar Ahora';
        };
        isPlaying = false;
    }
  
    if (isPlaying) {
        currentAudio.pause();
        isPlaying = false;
        button.textContent = 'Escuchar Ahora';
    } else {
        currentAudio.play();
        isPlaying = true;
        button.textContent = 'Pausar';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    
    // Add audio functionality to CTA buttons
    document.querySelectorAll('.article-card').forEach(article => {
        const title = article.querySelector('h4').textContent;
        const button = article.querySelector('.cta-button');
        
        if (button && audioMapping[title]) {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                handleAudioPlayback(title, button);
            });
        }
    });
});