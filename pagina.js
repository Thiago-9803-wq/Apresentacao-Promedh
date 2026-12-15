const params = new URLSearchParams(window.location.search);
const slug = params.get("pagina") || "institucional";

const productCards = [
  ["Genéricos", "Opções com qualidade e amplo atendimento às necessidades do mercado.", "genericos"],
  ["Colírios", "Produtos oftalmológicos selecionados para diferentes indicações.", "colirios"],
  ["OTC", "Medicamentos de venda livre com potencial de giro no varejo.", "otc"],
  ["Farma RX", "Uma linha voltada às demandas de prescrição médica.", "farma-rx"],
  ["Fitoterápicos", "Alternativas naturais alinhadas às tendências de bem-estar.", "fitoterapicos"],
  ["Lançamentos", "Novidades e oportunidades para ampliar o portfólio da sua loja.", "lancamentos"]
];

const pages = {
  institucional: {
    title: "A Promedh",
    kicker: "Institucional",
    html: `<div class="feature-grid"><div class="feature-copy"><h2>Distribuição responsável, parceria verdadeira.</h2><p>A Promedh reúne conhecimento operacional, presença regional e compromisso comercial para conectar fabricantes e pontos de venda em Sergipe e Alagoas.</p></div><div class="feature-list"><div><span>01</span><strong>Operação organizada e rastreável</strong></div><div><span>02</span><strong>Relacionamento próximo com parceiros</strong></div><div><span>03</span><strong>Compromisso com prazos e qualidade</strong></div></div></div>`
  },
  "onde-estamos": {
    title: "Onde estamos",
    kicker: "Presença regional",
    html: `<div class="content-grid two"><article class="region-card"><strong>Sergipe</strong><p>Atendimento comercial e distribuição para farmácias e parceiros em todo o estado.</p><a href="tel:+557931421685">Central: (79) 3142-1685 →</a></article><article class="region-card"><strong>Alagoas</strong><p>Cobertura regional com atendimento especializado e logística eficiente.</p><a href="tel:+557931421685">Central: (79) 3142-1685 →</a></article></div>`
  },
  servicos: {
    title: "Serviços",
    kicker: "Soluções da Promedh",
    html: `<div class="content-grid"><article><h2>Televendas</h2><p>Pedidos rápidos e acompanhamento comercial personalizado pela nossa equipe.</p><a href="tel:+557931421685">Falar com televendas →</a></article><article><h2>S.A.C.</h2><p>Suporte para dúvidas, solicitações e acompanhamento de atendimento.</p><a href="pagina.html?pagina=fale-conosco">Entrar em contato →</a></article><article><h2>Suporte comercial</h2><p>Orientação próxima para fortalecer a operação dos nossos parceiros.</p><a href="pagina.html?pagina=seja-cliente">Solicitar parceria →</a></article></div>`
  },
  produtos: {
    title: "Produtos",
    kicker: "Portfólio",
    html: `<div class="content-grid">${productCards.map(([name, text, page]) => `<article><h2>${name}</h2><p>${text}</p><a href="pagina.html?pagina=${page}">Ver categoria →</a></article>`).join("")}</div>`
  },
  noticias: {
    title: "Notícias",
    kicker: "Conteúdo e mercado",
    html: `<div class="news-list"><a class="news-row" href="https://promedhdistribuidora.com.br/desvendando-mitos-e-verdades-sobre-o-titulo-exemplo-do-post-3/" target="_blank" rel="noopener"><img src="assets/news-repelentes.jpg" alt=""><div><time>22 fev 2024</time><h2>Indústria teme falta de matéria-prima de repelentes</h2></div></a><a class="news-row" href="https://promedhdistribuidora.com.br/desvendando-mitos-e-verdades-sobre-o-titulo-exemplo-do-post-2/" target="_blank" rel="noopener"><img src="assets/news-medicamentos.jpg" alt=""><div><time>22 fev 2024</time><h2>Lista reúne 20 medicamentos com maior faturamento no país</h2></div></a></div>`
  },
  "promedh-na-midia": {
    title: "Promedh na mídia",
    kicker: "Relacionamento",
    html: `<div class="feature-grid"><div class="feature-copy"><h2>Presença, relacionamento e comunicação.</h2><p>Acompanhe os principais conteúdos e movimentos da Promedh em seus canais oficiais.</p></div><div class="info-card"><h2>Redes sociais</h2><p>Atualizações sobre o mercado, produtos e nosso dia a dia.</p><a class="text-action" href="pagina.html?pagina=noticias">Ver notícias →</a></div></div>`
  },
  "trabalhe-conosco": {
    title: "Trabalhe conosco",
    kicker: "Talentos",
    html: `<form class="inner-form"><label>Nome<input type="text" required></label><label>Telefone<input type="tel" required></label><label>Estado<select required><option value="">Selecione...</option><option>Sergipe</option><option>Alagoas</option></select></label><label>Cidade<input type="text" required></label><label>Email<input type="email" required></label><label class="wide">Currículo<input type="file" accept=".pdf,.doc,.docx" required></label><button class="submit-button wide" type="submit">Enviar currículo</button></form>`
  },
  "fale-conosco": {
    title: "Fale conosco",
    kicker: "Atendimento",
    html: `<form class="inner-form"><label>Nome<input type="text" required></label><label>Telefone<input type="tel"></label><label>Email<input type="email" required></label><label>Assunto<input type="text" required></label><label class="wide">Mensagem<textarea required></textarea></label><button class="submit-button wide" type="submit">Enviar mensagem</button></form>`
  },
  "seja-cliente": {
    title: "Seja cliente",
    kicker: "Parceria comercial",
    html: `<form class="inner-form"><label>Razão social<input type="text" required></label><label>CNPJ<input type="text" required></label><label>Responsável<input type="text" required></label><label>Telefone<input type="tel" required></label><label>Estado<select required><option>Sergipe</option><option>Alagoas</option></select></label><label>Cidade<input type="text" required></label><label class="wide">Como podemos ajudar?<textarea required></textarea></label><button class="submit-button wide" type="submit">Solicitar contato</button></form>`
  }
};

productCards.forEach(([name, text]) => {
  const slugName = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-").replace("rx", "farma-rx");
  const key = name === "Farma RX" ? "farma-rx" : name === "OTC" ? "otc" : slugName;
  pages[key] = {
    title: name,
    kicker: "Categoria de produtos",
    html: `<div class="feature-grid"><div class="feature-copy"><h2>${name}</h2><p>${text} Entre em contato com a Promedh para conhecer disponibilidade, condições comerciais e oportunidades de abastecimento.</p><a class="text-action" href="pagina.html?pagina=seja-cliente">Solicitar informações →</a></div><div class="feature-list"><div><span>01</span><strong>Atendimento comercial especializado</strong></div><div><span>02</span><strong>Portfólio alinhado ao mercado</strong></div><div><span>03</span><strong>Distribuição regional eficiente</strong></div></div></div>`
  };
});

const page = pages[slug] || pages.institucional;
document.title = `${page.title} | Promedh Distribuidora`;
document.getElementById("page-kicker").textContent = page.kicker;
document.getElementById("page-title").textContent = page.title;
document.getElementById("page-content").innerHTML = page.html;
