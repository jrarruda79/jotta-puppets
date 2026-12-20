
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

}



// =========================================
// INICIALIZAÇÃO
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    renderPuppets();

    renderTestimonials();

});
