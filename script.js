    // Dados dos produtos
    const products = [
        {
            id: 1,
            name: "Nintendo Switch OLED",
            price: 2299.99,
            oldPrice: 2599.99,
            image: "img/NSO.webp",
            category: "console",
            bestseller: true,
            promotion: true
        },
        {
            id: 2,
            name: "Pokémon Scarlet",
            price: 299.99,
            image: "img/PokemonS.jpg",
            category: "game",
            bestseller: true
        },
        {
            id: 3,
            name: "PlayStation 5",
            price: 3199.99,
            oldPrice: 3599.99,
            image: "img/Ps5.webp",
            category: "console",
            promotion: true
        },
        {
            id: 4,
            name: "Cartas Pokémon TCG",
            price: 129.99,
            image: "img/TCG.webp",
            category: "pokemon",
            bestseller: true
        },
        {
            id: 5,
            name: "Xbox Series X",
            price: 2499.99,
            image: "img/XboxSx.webp",
            category: "console"
        },
        {
            id: 6,
            name: "Pelúcia Pikachu",
            price: 79.99,
            oldPrice: 99.99,
            image: "img/Pelucia.webp",
            category: "pokemon",
            promotion: true
        },
        {
            id: 7,
            name: "Dying Light The Beast",
            price: 349.99,
            image: "img/DLTB.jpg",
            category: "game",
            bestseller: true
        },
        {
            id: 8,
            name: "Controle DualSense",
            price: 399.99,
            oldPrice: 449.99,
            image: "img/Controle.jpg",
            category: "accessory",
            promotion: true
        }
    ];

    // Variáveis globais
    let cart = [];
    let favorites = [];

    // Função para mostrar seções
    function showSection(sectionId) {
        // Esconder todas as seções
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Mostrar seção selecionada
        document.getElementById(sectionId).classList.add('active');
        
        // Carregar produtos da seção
        if (sectionId === 'home') {
            loadFeaturedProducts();
        } else if (sectionId === 'bestsellers') {
            loadBestsellers();
        } else if (sectionId === 'promotions') {
            loadPromotions();
        }
    }

    // Função para criar card do produto
    function createProductCard(product) {
        return `
            <div class="product-card" onclick="showProductDetail(${product.id})">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <div class="product-price">
                        ${product.oldPrice ? `<span class="product-old-price">R$ ${product.oldPrice.toFixed(2)}</span>` : ''}
                        R$ ${product.price.toFixed(2)}
                    </div>
                    <div class="product-actions">
                        <button class="btn-small btn-favorite" onclick="event.stopPropagation(); toggleFavorite(${product.id})">
                            ❤️ Favoritar
                        </button>
                        <button class="btn-small btn-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                            🛒 Carrinho
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Carregar produtos em destaque
    function loadFeaturedProducts() {
        const container = document.getElementById('featured-products');
        const featuredProducts = products.slice(0, 6);
        container.innerHTML = featuredProducts.map(createProductCard).join('');
    }

    // Carregar mais vendidos
    function loadBestsellers() {
        const container = document.getElementById('bestsellers-products');
        const bestsellers = products.filter(p => p.bestseller);
        container.innerHTML = bestsellers.map(createProductCard).join('');
    }

    // Carregar promoções
    function loadPromotions() {
        const container = document.getElementById('promotions-products');
        const promotions = products.filter(p => p.promotion);
        container.innerHTML = promotions.map(createProductCard).join('');
    }

    // Mostrar detalhes do produto
    function showProductDetail(productId) {
        const product = products.find(p => p.id === productId);
        const modal = document.getElementById('productModal');
        const modalBody = document.getElementById('modal-body');
        
        modalBody.innerHTML = `
            <div class="product-detail">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-detail-info">
                    <h3>${product.name}</h3>
                    <div class="product-detail-price">
                        ${product.oldPrice ? `<span class="product-old-price">R$ ${product.oldPrice.toFixed(2)}</span>` : ''}
                        R$ ${product.price.toFixed(2)}
                    </div>
                    <p>Descrição detalhada do produto. Este é um excelente produto com ótima qualidade e preço competitivo.</p>
                    <div class="product-detail-actions">
                        <button class="btn-primary" onclick="addToCart(${product.id}); closeModal();">
                            🛒 Adicionar ao Carrinho
                        </button>
                        <button class="btn-small btn-favorite" onclick="toggleFavorite(${product.id})">
                            ❤️ Favoritar
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
    }

    // Adicionar ao carrinho
    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({...product, quantity: 1});
        }
        
        updateCartCount();
        alert(`${product.name} adicionado ao carrinho!`);
    }

    // Adicionar/remover favoritos
    function toggleFavorite(productId) {
        const product = products.find(p => p.id === productId);
        const index = favorites.findIndex(fav => fav.id === productId);
        
        if (index === -1) {
            favorites.push(product);
            alert(`${product.name} adicionado aos favoritos!`);
        } else {
            favorites.splice(index, 1);
            alert(`${product.name} removido dos favoritos!`);
        }
        
        updateFavoritesCount();
    }

    // Atualizar contador do carrinho
    function updateCartCount() {
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        document.getElementById('cart-count').textContent = count;
    }

    // Atualizar contador de favoritos
    function updateFavoritesCount() {
        document.getElementById('favorites-count').textContent = favorites.length;
    }

    // Mostrar carrinho
    function showCart() {
        const modal = document.getElementById('cartModal');
        const cartItems = document.getElementById('cart-items');
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p>Seu carrinho está vazio!</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>Quantidade: ${item.quantity}</p>
                    </div>
                    <div class="cart-item-price">
                        R$ ${(item.price * item.quantity).toFixed(2)}
                    </div>
                    <button onclick="removeFromCart(${item.id})" class="btn-small" style="background: #e74c3c;">
                        Remover
                    </button>
                </div>
            `).join('');
        }
        
        updateCartTotal();
        modal.style.display = 'block';
    }

    // Mostrar favoritos
    function showFavorites() {
        const modal = document.getElementById('favoritesModal');
        const favoritesItems = document.getElementById('favorites-items');
        
        if (favorites.length === 0) {
            favoritesItems.innerHTML = '<p>Você não tem favoritos ainda!</p>';
        } else {
            favoritesItems.innerHTML = favorites.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                    </div>
                    <div class="cart-item-price">
                        R$ ${item.price.toFixed(2)}
                    </div>
                    <button onclick="addToCart(${item.id})" class="btn-small btn-cart">
                        Adicionar ao Carrinho
                    </button>
                </div>
            `).join('');
        }
        
        modal.style.display = 'block';
    }

    // Remover do carrinho
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCartCount();
        showCart(); // Atualizar a visualização
    }

    // Atualizar total do carrinho
    function updateCartTotal() {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        document.getElementById('cart-total').textContent = total.toFixed(2);
    }

    // Finalizar compra
    function finalizePurchase() {
        if (cart.length === 0) {
            alert('Seu carrinho está vazio!');
            return;
        }
        
        alert('Compra finalizada com sucesso! Obrigado por comprar na GameStore!');
        cart = [];
        updateCartCount();
        closeCartModal();
    }

    // Fechar modais
    function closeModal() {
        document.getElementById('productModal').style.display = 'none';
    }

    function closeCartModal() {
        document.getElementById('cartModal').style.display = 'none';
    }

    function closeFavoritesModal() {
        document.getElementById('favoritesModal').style.display = 'none';
    }

    // Formulário de cadastro
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const phone = document.getElementById('phone').value;
        
        if (name && email && password && phone) {
            alert(`Cadastro realizado com sucesso!\nBem-vindo(a), ${name}!`);
            this.reset();
        } else {
            alert('Por favor, preencha todos os campos!');
        }
    });

    // Fechar modal clicando fora
    window.onclick = function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // Inicializar página
    document.addEventListener('DOMContentLoaded', function() {
        showSection('home');
    });