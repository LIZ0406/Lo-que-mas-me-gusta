// Array para almacenar los elementos de la galería
let galleryItems = [];
let currentIndex = 0;

// Función para cargar los archivos dinámicamente
document.addEventListener('DOMContentLoaded', async () => {
    await loadGalleryItems();
    setupModal();
});

// Cargar imágenes y videos de la carpeta img
async function loadGalleryItems() {
    const gallery = document.getElementById('gallery');
    
    // Lista de archivos (se cargarán desde la carpeta img)
    const files = [
        // Videos
        { name: 'bella.mp4', type: 'video', folder: 'img' },
        { name: 'hatsApp Video 2026-04-04 at 9.54.50 PM.mp4', type: 'video', folder: 'img' },
        { name: 'her.mp4', type: 'video', folder: 'img' },
        { name: 'hermosa.mp4', type: 'video', folder: 'img' },
        { name: 'mia.mp4', type: 'video', folder: 'img' },
        { name: 'mo.mp4', type: 'video', folder: 'img' },
        { name: 'para.mp4', type: 'video', folder: 'img' },
        { name: 'pre.mp4', type: 'video', folder: 'img' },
        { name: 'sa.mp4', type: 'video', folder: 'img' },
        { name: 'siem.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04  PM.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 10.01.48 PM.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 10.01.49 PM.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 10.02.59 P.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 10.02.59 PM.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 10.03.01 P.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 10.03.02 PM.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 10.03.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 9.53.55 PM.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 9.53.59 PM.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 9.54.47 PM.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 9.54.48 PM.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 9.54.49 PM.mp4', type: 'video', folder: 'img' },
        { name: 'WhatsApp Video 2026-04-04 at 9.PM.mp4', type: 'video', folder: 'img' },
        
        // Imágenes
        { name: 'WhatsApp Image 2026-04-04 at 9.33.41 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.34.07 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.34.29 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.26 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.27 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.28 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.29 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.29 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.32 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.32 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.33 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.33 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.34 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.35 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.35 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.36 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.36 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.38 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.40 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.40 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.47 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.47 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.55 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.55 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.56 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.56 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.57 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.57 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.58 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.58 PM (2).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.58 PM (3).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.58 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.59 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.40.59 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.41.00 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.41.00 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.41.01 PM (1).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.41.01 PM (2).jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.41.01 PM.jpeg', type: 'image', folder: 'img' },
        { name: 'WhatsApp Image 2026-04-04 at 9.41.02 PM.jpeg', type: 'image', folder: 'img' },
    ];

    galleryItems = files;

    // Crear elementos de galería
    files.forEach((file, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.style.animationDelay = `${index * 0.05}s`;

        if (file.type === 'image') {
            item.innerHTML = `
                <img src="img/${file.name}" alt="Imagen ${index + 1}" loading="lazy">
                <div class="overlay"></div>
            `;
        } else {
            item.innerHTML = `
                <video>
                    <source src="img/${file.name}" type="video/mp4">
                </video>
                <div class="overlay">
                    <div class="play-icon">▶</div>
                </div>
                <div class="video-badge">VIDEO</div>
            `;
        }

        item.addEventListener('click', () => openModal(index));
        gallery.appendChild(item);
    });

    console.log(`Galería cargada: ${files.length} elementos`);
}

// Modal Functions
function setupModal() {
    const modal = document.getElementById('modal');
    const modalOverlay = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('closeModal');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    closeBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    prevBtn.addEventListener('click', showPrevious);
    nextBtn.addEventListener('click', showNext);

    // Navegación con teclado
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'ArrowLeft') showPrevious();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'Escape') closeModal();
    });
}

function openModal(index) {
    currentIndex = index;
    const modal = document.getElementById('modal');
    const modalOverlay = document.getElementById('modalOverlay');

    modal.classList.add('active');
    modalOverlay.classList.add('active');

    displayMediaInModal();
}

function closeModal() {
    const modal = document.getElementById('modal');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalVideo = document.getElementById('modalVideo');

    modal.classList.remove('active');
    modalOverlay.classList.remove('active');

    // Pausar video si está reproduciéndose
    if (modalVideo.style.display === 'block') {
        modalVideo.pause();
    }
}

function displayMediaInModal() {
    const file = galleryItems[currentIndex];
    const modalImage = document.getElementById('modalImage');
    const modalVideo = document.getElementById('modalVideo');
    const modalVideoSource = document.getElementById('modalVideoSource');

    if (file.type === 'image') {
        modalImage.src = `img/${file.name}`;
        modalImage.style.display = 'block';
        modalVideo.style.display = 'none';
    } else {
        modalVideoSource.src = `img/${file.name}`;
        modalVideo.load();
        modalVideo.style.display = 'block';
        modalImage.style.display = 'none';
        modalVideo.play();
    }
}

function showNext() {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    displayMediaInModal();
}

function showPrevious() {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    displayMediaInModal();
}
