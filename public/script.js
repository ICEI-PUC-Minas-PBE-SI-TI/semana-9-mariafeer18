const data = {
    produtos: [
        {
            id: 1,
            nome: "Xiaomi Redmi Note 13",
            preco: 1899.90,
            categoria: "Celulares",
            imagem: "img/redmi.jpg",
            descricao: "Smartphone com tela AMOLED de 6.67”, processador Snapdragon, 256GB de armazenamento, 8GB RAM, câmera de 108MP e bateria de longa duração com carregamento rápido.",
            emEstoque: true
        },

        {
            id: 2,
            nome: "Galaxy S24",
            preco: 4999.90,
            categoria: "Celulares",
            imagem: "img/s24.jpg",
            descricao: "Celular premium Samsung com processador Exynos/Snapdragon de última geração, 256GB de armazenamento, 8GB RAM, câmera tripla com IA e tela Dynamic AMOLED 120Hz.",
            emEstoque: true
        },

        {
            id: 3,
            nome: "Notebook Lenovo LOQ",
            preco: 5299.90,
            categoria: "Notebooks",
            imagem: "img/lenovoLoq.webp",
            descricao: "Notebook gamer com processador Intel Core i5, placa de vídeo RTX 3050, 16GB RAM, SSD 512GB e tela Full HD 144Hz para jogos e multitarefa.",
            emEstoque: true
        },

        {
            id: 4,
            nome: "MacBook Air",
            preco: 8999.90,
            categoria: "Notebooks",
            imagem: "img/mac.webp",
            descricao: "Notebook Apple ultrafino com chip M2, 8GB RAM, SSD 256GB, tela Retina de alta resolução e bateria de longa duração.",
            emEstoque: false
        },

        {
            id: 5,
            nome: "Headset Gamer",
            preco: 350,
            categoria: "Acessórios",
            imagem: "img/headset.webp",
            descricao: "Headset gamer com áudio surround 7.1, microfone com redução de ruído, almofadas confortáveis e iluminação LED RGB.",
            emEstoque: true
        },

        {
            id: 6,
            nome: "Mouse RGB",
            preco: 150,
            categoria: "Acessórios",
            imagem: "img/mouseRgb.webp",
            descricao: "Mouse gamer com sensor de alta precisão, iluminação RGB customizável, 6 botões programáveis e design ergonômico.",
            emEstoque: true
        },

        {
            id: 7,
            nome: "PlayStation 5",
            preco: 4500,
            categoria: "Games",
            imagem: "img/ps5.webp",
            descricao: "Console Sony de nova geração com SSD ultrarrápido, suporte a gráficos em 4K, Ray Tracing e controle DualSense com resposta tátil.",
            emEstoque: false
        },

        {
            id: 8,
            nome: "Resident Evil: Requiem (PS5)",
            preco: 299.90,
            categoria: "Games",
            imagem: "img/residentR.jpg",
            descricao: "Jogo de survival horror para PS5 com gráficos em alta resolução, atmosfera sombria, narrativa intensa e suporte aos recursos imersivos do DualSense.",
            emEstoque: true
        }
    ]
};

const productList = document.getElementById("product-list");
const productDetails = document.getElementById("product-details");
const btnRender = document.getElementById("btnRender");

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");

function formatPrice(preco) {
    return `R$ ${preco.toFixed(2)}`;
}

function createProductCard(produto) {

    const card = document.createElement("div");

    card.setAttribute("data-id", produto.id);
    card.classList.add("card");

    card.style.padding = "15px";
    card.style.border = "1px solid #ccc";

    const image = document.createElement("img");
    image.src = produto.imagem;

    const title = document.createElement("h2");
    title.textContent = produto.nome;
    title.classList.add("card-title");

    const category = document.createElement("p");
    category.textContent = `Categoria: ${produto.categoria}`;

    const price = document.createElement("p");
    price.textContent = formatPrice(produto.preco);

    const detailsBtn = document.createElement("button");
    detailsBtn.textContent = "Ver detalhes";
    detailsBtn.classList.add("details-btn");

    const highlightBtn = document.createElement("button");
    highlightBtn.textContent = "Destacar";

    // VER DETALHES
    detailsBtn.addEventListener("click", () => {
        showProductDetails(produto);
    });

    // DESTACAR
    highlightBtn.addEventListener("click", () => {
        card.classList.toggle("highlight");
    });

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(category);
    card.appendChild(price);
    card.appendChild(detailsBtn);
    card.appendChild(highlightBtn);

    return card;
}

