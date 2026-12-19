// Trilingual page (EN default, PT/ES selector, localStorage).
export const paginaHTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Japanese Home Cooking Notebook · ara1961</title>
<style>
:root{--acc:#38bdf8;--acc2:#f8fafc}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#38bdf833,transparent),radial-gradient(700px 420px at 0% 110%,#f8fafc26,transparent),#0b0f17;color:#e8edf5;min-height:100vh}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px) 6px}
h1{font-size:clamp(25px,4.4vw,42px);margin:0;letter-spacing:-.02em}h1 .num{color:var(--acc)}
.sub{color:#9fb0c7;margin:6px 0 0;font-size:clamp(14px,2vw,17px)}
.langs{display:flex;gap:6px;background:#141d2d;border:1px solid #26344c;border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#9fb0c7;padding:7px 15px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:var(--acc);color:#0b0f17}
main{padding:18px clamp(16px,4vw,44px) 34px;max-width:1180px;margin:0 auto}
.card{background:linear-gradient(160deg,#16202f,#101826);border:1px solid #26344c;border-radius:22px;padding:22px;box-shadow:0 18px 44px #0008}
.hero svg{max-width:100%;height:auto}.hero p{color:var(--acc);font-weight:700;margin:8px 0 0;font-size:17px}
.form{display:grid;gap:14px}
label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:700;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em}
input,select{background:#0d1420;border:1px solid #2b3c58;color:#e8edf5;border-radius:13px;padding:12px 13px;font-size:16px;width:100%}
.actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:18px}
button.go{background:var(--acc);color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:800;cursor:pointer}
button.ghost{background:transparent;color:var(--acc);border:1.5px solid var(--acc);border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer}
.note{margin-top:16px;background:#38bdf814;border:1px solid #38bdf855;border-radius:14px;padding:12px 15px;color:#d7e1ef;font-size:14px}
h2{margin:0 0 14px;font-size:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px}
.stat{background:#0d1420;border:1px solid #26344c;border-radius:16px;padding:14px}.stat b{display:block;font-size:26px;color:var(--acc);word-break:break-word}
.stat span{font-size:12px;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.warn{grid-column:1/-1;background:#2a1a12;border:1px solid #b4530955;border-radius:14px;padding:12px 15px;color:#fcd9b8}
footer{padding:0 clamp(16px,4vw,44px) 26px;color:#7286a0;font-size:13px;text-align:center}
.wrap{display:grid;grid-template-columns:1fr;gap:18px}.hero{text-align:center}.form{grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}.form label{background:#0d1626;border:2px solid var(--acc);border-radius:16px;padding:14px}.form label:nth-child(2n){border-color:#f59e0b}.form label:nth-child(3n){border-color:#4ade80}
</style></head><body>
<header><div><h1><span class="num">ara1961</span> <span id="t-title"></span></h1><p class="sub" id="t-subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main><div class="wrap">
<section class="card hero"><svg viewBox="0 0 340 240" width="340" height="240" role="img" aria-label="bento box grid"><rect x="30" y="26" width="280" height="188" rx="20" fill="#0d1626" stroke="#38bdf8" stroke-width="5"/><rect x="46" y="42" width="128" height="86" rx="12" fill="#12233a" stroke="#38bdf8" stroke-width="2"/><g fill="#f8fafc"><circle cx="74" cy="68" r="9"/><circle cx="102" cy="60" r="9"/><circle cx="130" cy="68" r="9"/><circle cx="88" cy="92" r="9"/><circle cx="116" cy="92" r="9"/><circle cx="146" cy="92" r="8"/></g><rect x="186" y="42" width="108" height="86" rx="12" fill="#12233a" stroke="#f59e0b" stroke-width="2"/><circle cx="240" cy="85" r="26" fill="#f59e0b" opacity="0.9"/><circle cx="240" cy="85" r="12" fill="#fde68a"/><rect x="46" y="140" width="76" height="58" rx="12" fill="#12233a" stroke="#4ade80" stroke-width="2"/><g fill="#4ade80"><rect x="58" y="152" width="52" height="9" rx="4"/><rect x="58" y="168" width="52" height="9" rx="4"/><rect x="58" y="184" width="40" height="9" rx="4"/></g><rect x="134" y="140" width="76" height="58" rx="12" fill="#12233a" stroke="#f472b6" stroke-width="2"/><g fill="#f472b6"><circle cx="156" cy="160" r="9"/><circle cx="182" cy="172" r="9"/><circle cx="196" cy="156" r="7"/></g><rect x="222" y="140" width="72" height="58" rx="12" fill="#12233a" stroke="#38bdf8" stroke-width="2"/><path d="M238 184 q20-34 40 0" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/></svg><div><p id="t-hero"></p><div class="note" id="t-note"></div></div></section>
<section class="card"><form class="form" id="form"></form>
<div class="actions"><button class="go" id="run"></button><button class="ghost" id="demo"></button></div></section>
</div>
<section class="card" style="margin-top:22px"><h2 id="t-result"></h2><div class="grid" id="out"></div></section>
</main><footer id="t-footer"></footer>
<script>
var I18N={"en": {"title": "Japanese Home Cooking Notebook", "subtitle": "Dashi, rice and home dishes, compartment by compartment", "hero": "A bento box: rice, egg, greens and pickles in their places", "run": "Open the bento", "demo": "Load demo", "result": "Dish notebook", "note": "Home-style starting quantities; adjust water and seasoning to your pot.", "footer": "Local and private · 127.0.0.1 only · zero dependencies", "f_dish": "Dish", "f_servings": "Servings", "f_dashi": "Dashi type", "opt_miso_soup": "Miso soup", "opt_oyakodon": "Oyakodon", "opt_nikujaga": "Nikujaga", "opt_tonkatsu": "Tonkatsu", "opt_curry_rice": "Curry rice", "opt_tamagoyaki": "Tamagoyaki", "opt_awase": "Awase (kombu + bonito)", "opt_kombu": "Kombu", "opt_shiitake": "Shiitake", "opt_instant": "Instant granules", "r_dish": "Dish", "r_servings": "Servings", "r_rice_dry_g": "Rice dry (g)", "r_rice_water_ml": "Rice water (ml)", "r_dashi_ml": "Dashi (ml)", "r_soy_ml": "Soy sauce (ml)", "r_mirin_ml": "Mirin (ml)", "r_sugar_g": "Sugar (g)", "r_miso_g": "Miso (g)", "r_protein_g": "Protein (g)", "r_vegetables_g": "Vegetables (g)", "r_cook_min": "Cooking (min)", "r_warnings": "Technique notes", "w_miso_no_boil": "Dissolve miso off the boil; boiling dulls its aroma.", "w_egg_gentle": "Pour egg in two additions and keep it just set, still glossy.", "w_simmer_gentle": "Simmer gently with a drop lid so potatoes keep their shape.", "w_oil_temp": "Fry tonkatsu around 170 °C and rest before slicing.", "w_curry_rest": "Let curry rest 10 minutes; it thickens and rounds out.", "w_egg_low_heat": "Tamagoyaki wants low heat and thin layers, rolled patiently.", "w_dashi_no_boil": "Warm kombu slowly and remove before a rolling boil.", "w_instant_salt": "Instant dashi is salty: hold back some soy sauce."}, "pt": {"title": "Japanese Home Cooking Notebook", "subtitle": "Dashi, arroz e pratos caseiros, compartimento a compartimento", "hero": "Uma caixa bentô: arroz, ovo, verdes e conservas em seus lugares", "run": "Abrir o bentô", "demo": "Carregar demo", "result": "Caderno do prato", "note": "Quantidades caseiras de partida; ajuste água e tempero à sua panela.", "footer": "Local e privado · só 127.0.0.1 · zero dependências", "f_dish": "Prato", "f_servings": "Porções", "f_dashi": "Tipo de dashi", "opt_miso_soup": "Sopa de missô", "opt_oyakodon": "Oyakodon", "opt_nikujaga": "Nikujaga", "opt_tonkatsu": "Tonkatsu", "opt_curry_rice": "Arroz com curry", "opt_tamagoyaki": "Tamagoyaki", "opt_awase": "Awase (kombu + bonito)", "opt_kombu": "Kombu", "opt_shiitake": "Shiitake", "opt_instant": "Granulado instantâneo", "r_dish": "Prato", "r_servings": "Porções", "r_rice_dry_g": "Arroz cru (g)", "r_rice_water_ml": "Água do arroz (ml)", "r_dashi_ml": "Dashi (ml)", "r_soy_ml": "Shoyu (ml)", "r_mirin_ml": "Mirin (ml)", "r_sugar_g": "Açúcar (g)", "r_miso_g": "Missô (g)", "r_protein_g": "Proteína (g)", "r_vegetables_g": "Vegetais (g)", "r_cook_min": "Preparo (min)", "r_warnings": "Notas de técnica", "w_miso_no_boil": "Dissolva o missô fora da fervura; ferver apaga o aroma.", "w_egg_gentle": "Adicione o ovo em duas vezes e mantenha apenas firme, ainda brilhante.", "w_simmer_gentle": "Cozinhe em fogo baixo com tampa para as batatas manterem a forma.", "w_oil_temp": "Frite o tonkatsu a cerca de 170 °C e descanse antes de fatiar.", "w_curry_rest": "Deixe o curry descansar 10 minutos; ele encorpa e arredonda.", "w_egg_low_heat": "Tamagoyaki pede fogo baixo e camadas finas, enroladas com paciência.", "w_dashi_no_boil": "Aqueça o kombu devagar e retire antes da fervura forte.", "w_instant_salt": "Dashi instantâneo é salgado: segure um pouco do shoyu."}, "es": {"title": "Japanese Home Cooking Notebook", "subtitle": "Dashi, arroz y platos caseros, compartimento a compartimento", "hero": "Una caja bentô: arroz, huevo, verdes y encurtidos en su sitio", "run": "Abrir el bentô", "demo": "Cargar demo", "result": "Cuaderno del plato", "note": "Cantidades caseras de partida; ajusta agua y sazón a tu olla.", "footer": "Local y privado · solo 127.0.0.1 · cero dependencias", "f_dish": "Plato", "f_servings": "Porciones", "f_dashi": "Tipo de dashi", "opt_miso_soup": "Sopa de miso", "opt_oyakodon": "Oyakodon", "opt_nikujaga": "Nikujaga", "opt_tonkatsu": "Tonkatsu", "opt_curry_rice": "Arroz con curry", "opt_tamagoyaki": "Tamagoyaki", "opt_awase": "Awase (kombu + bonito)", "opt_kombu": "Kombu", "opt_shiitake": "Shiitake", "opt_instant": "Granulado instantáneo", "r_dish": "Plato", "r_servings": "Porciones", "r_rice_dry_g": "Arroz crudo (g)", "r_rice_water_ml": "Agua del arroz (ml)", "r_dashi_ml": "Dashi (ml)", "r_soy_ml": "Salsa de soja (ml)", "r_mirin_ml": "Mirin (ml)", "r_sugar_g": "Azúcar (g)", "r_miso_g": "Miso (g)", "r_protein_g": "Proteína (g)", "r_vegetables_g": "Verduras (g)", "r_cook_min": "Preparación (min)", "r_warnings": "Notas de técnica", "w_miso_no_boil": "Disuelve el miso fuera del hervor; hervir apaga su aroma.", "w_egg_gentle": "Añade el huevo en dos veces y déjalo justo cuajado, aún brillante.", "w_simmer_gentle": "Cuece a fuego lento con tapa para que las patatas mantengan su forma.", "w_oil_temp": "Fríe el tonkatsu a unos 170 °C y déjalo reposar antes de cortar.", "w_curry_rest": "Deja reposar el curry 10 minutos; espesa y se redondea.", "w_egg_low_heat": "El tamagoyaki pide fuego bajo y capas finas, enrolladas con paciencia.", "w_dashi_no_boil": "Calienta el kombu despacio y retíralo antes del hervor fuerte.", "w_instant_salt": "El dashi instantáneo es salado: reserva un poco de salsa de soja."}};
var FIELDS=[{"id": "dish", "type": "select", "options": ["miso_soup", "oyakodon", "nikujaga", "tonkatsu", "curry_rice", "tamagoyaki"], "default": "oyakodon"}, {"id": "servings", "type": "number", "options": null, "default": 4}, {"id": "dashi", "type": "select", "options": ["awase", "kombu", "shiitake", "instant"], "default": "awase"}];
var lang=localStorage.getItem("ara1961-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function buildForm(){
  var f=document.getElementById("form");f.innerHTML="";
  FIELDS.forEach(function(fd){
    var lab=document.createElement("label");lab.textContent=t("f_"+fd.id);
    var inp;
    if(fd.type==="select"){inp=document.createElement("select");
      fd.options.forEach(function(o){var op=document.createElement("option");op.value=o;op.textContent=t("opt_"+o);inp.appendChild(op);});
    }else{inp=document.createElement("input");inp.type="number";inp.step="any";}
    inp.id="in-"+fd.id;inp.value=fd.default;lab.appendChild(inp);f.appendChild(lab);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  ["title","subtitle","hero","note","result","footer"].forEach(function(k){
    document.getElementById("t-"+k).textContent=t(k);});
  document.getElementById("run").textContent=t("run");
  document.getElementById("demo").textContent=t("demo");
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on",b.dataset.lang===lang);});
  var vals={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);if(el)vals[fd.id]=el.value;});
  buildForm();
  FIELDS.forEach(function(fd){if(vals[fd.id]!==undefined)document.getElementById("in-"+fd.id).value=vals[fd.id];});
}
function fmt(v){
  if(Array.isArray(v))return v.map(function(x){return t("w_"+x)!==("w_"+x)?t("w_"+x):x;}).join(" ");
  if(v&&typeof v==="object")return Object.keys(v).map(function(k){return k.replace(/_/g," ")+": "+v[k];}).join(" · ");
  return String(v);
}
function render(data){
  var out=document.getElementById("out");out.innerHTML="";
  Object.keys(data).forEach(function(k){
    if(k==="warnings"&&(!data[k]||!data[k].length))return;
    var d=document.createElement("div");
    if(k==="warnings"){d.className="warn";d.textContent=t("r_warnings")+": "+fmt(data[k]);}
    else{d.className="stat";var b=document.createElement("b");b.textContent=fmt(data[k]);
      var s=document.createElement("span");s.textContent=t("r_"+k)!==("r_"+k)?t("r_"+k):k.replace(/_/g," ");
      d.appendChild(b);d.appendChild(s);}
    out.appendChild(d);
  });
}
function payload(){
  var p={};FIELDS.forEach(function(fd){var v=document.getElementById("in-"+fd.id).value;
    p[fd.id]=fd.type==="select"?v:Number(v);});return p;
}
document.getElementById("run").addEventListener("click",function(){
  fetch("/api/bento",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
    .then(function(r){return r.json();}).then(render);
});
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(render);
});
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click",function(){lang=b.dataset.lang;
    localStorage.setItem("ara1961-lang",lang);applyLang();});
});
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(render);
</script></body></html>
`;
