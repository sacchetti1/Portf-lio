// ROLAGEM SUAVE (SMOOTH SCROLLING)
// Faz com que a rolagem para as seções (ao clicar nos links do menu) seja mais suave.

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Verifica se o link é para uma seção (e não um link externo ou #)
        if (this.getAttribute('href').length > 1) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});