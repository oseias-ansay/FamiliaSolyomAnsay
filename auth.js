// Authentication functions for login and registration

// Initialize users storage if not exists
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));
}

// Handle registration form
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        
        const errorDiv = document.getElementById('registerError');
        const successDiv = document.getElementById('registerSuccess');
        
        // Clear previous messages
        errorDiv.textContent = '';
        successDiv.textContent = '';
        
        // Validate passwords match
        if (password !== confirmPassword) {
            errorDiv.textContent = 'As senhas não coincidem!';
            return;
        }
        
        // Get existing users
        const users = JSON.parse(localStorage.getItem('users'));
        
        // Check if email already exists
        if (users.some(user => user.email === email)) {
            errorDiv.textContent = 'Este email já está cadastrado!';
            return;
        }
        
        // Add new user
        users.push({
            name: name,
            email: email,
            password: password // In a real app, this should be hashed!
        });
        
        localStorage.setItem('users', JSON.stringify(users));
        
        // Show success message
        successDiv.textContent = 'Cadastro realizado com sucesso! Redirecionando...';
        
        // Redirect to login after 2 seconds
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    });
}

// Handle login form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        const errorDiv = document.getElementById('loginError');
        errorDiv.textContent = '';
        
        // Get users from storage
        const users = JSON.parse(localStorage.getItem('users'));
        
        // Find user with matching credentials
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Store current user session
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // Redirect to album page
            window.location.href = 'album.html';
        } else {
            errorDiv.textContent = 'Email ou senha incorretos!';
        }
    });
}
