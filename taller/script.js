document.addEventListener('DOMContentLoaded', () => {
    const iframe = document.getElementById('main-frame');
    const welcomeGif = document.getElementById('welcome-gif'); // Ahora está arriba y es estático
    
    // Función moderna para cargar las páginas
    const loadContent = (targetUrl) => {
        // Asegurar que el iframe sea visible y tenga su ancho máximo
        iframe.style.display = 'block'; 
        iframe.src = targetUrl;
    };

    // Agregar listeners a los botones usando data-target para mayor flexibilidad
    const buttons = document.querySelectorAll('.nav-buttons button');
    buttons.forEach(button => {
        button.addEventListener('click', (event) => {
            const target = event.target.getAttribute('data-target');
            if (target) {
                loadContent(target);
            }
        });
    });

    // OPCIONAL: Cargar perfil por defecto para no mostrar el iframe vacío
    // loadContent('perfil.html');
});