function renderProducts(produtos) {
    productList.innerHTML = "";
    produtos.forEach((produto) => {
        const card = createProductCard(produto);

        productList.appendChild(card);
    });

    const allCards = document.querySelectorAll(".card");
    allCards.forEach((card) => {

        console.log("Card ID:", card.dataset.id);

        card.style.transition = "0.3s";
    });
}

function renderCategories() {

    const categorias = [];
    data.produtos.forEach((produto) => {

        if (!categorias.includes(produto.categoria)) {
            categorias.push(produto.categoria);
        }
    });

    categorySelect.innerHTML = `<option value="Todas">Todas</option>`;
    categorias.forEach((categoria) => {

        const option = document.createElement("option");

        option.value = categoria;
        option.textContent = categoria;

        categorySelect.appendChild(option);
    });
}

function showProductDetails(produto) {
    productDetails.innerHTML = `
    <h2>${produto.nome}</h2>

    <img src="${produto.imagem}" width="300">

    <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>

    <p><strong>Categoria:</strong> ${produto.categoria}</p>

    <p><strong>Estoque:</strong> 
      ${produto.emEstoque ? "Disponível" : "Indisponível"}
    </p>

    <p><strong>Descrição:</strong> ${produto.descricao}</p>
  `;
}

function filterProducts() {

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categorySelect.value;
    const filtered = data.produtos.filter((produto) => {

        const matchesSearch =
            produto.nome.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "Todas" ||
            produto.categoria === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return filtered;// ELEMENTOS DOM
    const productList = document.getElementById("product-list");
    const productDetails = document.getElementById("product-details");
    const btnRender = document.getElementById("btnRender");

    const searchInput = document.querySelector("#search");
    const categorySelect = document.querySelector("#category");
}

// funções
function formatPrice(preco) {
    return `R$ ${preco.toFixed(2)}`;
}

function createProductCard(produto) {
    const card = document.createElement("div");

    card.classList.add("card");
    card.setAttribute("data-id", produto.id);

    card.style.padding = "15px";
    card.style.border = "1px solid #ccc";

    const image = document.createElement("img");
    image.src = produto.imagem;

    const title = document.createElement("h2");
    title.textContent = produto.nome;

    const category = document.createElement("p");
    category.textContent = `Categoria: ${produto.categoria}`;

    const price = document.createElement("p");
    price.textContent = formatPrice(produto.preco);

    const detailsBtn = document.createElement("button");
    detailsBtn.textContent = "Ver detalhes";

    const highlightBtn = document.createElement("button");
    highlightBtn.textContent = "Destacar";

    //eventos
    detailsBtn.addEventListener("click", () => {
        showProductDetails(produto);
    });

    highlightBtn.addEventListener("click", () => {
        card.classList.toggle("highlight");
    });

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(category);
    card.appendChild(price);
    card.appendChild(detailsBtn);
    card.appendChild(highlightBtn);

    return card;
}

function renderProducts(produtos) {
    productList.innerHTML = "";

    produtos.forEach((produto) => {
        productList.appendChild(createProductCard(produto));
    });

    const allCards = document.querySelectorAll(".card"); //querySelectorAll
    allCards.forEach((card) => {
        console.log("Card ID:", card.dataset.id);
        card.style.transition = "0.3s";
    });
}

function renderCategories() {

    const categorias = [];
    data.produtos.forEach((p) => {
        if (!categorias.includes(p.categoria)) {
            categorias.push(p.categoria);
        }
    });

    categorySelect.innerHTML = `<option value="Todas">Todas</option>`;
    categorias.forEach((cat) => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        categorySelect.appendChild(option);
    });
}

function showProductDetails(produto) {
    productDetails.innerHTML = `
        <h2>${produto.nome}</h2>
        <img src="${produto.imagem}" width="300">
        <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>
        <p><strong>Categoria:</strong> ${produto.categoria}</p>
        <p><strong>Estoque:</strong> ${produto.emEstoque ? "Disponível" : "Indisponível"}</p>
        <p><strong>Descrição:</strong> ${produto.descricao}</p>
    `;
}

function filterProducts() {
    const text = searchInput.value.toLowerCase();
    const category = categorySelect.value;

    return data.produtos.filter((p) => {

        const matchText = p.nome.toLowerCase().includes(text);
        const matchCategory = category === "Todas" || p.categoria === category;

        return matchText && matchCategory;
    });
}

//eventos
searchInput.addEventListener("input", () => {
    renderProducts(filterProducts());
});

categorySelect.addEventListener("change", () => {
    renderProducts(filterProducts());
});

// btn renderizar
btnRender.addEventListener("click", () => {
    searchInput.value = "";
    categorySelect.value = "Todas";
    renderProducts(data.produtos);
});

renderCategories()
renderProducts(data.produtos);