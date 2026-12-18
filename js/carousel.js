// Carrossel de pratos: os botões rolam uma "página" de pratos por vez.
// Funciona com qualquer elemento [data-carousel] da página (index e menu).

// folga de 30px: o encaixe dos cards pode parar a um espaçamento do fim
const FOLGA = 30;

document.querySelectorAll('[data-carousel]').forEach(function(carrossel) {
    const track = carrossel.querySelector('[data-carousel-track]');
    const prevBtn = carrossel.querySelector('[data-carousel-prev]');
    const nextBtn = carrossel.querySelector('[data-carousel-next]');

    // desativa o botão quando não há mais pratos naquela direção
    function atualizarBotoes(posicao) {
        const fim = track.scrollWidth - track.clientWidth;
        prevBtn.disabled = posicao <= FOLGA;
        nextBtn.disabled = posicao >= fim - FOLGA;
    }

    // rola uma página (direcao: -1 volta, 1 avança) e já atualiza os botões
    // pela posição de destino, sem esperar a animação terminar
    function rolar(direcao) {
        const fim = track.scrollWidth - track.clientWidth;
        const destino = Math.min(Math.max(track.scrollLeft + direcao * track.clientWidth, 0), fim);
        track.scrollTo({ left: destino });
        atualizarBotoes(destino);
    }

    prevBtn.addEventListener('click', function() {
        rolar(-1);
    });

    nextBtn.addEventListener('click', function() {
        rolar(1);
    });

    // arrastar com o dedo ou o touchpad também atualiza os botões
    track.addEventListener('scroll', function() {
        atualizarBotoes(track.scrollLeft);
    });

    window.addEventListener('resize', function() {
        atualizarBotoes(track.scrollLeft);
    });

    atualizarBotoes(track.scrollLeft);
});
