// Album page functionality

// Helper function to escape HTML and prevent XSS
function escapeHtml(unsafe) {
    if (!unsafe) return '';
    return unsafe
        .toString()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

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
        
        // Add new photo with unique ID
        const newPhoto = {
            id: Date.now() + Math.random(), // Prevent ID collisions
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
        
        // Create image element
        const img = document.createElement('img');
        img.src = escapeHtml(photo.url);
        img.alt = escapeHtml(photo.title);
        img.onerror = function() { this.src = 'https://via.placeholder.com/300x200?text=Imagem+não+encontrada'; };
        
        // Create photo info div
        const photoInfo = document.createElement('div');
        photoInfo.className = 'photo-info';
        
        // Create title
        const h3 = document.createElement('h3');
        h3.textContent = photo.title;
        photoInfo.appendChild(h3);
        
        // Add description if exists
        if (photo.description) {
            const p = document.createElement('p');
            p.textContent = photo.description;
            photoInfo.appendChild(p);
        }
        
        // Add author info
        const authorP = document.createElement('p');
        authorP.className = 'photo-author';
        authorP.textContent = `Por ${photo.author} em ${photo.date}`;
        photoInfo.appendChild(authorP);
        
        // Add delete button if user is the author
        if (canDelete) {
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn btn-delete';
            deleteBtn.textContent = 'Excluir';
            deleteBtn.addEventListener('click', () => deletePhoto(photo.id));
            photoInfo.appendChild(deleteBtn);
        }
        
        card.appendChild(img);
        card.appendChild(photoInfo);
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
