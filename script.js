/* ============ CONFIGURAÇÃO: edite aqui ============
   Campo vazio ("" ou []) não aparece no site: nenhum aviso de "a configurar" é mostrado ao visitante. */
const CONFIG = {
  clinic: "Manuela Queiroz Odontologia",
  dentist: "Dra. Manuela Queiroz",
  cro: "",                                  // ex.: "CRO-SP 12345"
  phone: "",                                // telefone exibido, ex.: "(11) 3333-4444"
  whatsapp: "",                             // 55 + DDD + número, só dígitos, ex.: "5511999998888"
  whatsappMessage: "Olá, Dra. Manuela! Gostaria de obter mais informações e agendar uma consulta.",
  address: "",                              // endereço completo; o mapa e a rota usam este texto
  hours: ["Seg a Sex: 08h às 18h", "Sáb: 08h às 12h"],

  // Google Maps Embed API. Sem chave, o mapa usa a incorporação pública do Google.
  // A chave fica visível no navegador: restrinja-a ao seu domínio e à "Maps Embed API" no Google Cloud.
  mapsApiKey: "",
  mapsPlaceholder: "Brasil",                // região mostrada enquanto o endereço está vazio

  instagram: "", facebook: "", youtube: "", // URLs completas
  aboutPhoto: "",                           // foto da Dra. Manuela, ex.: "assets/manuela.jpg"
  about: {
    intro: "A Dra. Manuela Queiroz acredita que um bom tratamento começa com uma boa conversa. Cada consulta tem tempo para ouvir, examinar com calma e explicar o que está acontecendo, em linguagem simples.",
    philosophy: "O objetivo é que você se sinta à vontade na cadeira e participe das decisões sobre o próprio sorriso, da limpeza de rotina aos tratamentos mais completos.",
    experience: "",
    qualifications: []                      // ex.: ["Especialista em Ortodontia"]
  },
  procedures: [
    { name: "Clareamento dental", desc: "Sorriso mais claro com técnica segura e acompanhamento.", more: "Antes de começar, é feita uma avaliação para verificar se o clareamento é indicado para você e cuidar de cáries ou sensibilidade." },
    { name: "Limpeza e prevenção", desc: "Cuidados regulares para manter gengivas e dentes saudáveis.", more: "A limpeza profissional remove a placa e o tártaro que a escova não alcança e ajuda a identificar problemas ainda no início." },
    { name: "Restaurações", desc: "Recuperação da forma e função do dente com resina de alta estética.", more: "Indicada para dentes com cárie, desgaste ou pequenas fraturas. A resina é escolhida na cor mais próxima do seu dente." },
    { name: "Tratamento de canal", desc: "Alívio da dor e preservação do seu dente natural.", more: "Remove a parte interna inflamada ou infeccionada do dente. É feito com anestesia local e evita, sempre que possível, a extração." },
    { name: "Implantes dentários", desc: "Reposição de dentes com planejamento digital e precisão.", more: "Um pino é fixado no osso e recebe uma coroa no lugar do dente perdido. O planejamento depende de exames de imagem." },
    { name: "Ortodontia", desc: "Alinhamento dos dentes com aparelhos fixos ou alinhadores.", more: "Além da estética, corrige a mordida e facilita a higiene. O tempo de tratamento varia de acordo com cada caso." },
    { name: "Estética dental", desc: "Harmonização do sorriso, como lentes e facetas.", more: "Ajusta forma, cor e proporção dos dentes. A avaliação define a opção que mais preserva a estrutura natural." }
  ],
  // type: "ba" (before, after) | "image" (src) | "video" (src, poster). A seção só aparece quando houver mídia.
  gallery: [],
  // Avaliações: backend próprio que consulte a Google Places API e devolva
  // { rating, count, url, reviews:[{author,date,text,stars}] }. A chave da Places API nunca vai no frontend.
  reviewsEndpoint: "",
  googleReviewsUrl: "",
  reviews: []                               // alternativa manual: apenas avaliações reais
};
/* ================================================== */

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const K = CONFIG, enc = encodeURIComponent;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const showSection = id => { $("#" + id).hidden = false; $$(`a[href="#${id}"]`).forEach(a => a.hidden = false); };

/* Dados gerais */
$$("[data-c]").forEach(e => e.textContent = K[e.dataset.c]);
$("#yr").textContent = new Date().getFullYear();
$("#cro").textContent = [K.dentist, K.cro].filter(Boolean).join(", ");
$("#hours").innerHTML = K.hours.map(esc).join("<br>");
$$("[data-tel]").forEach(a => { a.textContent = K.phone; a.href = "tel:" + K.phone.replace(/[^\d+]/g, ""); a.hidden = !K.phone; });
$("#telRow").hidden = !K.phone;
$("#social").innerHTML = [["Instagram", K.instagram], ["Facebook", K.facebook], ["YouTube", K.youtube]]
  .filter(s => s[1]).map(s => `<a href="${esc(s[1])}" target="_blank" rel="noopener">${s[0]}</a>`).join("");

/* Menu no celular */
const menuBtn = $("#menuBtn"), links = $("#links");
const setMenu = o => { links.classList.toggle("open", o); menuBtn.setAttribute("aria-expanded", o); menuBtn.textContent = o ? "Fechar" : "Menu"; };
menuBtn.onclick = () => setMenu(!links.classList.contains("open"));
links.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && links.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });

/* Vídeo do topo: respeita a preferência por menos movimento */
if (matchMedia("(prefers-reduced-motion: reduce)").matches) { const v = $("#heroVideo"); v.autoplay = false; v.pause(); }

