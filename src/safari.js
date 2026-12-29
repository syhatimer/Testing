// Habillage façon Safari : teinte selon le site, personnalisation, favoris.
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const root = document.documentElement;
const NAMES = { settings: "Barre latérale", ext: "Extensions", back: "Précédent", fwd: "Suivant", reload: "Recharger",
  home: "Accueil", fav: "Ajouter aux favoris", zout: "Zoom −", zin: "Zoom +", print: "Imprimer",
  dup: "Dupliquer l’onglet", reopen: "Rouvrir l’onglet", share: "Copier le lien", new: "Nouvel onglet" };
const prefs = Object.assign({ off: ["home", "zout", "zin", "print", "dup", "reopen"], order: Object.keys(NAMES),
  tint: true, lights: true, autohide: false, radius: 999, strength: 100 }, load("prefs", {}));
let favs = load("favs", []);
const closed = [], zooms = {};
const current = () => shown(tabs.get(active)?.url);

const zoom = (d) => { zooms[active] = Math.min(3, Math.max(0.5, (zooms[active] ?? 1) + d)); invoke("zoom", { id: active, factor: zooms[active] }); };
const reopen = () => closed.length && openTab(closed.pop());
const toggleFav = () => {
  const url = current(); if (!/^https?:/.test(url)) return;
  favs = favs.some((f) => f.url === url) ? favs.filter((f) => f.url !== url) : [...favs, { url, title: tabs.get(active).title }];
  store("favs", favs); panel();
};
const extra = { home: ["⌂", () => invoke("navigate", { id: active, input: settings.home === "about:new" ? "https://duckduckgo.com" : settings.home })],
  fav: ["☆", toggleFav], zout: ["−", () => zoom(-0.1)], zin: ["＋", () => zoom(0.1)], print: ["⎙", () => nav("print")],
  dup: ["⧉", () => openTab(current())], reopen: ["↺", reopen] };
for (const [id, [icon, run]] of Object.entries(extra)) {
  const b = Object.assign(document.createElement("button"), { id, className: "icon", textContent: icon, title: NAMES[id], onclick: run });
  $(".actions-r").prepend(b);
}
const close0 = closeTab;
closeTab = (id) => { const u = shown(tabs.get(id)?.url); if (u) closed.push(u); return close0(id); };

function chromeHeight() {
  const h = prefs.autohide && tabs.size < 2 ? 52 : 92;
  $("#strip").hidden = h === 52;
  root.style.setProperty("--ch", h + "px");
  invoke("set_chrome_h", { height: h });
}
function apply() {
  for (const id in NAMES) { const b = document.getElementById(id); b.hidden = prefs.off.includes(id); b.style.order = prefs.order.indexOf(id); }
  root.classList.toggle("lights", prefs.lights);
  root.style.setProperty("--radius", prefs.radius + "px");
  root.style.setProperty("--strength", prefs.strength + "%");
  store("prefs", prefs); chromeHeight();
}

// Panneau (clic droit sur la barre) : la webview de l’interface s’agrandit pour l’afficher.
const box = Object.assign(document.createElement("div"), { id: "panel", hidden: true });
document.body.append(box);
const el = (tag, props, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
function panel() {
  if (box.hidden) return;
  const check = (key, label) => el("label", {}, el("input", { type: "checkbox", checked: prefs[key], onchange: (e) => { prefs[key] = e.target.checked; apply(); } }), label);
  const range = (key, label, min, max) => el("label", {}, label, el("input", { type: "range", min, max, value: Math.min(prefs[key], max), oninput: (e) => { prefs[key] = +e.target.value; apply(); } }));
  const move = (id, d) => { const i = prefs.order.indexOf(id), j = i + d; if (j < 0 || j >= prefs.order.length) return;
    [prefs.order[i], prefs.order[j]] = [prefs.order[j], prefs.order[i]]; apply(); panel(); };
  box.replaceChildren(
    el("section", {}, el("h4", { textContent: "Boutons" }), ...prefs.order.map((id) => el("div", { className: "prow" },
      el("label", {}, el("input", { type: "checkbox", checked: !prefs.off.includes(id), onchange: (e) => {
        prefs.off = e.target.checked ? prefs.off.filter((x) => x !== id) : [...prefs.off, id]; apply(); } }), NAMES[id]),
      el("button", { textContent: "◀", onclick: () => move(id, -1) }), el("button", { textContent: "▶", onclick: () => move(id, 1) })))),
    el("section", {}, el("h4", { textContent: "Apparence" }), check("tint", "Couleur du site"), check("lights", "Boutons macOS"),
      check("autohide", "Masquer la barre si un seul onglet"), range("radius", "Arrondi", 4, 20), range("strength", "Intensité couleur", 20, 100),
      el("h4", { textContent: "Favoris" }), ...favs.map((f) => el("button", { className: "favrow", textContent: f.title,
        onclick: () => { invoke("navigate", { id: active, input: f.url }); togglePanel(); } }))));
}
function togglePanel() { closeSuggest(); box.hidden = !box.hidden; invoke("set_suggest_height", { height: box.hidden ? 0 : 340 }); panel(); }
$("#bar").addEventListener("contextmenu", (e) => { e.preventDefault(); togglePanel(); });
addr.addEventListener("focus", () => { if (!box.hidden) togglePanel(); });
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !box.hidden) togglePanel();
  if (!e.ctrlKey) return;
  const k = e.key.toLowerCase();
  if (e.shiftKey && k === "t") { e.stopImmediatePropagation(); e.preventDefault(); reopen(); }
  else if (k === "d") { e.preventDefault(); toggleFav(); }
}, true);

// Teinte : couleur unie en haut du site, sinon verre flouté (Mica).
let last = null, count = 0;
const ctx = document.createElement("canvas").getContext("2d");
async function tint() {
  if (tabs.size !== count) { count = tabs.size; chromeHeight(); }
  let c = "";
  if (prefs.tint && active) try { c = await invoke("page_color", { id: active }); } catch {}
  if (!CSS.supports("color", c)) c = "";
  const key = c + prefs.strength;
  if (key === last) return;
  last = key;
  root.classList.toggle("tinted", !!c);
  if (!c) { delete root.dataset.tint; root.style.removeProperty("--fg1"); return; }
  ctx.fillStyle = c;
  const s = ctx.fillStyle;
  const [r, g, b] = s[0] === "#" ? [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)) : s.match(/[\d.]+/g).map(Number);
  root.style.setProperty("--tint", s);
  root.style.setProperty("--fg1", r * 0.299 + g * 0.587 + b * 0.114 > 140 ? "#1d1d1f" : "#f5f5f7");
  root.dataset.tint = s;
}
apply();
setInterval(tint, 600);
