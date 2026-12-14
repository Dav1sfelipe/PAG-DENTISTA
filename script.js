/* ============ CONFIGURAÇÃO — edite aqui ============ */
const CONFIG = {
  clinic: "Consultório Dr. Fulano",
  dentist: "Dr. Fulano",
  phone: "(00) 0000-0000",                  // telefone exibido
  whatsapp: "5500000000000",                // 55 + DDD + número, só dígitos (wa.me/55DDDNÚMERO)
  whatsappMessage: "Olá, Dr. Fulano! Gostaria de obter mais informações e agendar uma consulta.",
  address: "Rua Exemplo, 123, Bairro, Cidade, UF", // endereço completo
  lat: null, lng: null,                     // coordenadas (ex.: -23.5505, -46.6333)
  mapsEmbedUrl: "",                         // URL do Maps Embed API (chave restrita ao seu domínio)
  hours: ["Seg a Sex: 08h às 18h", "Sáb: 08h às 12h"],
  instagram: "", facebook: "", youtube: "", // URLs completas; vazio = ícone oculto
  privacyText: "Coletamos apenas os dados necessários para contato e agendamento e não os compartilhamos com terceiros. Substitua este texto pela política de privacidade completa do consultório.",
  aboutPhoto: "",                           // URL da foto do Dr. Fulano
  about: { intro: "", qualifications: [], philosophy: "", experience: "" },
  procedures: [ // 'media' é opcional: preencha com URL de foto/vídeo e a caixa aparece no card
    { name: "Clareamento dental", desc: "Sorriso mais claro com técnica segura e acompanhamento.", media: "", type: "image" },
    { name: "Limpeza e prevenção", desc: "Cuidados regulares para manter gengivas e dentes saudáveis.", media: "", type: "image" },
    { name: "Restaurações", desc: "Recuperação da forma e função do dente com resina de alta estética.", media: "", type: "image" },
    { name: "Tratamento de canal", desc: "Alívio da dor e preservação do seu dente natural.", media: "", type: "image" },
    { name: "Implantes dentários", desc: "Reposição de dentes com planejamento digital e precisão.", media: "", type: "image" },
    { name: "Ortodontia", desc: "Alinhamento dos dentes com aparelhos fixos ou alinhadores.", media: "", type: "image" },
    { name: "Estética dental", desc: "Harmonização do sorriso, como lentes e facetas.", media: "", type: "image" },
    { name: "Outros procedimentos", desc: "Fale com a clínica para saber mais sobre outros tratamentos.", media: "", type: "image" }
  ],
  // type: "ba" (antes/depois: before, after) | "image" (src) | "video" (src, poster)
  gallery: [
    { type: "ba", before: "", after: "", caption: "" },
    { type: "video", src: "", poster: "", caption: "" }
  ],
  // Avaliações: use um endpoint SEU (backend) que chame a Google Places API com a chave privada
  // e devolva { rating, count, url, reviews:[{author,date,text,stars}] }. Nunca coloque a chave no frontend.
  reviewsEndpoint: "",
  googleReviewsUrl: "",                     // link do perfil no Google (ex.: https://g.page/r/.../review)
  reviews: []                               // alternativa manual: só avaliações reais, conforme política do Google
};
/* ===================================================== */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const todo=t=>`<span class="todo">${esc(t)}</span>`;
const ph=t=>`<div class="ph">${esc(t)}</div>`;
const K=CONFIG;
$$("[data-c]").forEach(e=>e.textContent=K[e.dataset.c]);
$("#yr").textContent=new Date().getFullYear();
document.title=K.clinic+" | Odontologia com carinho e tecnologia";
const waUrl=(m)=>`https://wa.me/${K.whatsapp.replace(/\D/g,"")}?text=${encodeURIComponent(m||K.whatsappMessage)}`;
$$("[data-wa]").forEach(a=>a.href=waUrl());
$("#fTel").textContent=K.phone;$("#fTel").href="tel:"+K.phone.replace(/[^\d+]/g,"");
$("#fAddr").textContent=K.address;$("#fHours").innerHTML=K.hours.map(esc).join("<br>");
$("#addr").textContent=K.address;$("#hours").innerHTML=K.hours.map(esc).join("<br>");
$("#menuBtn").onclick=e=>{const o=$("#links").classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",o)};
$$("#links a").forEach(a=>a.addEventListener("click",()=>$("#links").classList.remove("open")));

/* about photo */
$("#aboutPhoto").innerHTML=K.aboutPhoto?`<img src="${esc(K.aboutPhoto)}" alt="${esc(K.dentist)}" loading="lazy">`:ph("Fotografia do Dr. Fulano");
const A=K.about;
$("#aboutBody").innerHTML=`
<div class="card glass"><h3>Apresentação</h3><p>${A.intro?esc(A.intro):todo("Apresentação profissional: edite CONFIG.about.intro")}</p></div>
<div class="card glass"><h3>Especializações e qualificações</h3>${A.qualifications.length?`<ul>${A.qualifications.map(q=>`<li>${esc(q)}</li>`).join("")}</ul>`:`<p>${todo("Lista de especializações: edite CONFIG.about.qualifications")}</p>`}</div>
<div class="card glass"><h3>Filosofia de atendimento</h3><p>${A.philosophy?esc(A.philosophy):todo("Edite CONFIG.about.philosophy")}</p></div>
<div class="card glass"><h3>Experiência profissional</h3><p>${A.experience?esc(A.experience):todo("Edite CONFIG.about.experience")}</p></div>`;

/* procedures */
const mediaHtml=(src,type,label,poster)=>!src?ph(label):type==="video"?`<video src="${esc(src)}" ${poster?`poster="${esc(poster)}"`:""} controls preload="none" playsinline></video>`:`<img src="${esc(src)}" alt="${esc(label)}" loading="lazy">`;
$("#procGrid").innerHTML=K.procedures.map((p,i)=>`<article class="proc glass">${p.media?`<div class="media">${mediaHtml(p.media,p.type,"Foto ou vídeo de "+p.name)}</div>`:""}<div class="t"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><button class="btn ghost sm" data-p="${i}">Saiba mais</button></div></article>`).join("");
const dlg=$("#dlg"),body=$("#dlgBody");
const open=h=>{body.innerHTML=`<button class="btn ghost sm x" id="xb" aria-label="Fechar">Fechar</button>${h}`;$("#xb").onclick=()=>dlg.close();dlg.showModal()};
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener("close",()=>body.querySelectorAll("video").forEach(v=>v.pause()));
$$("[data-p]").forEach(b=>b.onclick=()=>{const p=K.procedures[b.dataset.p];
 open(`<h3>${esc(p.name)}</h3><p style="margin:.7rem 0 1.2rem;color:var(--soft)">${esc(p.desc)}</p><a class="btn main" target="_blank" rel="noopener" href="${waUrl("Olá, Dr. Fulano! Gostaria de saber mais sobre: "+p.name+".")}">Falar sobre ${esc(p.name)}</a>`)}); 
$("#privBtn").onclick=e=>{e.preventDefault();open(`<h3>Política de privacidade</h3><p style="margin-top:.8rem;color:var(--soft)">${esc(K.privacyText)}</p>`)};

/* gallery */
const zoomImg=(src,alt,cap)=>src?`<button class="zoom" data-z="${esc(src)}" data-a="${esc(alt)}" aria-label="Ampliar: ${esc(alt)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></button>`:ph("Adicionar imagem");
$("#gal").innerHTML=K.gallery.map(g=>{
 if(g.type==="ba")return `<div class="gi glass"><div class="ba"><figure><figcaption>Antes</figcaption><div class="media">${zoomImg(g.before,"Antes")}</div></figure><figure><figcaption>Depois</figcaption><div class="media">${zoomImg(g.after,"Depois")}</div></figure></div>${g.caption?`<p class="cap">${esc(g.caption)}</p>`:""}</div>`;
 if(g.type==="video")return `<div class="gi v glass"><div class="media">${g.src?mediaHtml(g.src,"video","",g.poster):ph("Adicionar vídeo do procedimento")}</div>${g.caption?`<p class="cap">${esc(g.caption)}</p>`:""}</div>`;
 return `<div class="gi glass"><div class="media">${zoomImg(g.src,g.caption||"Foto")}</div></div>`}).join("");
$$("[data-z]").forEach(b=>b.onclick=()=>open(`<img src="${esc(b.dataset.z)}" alt="${esc(b.dataset.a)}">`));

/* map */
const enc=encodeURIComponent, hasGeo=K.lat!=null&&K.lng!=null;
const dest=hasGeo?`${K.lat},${K.lng}`:K.address;
const placeUrl=`https://www.google.com/maps/search/?api=1&query=${enc(dest)}`;
const dirUrl=(o)=>`https://www.google.com/maps/dir/?api=1&destination=${enc(dest)}${o?`&origin=${enc(o)}`:""}&travelmode=driving`;
$("#route").href=dirUrl();$("#openMaps").href=placeUrl;
$("#map").innerHTML=K.mapsEmbedUrl?`<iframe src="${esc(K.mapsEmbedUrl)}" title="Mapa com a localização do consultório" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`
 :`<div class="ph"><div><b>Mapa a configurar</b><br>Cole em CONFIG.mapsEmbedUrl a URL do Google Maps Embed API.<br><br><a class="btn main sm" href="${placeUrl}" target="_blank" rel="noopener">Ver no Google Maps</a></div></div>`;
$("#geoBtn").onclick=()=>{const m=$("#geoMsg");
 if(!navigator.geolocation){m.textContent="Seu navegador não oferece geolocalização. Use o botão Como chegar.";return}
 m.textContent="Aguardando sua autorização…";
 navigator.geolocation.getCurrentPosition(p=>{m.textContent="Abrindo a rota…";window.open(dirUrl(`${p.coords.latitude},${p.coords.longitude}`),"_blank","noopener")},
 ()=>{m.textContent="Sem permissão de localização. Use o botão Como chegar para digitar sua origem."},{timeout:10000})};

/* social */
const soc=[["Instagram",K.instagram],["Facebook",K.facebook],["YouTube",K.youtube]].filter(s=>s[1]);
$("#social").innerHTML=soc.length?soc.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${s[0]}</a>`).join(""):`<p>${todo("Adicione as redes em CONFIG")}</p>`;

/* reviews */
const stars=n=>"★".repeat(Math.round(n))+"☆".repeat(5-Math.round(n));
async function reviews(){
 let d={rating:null,count:null,url:K.googleReviewsUrl,reviews:K.reviews};
 if(K.reviewsEndpoint){try{const r=await fetch(K.reviewsEndpoint);if(r.ok)d=await r.json()}catch(e){}}
 const list=d.reviews||[];
 $("#rate").innerHTML=d.rating?`<b>${Number(d.rating).toFixed(1).replace(".",",")}</b><div><div class="stars" aria-label="Nota ${d.rating} de 5">${stars(d.rating)}</div><small>${esc(d.count)} avaliações no Google</small></div>`:`<p class="todo">Nota média e quantidade de avaliações aparecem aqui após conectar a Google Places API.</p>`;
 $("#car").innerHTML=list.length?list.map(r=>`<article class="rev glass"><div class="stars" aria-label="${r.stars} estrelas">${stars(r.stars)}</div><p>${esc(r.text)}</p><strong>${esc(r.author)}</strong>${r.date?`<br><small>${esc(r.date)}</small>`:""}</article>`).join(""):`<div class="empty glass">Ainda não há avaliações conectadas. Configure <code>CONFIG.reviewsEndpoint</code> (seu backend com a Places API) para exibir os comentários reais.</div>`;
 const u=d.url||K.googleReviewsUrl||`https://www.google.com/maps/search/?api=1&query=${enc(K.clinic+" "+K.address)}`;
 $("#allRev").href=u;
}
reviews();
const sc=d=>$("#car").scrollBy({left:d*340,behavior:"smooth"});
$("#prev").onclick=()=>sc(-1);$("#next").onclick=()=>sc(1);

/* SEO */
$("#ld").textContent=JSON.stringify({"@context":"https://schema.org","@type":"Dentist",name:K.clinic,telephone:K.phone,address:K.address,...(hasGeo&&{geo:{"@type":"GeoCoordinates",latitude:K.lat,longitude:K.lng}})});

const ready=()=>document.body.classList.add("ready");
ready();
