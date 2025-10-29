
// login-menu/L-M.js
document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('loginForm');
    const footerMessage = document.querySelector('.login-footer p');

    if (!loginForm) return;

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        // 👇 Define aquí tus credenciales (puedes cambiarlas)
        const VALID_USERNAME = "admin";
        const VALID_PASSWORD = "1234";

        if (username === VALID_USERNAME && password === VALID_PASSWORD) {
            // Guardar sesión
            localStorage.setItem('isLoggedIn', 'true');
            // Redirigir al menú (ruta relativa desde login-menu/)
            window.location.href = '../restaurante/menu.html';
        } else {
            footerMessage.textContent = "Usuario o contraseña incorrectos.";
            footerMessage.style.color = "#e74c3c";
        }
    });
});





