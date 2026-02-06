// Album page functionality

// Check if user is logged in
function checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'index.html';
        return null;
    }
    return JSON.parse(currentUser);
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Initialize photos storage
if (!localStorage.getItem('photos')) {
    localStorage.setItem('photos', JSON.stringify([]));
}

// Load current user info
const currentUser = checkAuth();
if (currentUser) {
    document.getElementById('userName').textContent = `Olá, ${currentUser.name}!`;
}

// Handle photo upload form
const uploadForm = document.getElementById('uploadForm');
if (uploadForm) {
    uploadForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('photoTitle').value;
        const description = document.getElementById('photoDescription').value;
        const url = document.getElementById('photoUrl').value;
        
        // Get existing photos
        const photos = JSON.parse(localStorage.getItem('photos'));
        
        // Add new photo
        const newPhoto = {
            id: Date.now(),
            title: title,
            description: description,
            url: url,
            author: currentUser.name,
            authorEmail: currentUser.email,
            date: new Date().toLocaleDateString('pt-BR')
        };
        
        photos.push(newPhoto);
        localStorage.setItem('photos', JSON.stringify(photos));
        
        // Clear form
        uploadForm.reset();
        
        // Reload gallery
        displayPhotos();
    });
}

// Display photos in gallery
function displayPhotos() {
    const gallery = document.getElementById('photoGallery');
    const photos = JSON.parse(localStorage.getItem('photos'));
    
    if (photos.length === 0) {
        gallery.innerHTML = '<div class="empty-gallery">Nenhuma foto no álbum ainda. Adicione a primeira foto da família!</div>';
        return;
    }
    
    // Sort by date (newest first)
    photos.sort((a, b) => b.id - a.id);
    
    gallery.innerHTML = '';
    
    photos.forEach(photo => {
        const card = document.createElement('div');
        card.className = 'photo-card';
        
        const canDelete = currentUser && currentUser.email === photo.authorEmail;
        
        card.innerHTML = `
            <img src="${photo.url}" alt="${photo.title}" onerror="this.src='https://via.placeholder.com/300x200?text=Imagem+não+encontrada'">
            <div class="photo-info">
                <h3>${photo.title}</h3>
                ${photo.description ? `<p>${photo.description}</p>` : ''}
                <p class="photo-author">Por ${photo.author} em ${photo.date}</p>
                ${canDelete ? `<button class="btn btn-delete" onclick="deletePhoto(${photo.id})">Excluir</button>` : ''}
            </div>
        `;
        
        gallery.appendChild(card);
    });
}

// Delete photo function
function deletePhoto(photoId) {
    if (confirm('Tem certeza que deseja excluir esta foto?')) {
        let photos = JSON.parse(localStorage.getItem('photos'));
        photos = photos.filter(photo => photo.id !== photoId);
        localStorage.setItem('photos', JSON.stringify(photos));
        displayPhotos();
    }
}

// Load photos on page load
if (currentUser) {
    displayPhotos();
}
