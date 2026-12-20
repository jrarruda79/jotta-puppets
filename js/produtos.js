
/* =========================================
   JOTTA PUPPETS
   CADASTRO DE PRODUTOS
========================================= */

// =========================================
// FANTOCHES
// =========================================


const puppets = [

    {
        id: 1,
        name: "Fantoche Amarelo",
        description: "Personagem artesanal com boca articulada.",
        image: "assets/produtos/fantoche-01.jpg",
        price: "Sob consulta",
        featured: true,
        available: true
    },

    {
        id: 2,
        name: "Fantoche Jacaré",
        description: "Personagem artesanal com acabamento em tecido.",
        image: "assets/produtos/fantoche-02.jpg",
        price: "Sob consulta",
        featured: true,
        available: true
    },

    {
        id: 3,
        name: "Fantoche Guerreiro",
        description: "Personagem artesanal com figurino personalizado.",
        image: "assets/produtos/fantoche-03.jpg",
        price: "Sob consulta",
        featured: true,
        available: true
    },

    {
        id: 4,
        name: "Fantoche Raposa",
        description: "Personagem artesanal com detalhes exclusivos.",
        image: "assets/produtos/fantoche-04.jpg",
        price: "Sob consulta",
        featured: true,
        available: true
    },

    {
        id: 5,
        name: "Fantoche Macaco",
        description: "Personagem artesanal com expressão divertida.",
        image: "assets/produtos/fantoche-05.jpg",
        price: "Sob consulta",
        featured: true,
        available: true
    },

    {
        id: 6,
        name: "Fantoche Menina",
        description: "Personagem artesanal com acabamento personalizado.",
        image: "assets/produtos/puppet-01.jpg",
        price: "Sob consulta",
        featured: true,
        available: true
    },

    {
        id: 7,
        name: "Fantoche Monstro",
        description: "Personagem artesanal com acabamento personalizado.",
        image: "assets/produtos/puppet-02.jpg",
        price: "Sob consulta",
        featured: true,
        available: true
    },

    {
        id: 8,
        name: "Fantoche Tartaruga",
        description: "Personagem artesanal com acabamento personalizado.",
        image: "assets/produtos/puppet-03.jpg",
        price: "Sob consulta",
        featured: true,
        available: true
    }

];



// =========================================
// DEPOIMENTOS
// =========================================


const testimonials = [

    {
        name: "Thiago Bicalho - MG",
        image: "assets/depoimentos/thiago-bicalho.png",
        text: "Tivemos uma excelente experiência com a Jotta na confecção do fantoche. Desde o primeiro contato, a equipe demonstrou profissionalismo, atenção aos detalhes e sensibilidade artística. A confecção do fantoche é extraordinária, com acabamento impecável, ótima expressividade e alta qualidade. É visível o cuidado e o talento envolvidos em cada etapa do trabalho."
    },

    {
        name: "Rabisco | Mágico | Palhaço",
        image: "assets/depoimentos/palhaco-rabisco.png",
        text: "Opa tamo junto!!! Vocês trabalham de forma super profissional, são realistas no prazo, a qualidade é indiscutível, então merecem nossa amizade e respeito!!! Parabéns pelo excelente trabalho e desejo muito sucesso!!!"
    },

    {
        name: "Celso Baldez - Maranhão",
        image: "assets/depoimentos/celso-baldes.png",
        text: "Meu amigo Jotta Puppets, só queria dizer que seu projeto em que participei foi incrível. Realizei meu sonho de fazer, e ser um bonequeiro. Como aquele curso fortaleceu ainda mais os sonhos de criar meu próprio fantoche e lucrar com uma renda extra... Obrigado que Deus te abençoe sempre."
    },

    {
        name: "Jhonnham Matos - RS",
        image: "assets/depoimentos/jhonntham-matos.png",
        text: "O método desenvolvido pelo Mestre Junior Arruda excelente é de fácil compreensão e aprendizado. Vale muito a pena, pois com ele pude fazer meus próprios bonecos para trabalhar na igreja onde congrego e também em projetos sociais nas escolas da minha cidade. Posso dizer que você não vai se arrepender de adquirir esse material!"
    }

];



// =========================================
// EXIBIR FANTOCHES
// =========================================

