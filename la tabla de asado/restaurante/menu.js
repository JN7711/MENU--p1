

// restaurante/menu.js
document.addEventListener('DOMContentLoaded', function () {
    // 🔒 Verificar si el usuario ha iniciado sesión
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        alert("Acceso denegado. Por favor inicie sesión.");
        window.location.href = '../login-menu/L-M.html';
        return;
    }

    // === CERRAR SESIÓN ===
    const logoutButton = document.getElementById('logoutButton');
    if (logoutButton) {
        logoutButton.addEventListener('click', function () {
            if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
                localStorage.removeItem('isLoggedIn');
                window.location.href = '../login-menu/L-M.html';
            }
        });
    }

    // === DATOS DEL MENÚ ===
    const menuItems = [
        {
            id: 1,
            name: "Asado de Tira",
            category: "Corte Clásico",
            price: "$12.000",
            description: "Corte jugoso y con hueso, cocinado a fuego lento con sazón tradicional.",
            image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 2,
            name: "Vacío",
            category: "Corte Premium",
            price: "$14.000",
            description: "Corte magro y sabroso, ideal para los amantes de la carne bien cocida.",
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 3,
            name: "Mollejas",
            category: "Delicatessen",
            price: "$8.500",
            description: "Tiernas y doradas, sazonadas con hierbas aromáticas y limón.",
            image: "https://images.unsplash.com/photo-1609861650720-33cd21520199?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 4,
            name: "Chorizo Artesanal",
            category: "Embutido",
            price: "$6.000",
            description: "Hecho con carne de cerdo y especias caseras, ahumado a leña.",
            image: "https://images.unsplash.com/photo-1567530624517-60057a37466a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 5,
            name: "Ensalada Criolla",
            category: "Acompañamiento",
            price: "$4.000",
            description: "Cebolla morada, tomate y lechuga con vinagreta de limón y aceite de oliva.",
            image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        }
    ];

    // === RENDERIZAR MENÚ ===
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;

    function renderMenu() {
        menuGrid.innerHTML = '';
        menuItems.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-item';
            menuItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="menu-item-image">
                <div class="menu-item-info">
                    <h3 class="menu-item-name">${item.name}</h3>
                    <span class="menu-item-category">${item.category}</span>
                    <div class="menu-item-price">${item.price}</div>
                    <p class="menu-item-description">${item.description.substring(0, 80)}...</p>
                </div>
            `;
            menuItem.addEventListener('click', () => openModal(item));
            menuGrid.appendChild(menuItem);
        });
    }

    // === MODAL ===
    const dishModal = document.getElementById('dishModal');
    const modalImage = document.getElementById('modalImage');
    const modalName = document.getElementById('modalName');
    const modalPrice = document.getElementById('modalPrice');
    const modalCategory = document.getElementById('modalCategory');
    const modalDescription = document.getElementById('modalDescription');
    const closeModal = document.getElementById('closeModal');
    const orderButton = document.getElementById('orderButton');
    const confirmationModal = document.getElementById('confirmationModal');
    const confirmationDishName = document.getElementById('confirmationDishName');
    const confirmationDishPrice = document.getElementById('confirmationDishPrice');
    const backToMenuButton = document.getElementById('backToMenuButton');

    function openModal(item) {
        modalImage.src = item.image;
        modalImage.alt = item.name;
        modalName.textContent = item.name;
        modalPrice.textContent = item.price;
        modalCategory.textContent = item.category;
        modalDescription.textContent = item.description;
        dishModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            dishModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    if (dishModal) {
        dishModal.addEventListener('click', (e) => {
            if (e.target === dishModal) {
                dishModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    if (orderButton) {
        orderButton.addEventListener('click', () => {
            const dishName = modalName.textContent;
            const dishPrice = modalPrice.textContent;
            confirmationDishName.textContent = dishName;
            confirmationDishPrice.textContent = dishPrice;
            dishModal.style.display = 'none';
            confirmationModal.style.display = 'flex';
        });
    }

    if (backToMenuButton) {
        backToMenuButton.addEventListener('click', () => {
            confirmationModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    renderMenu();
});




