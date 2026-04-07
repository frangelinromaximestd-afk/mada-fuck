// Simple authentication and product management for Mada-Fuck
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('login-section')) {
        // Host page logic
        initHostPage();
    } else if (document.querySelector('.content2')) {
        // Index page logic
        loadProducts();
    }
});

function initHostPage() {
    const loginSection = document.getElementById('login-section');
    const publishSection = document.getElementById('publish-section');
    const publishForm = document.getElementById('publish-form');
    const loginForm = document.getElementById('login-form');

    // Check if already logged in
    if (localStorage.getItem('loggedIn') === 'true') {
        showPublishForm();
    }

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;

        // Simple hardcoded credentials
        if (username === 'vendeur' && phone === '261123456789' && password === 'pass123') {
            localStorage.setItem('loggedIn', 'true');
            showPublishForm();
        } else {
            alert('Identifiants incorrects. Essayez : vendeur, 261123456789, pass123');
        }
    });

    publishForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const sellerName = document.getElementById('seller-name').value;
        const location = document.getElementById('location').value;
        const description = document.getElementById('product-description').value;
        const whatsapp = document.getElementById('whatsapp').value;
        const imageFile = document.getElementById('product-image').files[0];

        if (imageFile) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const imageDataUrl = event.target.result;
                const product = {
                    sellerName,
                    location,
                    description,
                    whatsapp,
                    imageDataUrl,
                    timestamp: new Date().toLocaleString()
                };
                saveProduct(product);
                alert('Produit publié avec succès !');
                publishForm.reset();
            };
            reader.readAsDataURL(imageFile);
        } else {
            alert('Veuillez sélectionner une image.');
        }
    });

    function showPublishForm() {
        loginSection.style.display = 'none';
        publishSection.style.display = 'block';
        publishForm.style.display = 'block';
    }
}

function saveProduct(product) {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    products.push(product);
    localStorage.setItem('products', JSON.stringify(products));
}

function loadProducts() {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const content2 = document.querySelector('.content2');

    if (products.length === 0) {
        // If no products, show the static ones or a message
        return;
    }

    // Clear existing static content and add dynamic
    const existingPosts = content2.querySelectorAll('.product-post');
    existingPosts.forEach(post => post.remove());

    products.forEach(product => {
        const postDiv = document.createElement('div');
        postDiv.className = 'product-post';
        postDiv.innerHTML = `
            <div class="post-header">
                <img src="https://via.placeholder.com/40" alt="Vendeur" class="profile-pic">
                <div>
                    <strong>${product.sellerName}</strong> - ${product.location}
                    <br><small>${product.timestamp}</small>
                </div>
            </div>
            <div class="post-content">
                <p>${product.description}</p>
                <img src="${product.imageDataUrl}" alt="Produit" class="product-image">
            </div>
            <div class="post-actions">
                <a href="https://wa.me/${product.whatsapp}" target="_blank" class="whatsapp-link">Contacter via WhatsApp</a>
            </div>
        `;
        content2.appendChild(postDiv);
    });
}