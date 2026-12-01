
// ==========================================
// JM IPHONES - CONFIGURAÇÕES
// ==========================================

// ATENÇÃO: substituir pelo WhatsApp verdadeiro.
// Formato: 55 + DDD + número
const telefoneLoja = "5573999999999";


// ==========================================
// PRODUTOS DE DEMONSTRAÇÃO
// ==========================================

const produtos = [

    {
        nome: "iPhone 16 Pro",
        armazenamento: "256GB",
        condicao: "Novo",
        categoria: "novo",
        descricao: "Tecnologia, desempenho e sofisticação.",
        imagem: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800"
    },

    {
        nome: "iPhone 15 Pro Max",
        armazenamento: "256GB",
        condicao: "Seminovo",
        categoria: "seminovo",
        descricao: "Desempenho premium e câmeras avançadas.",
        imagem: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800"
    },

    {
        nome: "iPhone 15 Pro",
        armazenamento: "128GB",
        condicao: "Seminovo",
        categoria: "seminovo",
        descricao: "Design sofisticado e excelente desempenho.",
        imagem: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800"
    },

    {
        nome: "iPhone 14",
        armazenamento: "128GB",
        condicao: "Seminovo",
        categoria: "seminovo",
        descricao: "Uma ótima experiência Apple.",
        imagem: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800"
    },

    {
        nome: "iPhone 13",
        armazenamento: "128GB",
        condicao: "Seminovo",
        categoria: "seminovo",
        descricao: "Praticidade e desempenho no dia a dia.",
        imagem: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800"
    },

    {
        nome: "iPhone 16",
        armazenamento: "128GB",
        condicao: "Novo",
        categoria: "novo",
        descricao: "Modernidade e tecnologia em suas mãos.",
        imagem: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800"
    }

];


// ==========================================
// ELEMENTOS DO SITE
// ==========================================

const listaProdutos = document.getElementById("product-list");

const botoesFiltro = document.querySelectorAll(".filter-btn");


// ==========================================
// MOSTRAR PRODUTOS
// ==========================================

function mostrarProdutos(filtro = "todos") {

    listaProdutos.innerHTML = "";

    const produtosFiltrados = produtos.filter(produto => {

        if (filtro === "todos") {
            return true;
        }

        return produto.categoria === filtro;

    });


    if (produtosFiltrados.length === 0) {

        listaProdutos.innerHTML = `
            <p>Nenhum produto encontrado.</p>
        `;

        return;
    }


    produtosFiltrados.forEach(produto => {

        const mensagem = `Olá! Tenho interesse no ${produto.nome}, ${produto.armazenamento}, condição: ${produto.condicao}. Poderia me passar mais informações?`;

        const linkWhatsApp =
            `https://wa.me/${telefoneLoja}?text=${encodeURIComponent(mensagem)}`;


        const card = document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `

            <img
                src="${produto.imagem}"
                alt="${produto.nome}"
                loading="lazy"
            >

            <div class="product-info">

                <span class="product-tag">
                    ${produto.condicao}
                </span>

                <h3>${produto.nome}</h3>

                <p>
                    ${produto.armazenamento}<br>
                    ${produto.descricao}
                </p>

                <a
                    href="${linkWhatsApp}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-primary"
                >
                    SOLICITAR ORÇAMENTO
                </a>

            </div>

        `;

        listaProdutos.appendChild(card);

    });

}


// ==========================================
// FILTROS DE PRODUTOS
// ==========================================

botoesFiltro.forEach(botao => {

    botao.addEventListener("click", () => {

        const filtro = botao.dataset.filter;

        botoesFiltro.forEach(item => {
            item.classList.remove("active");
        });

        botao.classList.add("active");

        mostrarProdutos(filtro);

    });

});


// ==========================================
// BOTÃO PRINCIPAL DO WHATSAPP
// ==========================================

const botaoWhatsApp = document.getElementById("whatsapp-link");

botaoWhatsApp.href =
    `https://wa.me/${telefoneLoja}?text=${encodeURIComponent("Olá! Conheci a JM IPHONES pelo site e gostaria de consultar os modelos disponíveis.")}`;

botaoWhatsApp.target = "_blank";

botaoWhatsApp.rel = "noopener noreferrer";


// ==========================================
// INICIALIZAÇÃO
// ==========================================

mostrarProdutos();

