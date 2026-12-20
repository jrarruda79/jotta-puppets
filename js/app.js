
/* =========================================
   CARROSSEL AUTOMÁTICO DE FANTOCHES
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const viewport = document.getElementById("puppetViewport");
    const track = document.getElementById("puppetsGrid");

    const prev = document.getElementById("puppetPrev");
    const next = document.getElementById("puppetNext");

    const indicators = document.getElementById("puppetIndicators");

    if (!viewport || !track || !prev || !next || !indicators) return;

    let currentIndex = 0;
    let maxIndex = 0;
    let autoPlay;

    const cards = () => Array.from(
        track.querySelectorAll(".product-card")
    );

    // Quantidade de posições disponíveis

    function getMaxIndex() {

        const items = cards();

        if (!items.length) return 0;

        const visible = window.innerWidth <= 768
            ? 1
            : window.innerWidth <= 1024
                ? 2
                : 3;

        return Math.max(0, items.length - visible);

    }

    // Criar indicadores

    function createIndicators() {

        maxIndex = getMaxIndex();

        indicators.innerHTML = "";

        for (let i = 0; i <= maxIndex; i++) {

            const dot = document.createElement("button");

            dot.className = "carousel-dot";
            dot.setAttribute("aria-label", `Ir para posição ${i + 1}`);

            dot.addEventListener("click", () => {
                goTo(i);
                restartAutoPlay();
            });

            indicators.appendChild(dot);

        }

        updateIndicators();

    }

    // Atualizar indicadores

    function updateIndicators() {

        const dots = indicators.querySelectorAll(".carousel-dot");

        dots.forEach((dot, index) => {

            dot.classList.toggle("active", index === currentIndex);

        });

    }

    // Ir para uma posição

    function goTo(index) {

        const items = cards();

        if (!items.length) return;

        currentIndex = Math.max(0, Math.min(index, maxIndex));

        viewport.scrollTo({
            left: items[currentIndex].offsetLeft - items[0].offsetLeft,
            behavior: "smooth"
        });

        updateIndicators();

    }

    // Avançar

    function nextSlide() {

        if (!cards().length || maxIndex === 0) return;

        goTo(currentIndex >= maxIndex ? 0 : currentIndex + 1);

    }

    // Voltar

    function prevSlide() {

        if (!cards().length || maxIndex === 0) return;

        goTo(currentIndex <= 0 ? maxIndex : currentIndex - 1);

    }

    // Atualizar posição durante arraste manual

    viewport.addEventListener("scroll", () => {

        const items = cards();

        if (!items.length) return;

        let closest = 0;
        let distance = Infinity;

        items.forEach((item, index) => {

            const position = Math.abs(
                item.offsetLeft - items[0].offsetLeft - viewport.scrollLeft
            );

            if (position < distance) {
                distance = position;
                closest = index;
            }

        });

        currentIndex = Math.min(closest, maxIndex);

        updateIndicators();

    }, { passive: true });

    // Navegação pelas setas

    next.addEventListener("click", () => {
        nextSlide();
        restartAutoPlay();
    });

    prev.addEventListener("click", () => {
        prevSlide();
        restartAutoPlay();
    });

    // Reprodução automática

    function startAutoPlay() {

        stopAutoPlay();

        if (cards().length > 1) {
            autoPlay = setInterval(nextSlide, 4000);
        }

    }

    function stopAutoPlay() {
        clearInterval(autoPlay);
    }

    function restartAutoPlay() {
        startAutoPlay();
    }

    // Pausar quando o mouse estiver sobre o carrossel

    viewport.addEventListener("mouseenter", stopAutoPlay);

    viewport.addEventListener("mouseleave", startAutoPlay);

    // Pausar enquanto estiver interagindo com toque

    viewport.addEventListener("touchstart", stopAutoPlay, {
        passive: true
    });

    viewport.addEventListener("touchend", startAutoPlay, {
        passive: true
    });

    // Recalcular ao redimensionar a tela

    window.addEventListener("resize", () => {

        const previousIndex = currentIndex;

        createIndicators();

        goTo(Math.min(previousIndex, maxIndex));

    });

    // Inicialização

    createIndicators();

    startAutoPlay();

});