function renderPuppets() {

    const grid = document.getElementById("puppetsGrid");

    if (!grid) return;

    const featuredPuppets = puppets.filter(
        puppet => puppet.featured && puppet.available
    );

    grid.innerHTML = featuredPuppets.map(puppet => `

        <article class="product-card">

            <img
                src="${puppet.image}"
                alt="${puppet.name}"
                loading="lazy"
            >

            <div class="product-info">

                <h3>${puppet.name}</h3>

                <p>${puppet.description}</p>

                <span class="product-price">
                    ${puppet.price}
                </span>

                <a
                    href="pages/contato.html"
                    class="product-button"
                >
                    Consultar disponibilidade
                </a>

            </div>

        </article>

    `).join("");

}


// =========================================
// EXIBIR DEPOIMENTOS
// =========================================


function renderTestimonials() {

    const grid = document.getElementById("testimonialsGrid");

    if (!grid) return;

    const section = grid.closest(".testimonials-section");

    if (testimonials.length === 0) {

        if (section) section.style.display = "none";

        return;

    }

    grid.innerHTML = testimonials.map(item => `

        <article class="testimonial-card">

            <img
                src="${item.image}"
                alt="Foto de ${item.name}"
                class="testimonial-avatar"
                loading="lazy"
            >

            <div class="testimonial-stars">
                ★★★★★
            </div>

            <p>"${item.text}"</p>

            <h3>${item.name}</h3>

        </article>

    `).join("");

    initTestimonialsCarousel();

}



// =========================================
// INICIALIZAÇÃO
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    renderPuppets();

    renderTestimonials();

});


/* =========================================
   CARROSSEL DE DEPOIMENTOS
========================================= */

function initTestimonialsCarousel() {

    const viewport = document.getElementById("testimonialViewport");
    const track = document.getElementById("testimonialsGrid");

    const prev = document.getElementById("testimonialPrev");
    const next = document.getElementById("testimonialNext");

    const indicators = document.getElementById("testimonialIndicators");

    if (!viewport || !track || !prev || !next || !indicators) return;

    let currentIndex = 0;
    let maxIndex = 0;
    let autoPlay;

    const cards = () => Array.from(
        track.querySelectorAll(".testimonial-card")
    );

    function getMaxIndex() {

        const items = cards();

        const visible = window.innerWidth <= 768
            ? 1
            : window.innerWidth <= 1024
                ? 2
                : 3;

        return Math.max(0, items.length - visible);

    }

    function createIndicators() {

        maxIndex = getMaxIndex();

        indicators.innerHTML = "";

        for (let i = 0; i <= maxIndex; i++) {

            const dot = document.createElement("button");

            dot.className = "carousel-dot";
            dot.setAttribute("aria-label", `Ir para depoimento ${i + 1}`);

            dot.addEventListener("click", () => {
                goTo(i);
                restartAutoPlay();
            });

            indicators.appendChild(dot);

        }

        updateIndicators();

    }

    function updateIndicators() {

        indicators.querySelectorAll(".carousel-dot")
            .forEach((dot, index) => {

                dot.classList.toggle(
                    "active",
                    index === currentIndex
                );

            });

    }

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

    function nextSlide() {

        if (maxIndex === 0) return;

        goTo(currentIndex >= maxIndex ? 0 : currentIndex + 1);

    }

    function prevSlide() {

        if (maxIndex === 0) return;

        goTo(currentIndex <= 0 ? maxIndex : currentIndex - 1);

    }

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

    next.addEventListener("click", () => {
        nextSlide();
        restartAutoPlay();
    });

    prev.addEventListener("click", () => {
        prevSlide();
        restartAutoPlay();
    });

    function startAutoPlay() {

        stopAutoPlay();

        if (cards().length > 1 && maxIndex > 0) {
            autoPlay = setInterval(nextSlide, 4000);
        }

    }

    function stopAutoPlay() {
        clearInterval(autoPlay);
    }

    function restartAutoPlay() {
        startAutoPlay();
    }

    viewport.addEventListener("mouseenter", stopAutoPlay);
    viewport.addEventListener("mouseleave", startAutoPlay);

    viewport.addEventListener("touchstart", stopAutoPlay, {
        passive: true
    });

    viewport.addEventListener("touchend", startAutoPlay, {
        passive: true
    });

    window.addEventListener("resize", () => {

        const previousIndex = currentIndex;

        createIndicators();

        goTo(Math.min(previousIndex, maxIndex));

    });

    createIndicators();
    startAutoPlay();

}

