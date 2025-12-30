// Salvar no navegador
function salvarCarrinho() {
    localStorage.setItem('sparkCart', JSON.stringify(carrinho));
}

// Carregar ao abrir o site
function carregarCarrinho() {
    const salvo = localStorage.getItem('sparkCart');
    if (salvo) {
        carrinho = JSON.parse(salvo);
        atualizarInterfaceCarrinho();
    }
}

// 1. Banco de Dados Centralizado
const produtos = [
    { id: 1, nome: "MacBook Pro M3", preco: 14200, categoria: "Computadores", imagem: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600", desc: "Performance extrema para profissionais." },
    { id: 2, nome: "iPhone 15 Pro Max", preco: 8900, categoria: "Smartphones", imagem: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600", desc: "O auge da tecnologia móvel." },
    { id: 3, nome: "Sony WH-1000XM5", preco: 2100, categoria: "Áudio", imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600", desc: "Cancelamento de ruído líder da indústria." },
    { id: 4, nome: "Apple Watch Ultra", preco: 6500, categoria: "Wearables", imagem: "https://images.unsplash.com/photo-1544117518-2b48c7ce968b?w=600", desc: "Resistência extrema para atletas." },
    { id: 5, nome: "Monitor Spark 4K", preco: 3200, categoria: "Gamer", imagem: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600", desc: "Cores vibrantes e 144Hz." },
    { id: 6, nome: "Teclado Mecânico RGB", preco: 850, categoria: "Periféricos", imagem: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600", desc: "Switches blue para máxima precisão." },
    { id: 7, nome: "Mouse Gamer Sem Fio", preco: 450, categoria: "Periféricos", imagem: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600", desc: "Ultraleve e sem latência." },
    { id: 8, nome: "iPad Air M2", preco: 5800, categoria: "Tablets", imagem: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600", desc: "Poder de sobra em design fino." },
    { id: 9, nome: "Câmera Mirrorless 4K", preco: 7200, categoria: "Foto", imagem: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600", desc: "Qualidade de cinema na sua mão." },
    { id: 10, nome: "Caixa Bluetooth", preco: 1100, categoria: "Áudio", imagem: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600", desc: "Som 360 graus à prova d'água." },
    { id: 11, nome: "PlayStation 5 Slim", preco: 3900, categoria: "Gamer", imagem: "https://images.unsplash.com/photo-1606813907291-d86ebb947427?w=600", desc: "O futuro dos jogos está aqui." },
    { id: 12, nome: "Kindle Paperwhite", preco: 799, categoria: "Leitura", imagem: "https://images.unsplash.com/photo-1594980596271-e33bc238670c?w=600", desc: "Milhares de livros, sem cansar a vista." },
    { id: 13, nome: "Drone Compact Pro", preco: 4500, categoria: "Gadgets", imagem: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=600", desc: "Imagens aéreas profissionais." },
    { id: 14, nome: "Microfone Podcast", preco: 1350, categoria: "Áudio", imagem: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600", desc: "Áudio cristalino para criadores." },
    { id: 15, nome: "Hub USB-C 10 em 1", preco: 320, categoria: "Acessórios", imagem: "https://images.unsplash.com/photo-1562975079-66278d463181?w=600", desc: "Conectividade total para seu laptop." }
];

let carrinho = JSON.parse(localStorage.getItem('sparkCart')) || [];

// 2. Renderização Otimizada
function renderizarVitrine() {
    const grid = document.getElementById('grid-produtos');
    if (!grid) return;

    grid.innerHTML = produtos.map(p => `
        <div class="card" onclick="verProduto(${p.id})">
            <img src="${p.imagem}" loading="lazy">
            <div class="card-body">
                <h3>${p.nome}</h3>
                <span class="price">R$ ${p.preco.toLocaleString('pt-BR')}</span>
                <button class="btn-add" onclick="event.stopPropagation(); adicionarNoCarrinho(${p.id})">
                    Adicionar +
                </button>
            </div>
        </div>
    `).join('');
}

// 3. Sistema de Navegação Simples
function verProduto(id) {
    const p = produtos.find(item => item.id === id);
    const main = document.getElementById('main-content');
    window.scrollTo(0,0);
    
    main.innerHTML = `
        <div class="product-detail-container">
            <img src="${p.imagem}" class="img-fluid">
            <div class="product-detail-info">
                <span class="categoria-tag">${p.categoria}</span>
                <h1>${p.nome}</h1>
                <p class="price">R$ ${p.preco.toLocaleString('pt-BR')}</p>
                <p class="specs">${p.desc}</p>
                <button class="btn-hero" onclick="adicionarNoCarrinho(${p.id})">Garantir o meu</button>
                <a href="#" onclick="irParaHome()" class="btn-back">← Voltar à loja</a>
            </div>
        </div>
    `;
}

function irParaHome() {
    document.getElementById('main-content').innerHTML = `
        <section class="hero">
            <h1>Spark Shop<span>.</span></h1>
            <p>Onde a inovação encontra o design.</p>
        </section>
        <div class="products-grid" id="grid-produtos"></div>
    `;
    renderizarVitrine();
}

// 4. Lógica de Carrinho Profissional
function adicionarNoCarrinho(id) {
    const p = produtos.find(item => item.id === id);
    carrinho.push(p);
    
    localStorage.setItem('sparkCart', JSON.stringify(carrinho));
    atualizarInterfaceCarrinho();
    
    // Abre o carrinho apenas se ele não estiver aberto
    if(!document.getElementById('cart-drawer').classList.contains('active')) toggleCart();
}

function atualizarInterfaceCarrinho() {
    document.getElementById('cart-count').innerText = carrinho.length;
    const lista = document.getElementById('cart-items');
    
    const totalCompra = carrinho.reduce((acc, p) => acc + p.preco, 0);

    lista.innerHTML = carrinho.map((item, index) => `
        <div class="cart-item">
            <img src="${item.imagem}" width="40">
            <div class="info">
                <p>${item.nome}</p>
                <small>R$ ${item.preco.toLocaleString('pt-BR')}</small>
            </div>
            <button onclick="removerDoCarrinho(${index})">🗑️</button>
        </div>
    `).join('');

    // Adiciona o total no rodapé do carrinho
    lista.innerHTML += `
        <div class="cart-total-info">
            <strong>Total: R$ ${totalCompra.toLocaleString('pt-BR')}</strong>
        </div>
    `;
}

function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    localStorage.setItem('sparkCart', JSON.stringify(carrinho));
    atualizarInterfaceCarrinho();
}

function toggleCart() {
    document.getElementById('cart-drawer').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
}

// Iniciar
irParaHome();
atualizarInterfaceCarrinho();