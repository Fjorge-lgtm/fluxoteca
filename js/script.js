// Para incluir um e-book: copie um bloco e coloque a capa em img/
const EBOOKS = [
  { titulo: "Pele depois dos 40", capa: "img/ebook01.png", descricao: "", preco: "R$ 27,80", link: "https://pay.kiwify.com.br/aThKyxV" },
  { titulo: "Emagreca usando aveia", capa: "img/ebook02.png", descricao: "", preco: "R$ 27,80", link: "https://pay.kiwify.com.br/CL10ihv" },

];

const $ = (id) => document.getElementById(id);

$("burger").addEventListener("click", () => {
  const aberto = $("menu").classList.toggle("is-open");
  $("burger").setAttribute("aria-expanded", aberto);
});
$("menu").addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    $("menu").classList.remove("is-open");
    $("burger").setAttribute("aria-expanded", "false");
  }
});

const lista = $("ebooks");
if (lista) {
  EBOOKS.forEach(({ titulo, capa, descricao, preco, link }) => {
    const item = document.createElement("article");
    item.className = "card book";
    const msg = encodeURIComponent(`Olá! Tenho interesse no e-book "${titulo}".`);
    item.innerHTML = `<img src="${capa}" alt="Capa do e-book ${titulo}">
      <h3>${titulo}</h3>
      ${descricao ? `<p>${descricao}</p>` : ""}
      ${preco ? `<p><strong>${preco}</strong></p>` : ""}
      <a class="btn" href="${link || `https://wa.me/5562996170120?text=${msg}`}">${link ? "Comprar agora" : "Quero este e-book"}</a>`;
    lista.appendChild(item);
  });
}

$("form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const msg = `Olá! Sou ${d.get("nome")} (${d.get("email")}).\n${d.get("mensagem")}`;
  window.open("https://wa.me/5562996170120?text=" + encodeURIComponent(msg), "_blank", "noopener");
});

$("copiar").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("pix").textContent);
    $("copiar").textContent = "Chave copiada";
  } catch {
    $("copiar").textContent = "Selecione e copie a chave";
  }
});

$("ano").textContent = new Date().getFullYear();
