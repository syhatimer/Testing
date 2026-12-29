// Real refraction from @moerat/liquid-glass on the toolbar capsules and the dragged tab.
// The CSS glass stays as the fallback if WebGL2 or the worker is unavailable.
(() => {
  if (!window.LiquidGlass || !document.createElement("canvas").getContext("webgl2")) return;
  const root = document.documentElement;
  const dark = matchMedia("(prefers-color-scheme: dark)");
  let scene, lifted, surface;
  function start() {
    scene?.destroy();
    surface = lifted = undefined;
    const isDark = root.dataset.theme ? root.dataset.theme === "dark" : dark.matches;
    try {
      scene = LiquidGlass.createGlassScene({ root: document.body, appearance: isDark ? "dark" : "light", backdrop: root.dataset.tint || (isDark ? "#2a2a2c" : "#dcdcde") });
      for (const el of document.querySelectorAll(".group, #capsule, #panel")) scene.addSurface(el, { radius: "capsule", material: "regular" });
      root.classList.add("lg");
    } catch (e) { console.error("liquid glass:", e); root.classList.remove("lg"); }
  }
  start();
  dark.addEventListener("change", start);
  new MutationObserver(start).observe(root, { attributeFilter: ["data-theme", "data-tint"] });
  // The tab being dragged becomes a clear lens.
  new MutationObserver(() => {
    if (lifted && !lifted.isConnected) lifted = null;
    const el = document.querySelector(".tab.lifted") ?? document.querySelector(".tab.active");
    if (el === lifted) return;
    surface?.remove();
    lifted = el;
    surface = el ? scene?.addSurface(el, { radius: "capsule", material: "clear" }) : undefined;
  }).observe(document.getElementById("tabs"), { subtree: true, childList: true, attributeFilter: ["class"] });
})();
