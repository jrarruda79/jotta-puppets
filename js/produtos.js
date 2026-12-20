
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
    }

];



// =========================================
// DEPOIMENTOS
// =========================================

const testimonials = [

    // Adicionaremos aqui os depoimentos reais
    // dos clientes da Jotta Puppets.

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

            <div class="testimonial-stars">
                ★★★★★
            </div>

            <p>"${item.text}"</p>

            <h3>${item.name}</h3>

        </article>

    `).join("");

}


// =========================================
// INICIALIZAÇÃO
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    renderPuppets();

    renderTestimonials();

});
