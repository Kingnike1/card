const products = {
  blue: {
    title: "Nike Zoom Structure 22",
    colorName: "Azul elétrico",
    image: "1.png",
    alt: "Tênis Nike azul",
    background: "radial-gradient(circle at 18% 12%, #33d6ff 0%, #0c1f3f 56%)",
    accent: "#23c7ff",
    description:
      "Perfil esportivo com pegada urbana, feito para quem quer conforto no treino e presença no look.",
    specs: [
      ["Cabedal", "Mesh respirável e leve"],
      ["Solado", "Borracha antiderrapante com reforço no arco"],
      ["Categoria", "Running / Lifestyle"],
    ],
  },
  purple: {
    title: "Nike Zoom Structure 22",
    colorName: "Roxo cósmico",
    image: "2.png",
    alt: "Tênis Nike roxo",
    background: "radial-gradient(circle at 18% 12%, #8d63ff 0%, #1c103b 56%)",
    accent: "#8e69ff",
    description:
      "Combinação ousada de tons vibrantes para quem curte visual futurista sem abrir mão de performance.",
    specs: [
      ["Cabedal", "Mesh ventilado com suporte lateral"],
      ["Solado", "Tração estável para corrida e treino"],
      ["Categoria", "Running / Streetwear"],
    ],
  },
  red: {
    title: "Air Jordan 1 Mid",
    colorName: "Vermelho clássico",
    image: "3.png",
    alt: "Tênis Nike vermelho",
    background: "radial-gradient(circle at 18% 12%, #ff6a6a 0%, #3d0f18 56%)",
    accent: "#ff6060",
    description:
      "Silhueta lendária com identidade forte: estilo retrô, conforto moderno e atitude em cada passo.",
    specs: [
      ["Cabedal", "Couro premium com acabamento texturizado"],
      ["Solado", "Borracha resistente de alta aderência"],
      ["Categoria", "Lifestyle / Basquete"],
    ],
  },
  green: {
    title: "Nike Mercurial Vapor",
    colorName: "Verde neon",
    image: "4.png",
    alt: "Tênis Nike verde",
    background: "radial-gradient(circle at 18% 12%, #71ff71 0%, #102e16 56%)",
    accent: "#69f069",
    description:
      "Leveza e velocidade em um design agressivo, inspirado em movimentos rápidos e precisão total.",
    specs: [
      ["Cabedal", "Sintético texturizado para melhor controle"],
      ["Solado", "Borracha ideal para superfícies lisas"],
      ["Categoria", "Futsal / Performance"],
    ],
  },
};

const content = document.getElementById("content");
const chips = document.querySelectorAll(".chip");
const root = document.documentElement;

function setActiveChip(key) {
  chips.forEach((chip) => chip.classList.toggle("active", chip.dataset.color === key));
}

function renderHome() {
  document.body.style.background =
    "radial-gradient(circle at 10% 10%, #24324f 0%, #0e1320 55%)";
  root.style.setProperty("--accent", "#00d4ff");
  setActiveChip("home");

  content.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <span class="tag"><i class="fa-solid fa-bolt"></i> DROP EXCLUSIVO</span>
        <h1>Seu próximo par está aqui.</h1>
        <p>
          A coleção Neon da Nike Virtual mistura desempenho, conforto e estilo com um visual que chama atenção de longe.
          Escolha a cor que combina com você e mergulhe no detalhe de cada modelo.
        </p>
        <ul class="hero-list">
          <li>⚡ Modelos com visual premium e moderno</li>
          <li>🚀 Pensados para treino e uso diário</li>
          <li>🔥 Edição com cores vibrantes e personalidade</li>
        </ul>
        <button class="cta" data-color="red">Ver destaque da semana</button>
      </div>
      <div class="image-frame">
        <img src="3.png" alt="Tênis Nike em destaque" />
      </div>
    </section>
  `;

  const cta = content.querySelector(".cta");
  cta?.addEventListener("click", () => renderProduct("red"));
}

function renderProduct(key) {
  const product = products[key];
  if (!product) return;

  document.body.style.background = product.background;
  root.style.setProperty("--accent", product.accent);
  setActiveChip(key);

  const specsHtml = product.specs
    .map(([label, value]) => `<li><strong>${label}:</strong> ${value}</li>`)
    .join("");

  content.innerHTML = `
    <section class="product">
      <div class="product-copy">
        <span class="tag"><i class="fa-solid fa-shoe-prints"></i> ${product.colorName}</span>
        <h2>${product.title}</h2>
        <p>${product.description}</p>
        <ul class="specs">${specsHtml}</ul>
        <p class="price">R$ 399,90</p>
        <br />
        <button class="back" data-action="home"><i class="fa-solid fa-arrow-left"></i> Voltar para Home</button>
      </div>
      <div class="image-frame">
        <img src="${product.image}" alt="${product.alt}" />
      </div>
    </section>
  `;

  const back = content.querySelector(".back");
  back?.addEventListener("click", renderHome);
}

function loadBlue() {
  renderProduct("blue");
}

function loadPurple() {
  renderProduct("purple");
}

function loadRed() {
  renderProduct("red");
}

function loadGreen() {
  renderProduct("green");
}

function loadHome() {
  renderHome();
}

document.querySelector(".menu").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-color]");
  if (!button) return;

  const { color } = button.dataset;
  if (color === "home") {
    renderHome();
    return;
  }

  renderProduct(color);
});

document.querySelector(".logo").addEventListener("click", (event) => {
  event.preventDefault();
  renderHome();
});

renderHome();
