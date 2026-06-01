// popup.js - Gaming Wallpaper Logic

const wallpapers = [
    { id: 1, title: 'Cyberpunk Skyline', category: 'Cyberpunk', src: 'images/wallpapers/cyberpunk.png', resolution: '3840x2160' },
    { id: 2, title: 'Neon Esports Arena', category: 'Esports', src: 'images/wallpapers/esports.png', resolution: '3840x2160' },
    { id: 3, title: 'Minimalist Circuit', category: 'Minimal', src: 'images/wallpapers/minimal_green.png', resolution: '3840x2160' }
];

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    renderWallpapers(wallpapers);
    setupEventListeners();
}

function renderWallpapers(data) {
    const grid = document.getElementById('wallpaper-grid');
    grid.innerHTML = '';

    if (data.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No gaming wallpapers found in this orbit.</div>';
        return;
    }

    data.forEach(wp => {
        const card = document.createElement('div');
        card.className = 'wallpaper-card animate-in';
        card.innerHTML = `
            <img src="${wp.src}" alt="${wp.title}" loading="lazy">
            <div class="card-info">
                <h4>${wp.title}</h4>
                <p>${wp.category} • ${wp.resolution}</p>
            </div>
        `;
        card.addEventListener('click', () => openPreview(wp));
        grid.appendChild(card);
    });
}

function setupEventListeners() {
    // Search functionality
    document.getElementById('wallpaper-search').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = wallpapers.filter(wp =>
            wp.title.toLowerCase().includes(query) ||
            wp.category.toLowerCase().includes(query)
        );
        renderWallpapers(filtered);
    });

    // Category filters
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            const cat = chip.innerText;
            const filtered = cat === 'All' ? wallpapers : wallpapers.filter(wp => wp.category === cat);
            renderWallpapers(filtered);
            document.getElementById('current-category').innerText = cat + ' Wallpapers';
        });
    });

    // Modal Close
    document.querySelector('.close-modal').addEventListener('click', () => {
        document.getElementById('wallpaper-modal').style.display = 'none';
    });
}

function openPreview(wp) {
    const modal = document.getElementById('wallpaper-modal');
    document.getElementById('modal-img').src = wp.src;
    document.getElementById('modal-title').innerText = wp.title;
    document.getElementById('modal-category').innerText = wp.category;
    document.getElementById('modal-resolution').innerText = wp.resolution;

    modal.style.display = 'block';

    // Set Background Action
    document.getElementById('set-bg-btn').onclick = () => {
        chrome.storage.local.set({ activeWallpaper: wp.src }, () => {
            alert('New Tab background updated to ' + wp.title);
        });
    };

    // Download Action
    document.getElementById('download-btn').onclick = () => {
        chrome.downloads.download({
            url: wp.src,
            filename: `gaming-wallpaper-${wp.id}.png`,
            saveAs: true
        });
    };

    // Favorite Action
    document.getElementById('fav-btn').onclick = () => {
        chrome.storage.local.get(['favorites'], (result) => {
            let favs = result.favorites || [];
            if (!favs.some(f => f.id === wp.id)) {
                favs.push(wp);
                chrome.storage.local.set({ favorites: favs }, () => {
                    alert('Added to Favorites!');
                });
            } else {
                alert('Already in Favorites!');
            }
        });
    };
}
