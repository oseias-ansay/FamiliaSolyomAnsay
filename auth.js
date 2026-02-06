// Authentication functions for login and registration

// Simple hash function for password (using Web Crypto API would be better for production)
async function hashPassword(password) {
    // For demo purposes, use a simple hash. In production, use bcrypt or similar
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

// Initialize users storage if not exists
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));
}

// Handle registration form
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async function(e) {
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
        
        // Hash the password before storing
        const hashedPassword = await hashPassword(password);
        
        // Add new user
        users.push({
            name: name,
            email: email,
            password: hashedPassword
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
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        const errorDiv = document.getElementById('loginError');
        errorDiv.textContent = '';
        
        // Get users from storage
        const users = JSON.parse(localStorage.getItem('users'));
        
        // Hash the entered password
        const hashedPassword = await hashPassword(password);
        
        // Find user with matching credentials
        const user = users.find(u => u.email === email && u.password === hashedPassword);
        
        if (user) {
            // Store current user session (without password)
            localStorage.setItem('currentUser', JSON.stringify({
                name: user.name,
                email: user.email
            }));
            
            // Redirect to album page
            window.location.href = 'album.html';
        } else {
            errorDiv.textContent = 'Email ou senha incorretos!';
        }
    });
}
