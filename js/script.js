// Seleccionamos el botón
const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

// Escuchamos el evento 'click'
toggleButton.addEventListener('click', () => {
    // Alternamos la clase 'dark-mode' en el body
    body.classList.toggle('dark-mode');

    // Cambiamos el texto del botón según el estado
    if (body.classList.contains('dark-mode')) {
        toggleButton.textContent = '☀️ Modo Claro';
    } else {
        toggleButton.textContent = '🌙 Modo Oscuro';
    }
});