/* Sobre */
const A = K.about;
if (K.aboutPhoto) $("#aboutPhoto").innerHTML = `<img src="${esc(K.aboutPhoto)}" alt="${esc(K.dentist)}" loading="lazy">`;
$("#aboutBody").innerHTML = [A.intro, A.philosophy, A.experience].filter(Boolean).map(t => `<p>${esc(t)}</p>`).join("")
  + (A.qualifications.length ? `<h3>Formação</h3><ul>${A.qualifications.map(q => `<li>${esc(q)}</li>`).join("")}</ul>` : "");

/* Procedimentos */
$("#procs").innerHTML = K.procedures.map(p => `<details class="proc"><summary><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p></summary>
<div class="proc-more"><p>${esc(p.more)}</p><a data-wa="${esc(`Olá, Dra. Manuela! Gostaria de saber mais sobre: ${p.name}.`)}" href="#">Perguntar sobre ${esc(p.name.toLowerCase())}</a></div></details>`).join("");

/* WhatsApp: data-wa pode trazer uma mensagem própria.
   Sem número configurado, o wa.me abre o WhatsApp com a mensagem pronta para escolher o contato. */
$$("[data-wa]").forEach(a => {
  a.href = `https://wa.me/${K.whatsapp.replace(/\D/g, "")}?text=${enc(a.dataset.wa || K.whatsappMessage)}`;
  a.target = "_blank"; a.rel = "noopener";
});

/* Janela de detalhes */
const dlg = $("#dlg"), dlgBody = $("#dlgBody");
const openDlg = h => { dlgBody.innerHTML = h; dlg.showModal(); };
$("#dlgClose").onclick = () => dlg.close();
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$("#privBtn").onclick = () => openDlg(`<h3>Política de privacidade</h3>
<p>Este site não tem formulários nem cadastro e não armazena seus dados.</p>
<p>O mapa e as fontes são carregados do Google, e os botões de contato abrem o WhatsApp. Esses serviços podem registrar dados de acesso conforme as próprias políticas.</p>`);

/* Resultados */
const zoom = (src, alt) => `<button class="zoom" type="button" data-z="${esc(src)}" aria-label="Ampliar: ${esc(alt)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></button>`;
const gallery = K.gallery.filter(g => g.type === "ba" ? g.before && g.after : g.src);
if (gallery.length) {
  $("#gal").innerHTML = gallery.map(g => {
    const media = g.type === "ba"
      ? `<div class="ba"><div>${zoom(g.before, "Antes")}<span>Antes</span></div><div>${zoom(g.after, "Depois")}<span>Depois</span></div></div>`
      : g.type === "video" ? `<video src="${esc(g.src)}" ${g.poster ? `poster="${esc(g.poster)}"` : ""} controls preload="none" playsinline></video>`
      : zoom(g.src, g.caption || "Foto do consultório");
    return `<figure>${media}${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`;
  }).join("");
  $$("[data-z]").forEach(b => b.onclick = () => openDlg(`<img src="${esc(b.dataset.z)}" alt="${esc(b.querySelector("img").alt)}">`));
  showSection("resultados");
}

/* Google Maps */
const place = K.address || K.mapsPlaceholder, mapZoom = K.address ? 16 : 4;
const mapSrc = K.mapsApiKey
  ? `https://www.google.com/maps/embed/v1/place?key=${enc(K.mapsApiKey)}&q=${enc(place)}&zoom=${mapZoom}&language=pt-BR`
  : `https://www.google.com/maps?q=${enc(place)}&z=${mapZoom}&hl=pt-BR&output=embed`;
$("#map").innerHTML = `<iframe src="${esc(mapSrc)}" title="Mapa com a localização do consultório" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
$("#addr").textContent = K.address || "Consulte pelo WhatsApp";
$("#route").href = `https://www.google.com/maps/dir/?api=1&destination=${enc(K.address)}`;
$("#route").hidden = !K.address;

/* Avaliações */
const stars = n => "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));
(async () => {
  let d = { url: K.googleReviewsUrl, reviews: K.reviews };
  if (K.reviewsEndpoint) {
    try { const r = await fetch(K.reviewsEndpoint); if (r.ok) d = await r.json(); }
    catch (e) { console.warn("Não foi possível carregar as avaliações.", e); }
  }
  const list = d.reviews || [];
  if (!list.length) return;
  $("#rate").innerHTML = d.rating ? `<b>${Number(d.rating).toFixed(1).replace(".", ",")}</b><div><div class="stars" role="img" aria-label="Nota ${esc(d.rating)} de 5">${stars(d.rating)}</div>${d.count ? `<small>${esc(d.count)} avaliações no Google</small>` : ""}</div>` : "";
  $("#car").innerHTML = list.map(r => `<article class="rev"><div class="stars" role="img" aria-label="${esc(r.stars)} de 5 estrelas">${stars(r.stars)}</div><p>${esc(r.text)}</p><strong>${esc(r.author)}</strong>${r.date ? `<small>${esc(r.date)}</small>` : ""}</article>`).join("");
  const url = d.url || K.googleReviewsUrl;
  $("#allRev").hidden = !url;
  if (url) $("#allRev").href = url;
  const slide = n => $("#car").scrollBy({ left: n * 340, behavior: "smooth" });
  $("#prev").onclick = () => slide(-1);
  $("#next").onclick = () => slide(1);
  showSection("avaliacoes");
})();

/* Dados estruturados para buscadores: só o que estiver preenchido */
const ld = document.createElement("script");
ld.type = "application/ld+json";
ld.textContent = JSON.stringify({
  "@context": "https://schema.org", "@type": "Dentist", name: K.clinic, url: $("link[rel=canonical]").href,
  ...(K.phone && { telephone: K.phone }), ...(K.address && { address: K.address })
});
document.head.append(ld);
