const P = {
  settings: "M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM9.5 5v14M5.5 8.5h1.5M5.5 11.5h1.5",
  ext: "M7 10l5 5 5-5", back: "M14.5 5l-7 7 7 7", fwd: "M9.5 5l7 7-7 7", reload: "M19.5 12a7.5 7.5 0 1 1-2.4-5.5M18 3v4h-4",
  share: "M12 14V3M8.5 6.5L12 3l3.5 3.5M8 10H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1",
  new: "M12 5v14M5 12h14", home: "M4 11l8-7 8 7M6 10v10h4v-6h4v6h4V10",
  fav: "M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z",
  zout: "M4 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0M16 16l5 5M8 11h6", zin: "M4 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0M16 16l5 5M8 11h6M11 8v6",
  print: "M7 9V3h10v6M7 17H4v-7a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v7h-3M7 14h10v7H7z",
  dup: "M8 8h12v12H8zM16 8V4H4v12h4M14 11v6M11 14h6", reopen: "M9 5L4 10l5 5M4 10h10a6 6 0 0 1 0 12h-2" };
for (const [id, d] of Object.entries(P)) document.getElementById(id).innerHTML = `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;

const look = Object.assign({ bg: "blur", accent: "#0a84ff", gop: 45, gblur: 18, ico: 18, motion: true }, load("look", {}));
let material = "";
function dress() {
  root.style.setProperty("--accent", look.accent);
  root.style.setProperty("--gop", look.gop + "%");
  root.style.setProperty("--gblur", look.gblur + "px");
  root.style.setProperty("--ico", look.ico + "px");
  root.classList.toggle("still", !look.motion);
  root.classList.toggle("clear", look.bg !== "tint");
  prefs.tint = look.bg === "tint";
  if (material !== look.bg) { material = look.bg; invoke("set_material", { mode: material }).catch(console.error); }
  store("look", look);
}
const panel0 = panel;
panel = () => {
  panel0();
  if (box.hidden) return;
  const set = (k, v) => { look[k] = v; dress(); };
  const field = (label, props, k) => el("label", {}, label, el("input", { ...props, value: look[k], oninput: (e) => set(k, props.type === "range" ? +e.target.value : e.target.value) }));
  const bg = el("select", { onchange: (e) => set("bg", e.target.value) },
    ...[["clear", "Transparent"], ["blur", "Flou"], ["mica", "Mica"], ["tint", "Couleur du site"]].map(([value, textContent]) => el("option", { value, textContent })));
  bg.value = look.bg;
  box.append(el("section", {}, el("h4", { textContent: "Liquid Glass" }), el("label", {}, "Fond", bg),
    field("Accent", { type: "color" }, "accent"), field("Opacité du verre", { type: "range", min: 5, max: 90 }, "gop"),
    field("Flou du verre", { type: "range", min: 0, max: 40 }, "gblur"), field("Taille des icônes", { type: "range", min: 14, max: 24 }, "ico"),
    el("label", {}, el("input", { type: "checkbox", checked: look.motion, onchange: (e) => set("motion", e.target.checked) }), "Animations")));
};
// Bouton dédié : le clic droit n’est pas facile à découvrir.
const tune = el("button", { id: "tune", className: "icon", title: "Personnaliser", onclick: togglePanel });
tune.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9M13 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/></svg>';
tune.style.order = 99;
$(".actions-r").append(tune);
dress();
