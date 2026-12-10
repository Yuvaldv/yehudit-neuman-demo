/* The gallery wall. Four framed project photos hang on warm plaster; scrolling walks the camera into the big frame:
   the wall scales around that photo until it covers the screen, and you are standing in her living room. On desktop a
   plaster shade fades in behind the copy as the photo takes over. */
(() => {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;
  const stage = hero.querySelector(".hero__stage"), wall = hero.querySelector("[data-wall]");
  const img = hero.querySelector("[data-target] img"), caps = [...hero.querySelectorAll("[data-caps] li")];
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ramp = (p, a, z) => clamp((p - a) / (z - a));
  const io = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let W, H, cx, cy, s, last = -1, cur = 0;
  function measure() {
    const prev = wall.style.transform; wall.style.transform = "none";
    const r = img.getBoundingClientRect(), st = stage.getBoundingClientRect();
    wall.style.transform = prev;
    W = st.width; H = st.height; cx = r.left - st.left + r.width / 2; cy = r.top - st.top + r.height / 2;
    s = Math.max(W / r.width, H / r.height) * 1.01;
  }
  function update(p) {
    cur = p;
    if (W === undefined) measure();
    stage.style.setProperty("--p", p.toFixed(4));
    const e = io(ramp(p, 0.12, 0.86)), k = 1 + (s - 1) * e;
    const tx = (W / 2 - k * cx) * e, ty = (H / 2 - k * cy) * e;
    wall.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${k.toFixed(4)})`;
    stage.style.setProperty("--sh", ramp(p, 0.12, 0.4).toFixed(3));
    const cap = p < 0.14 ? 0 : p < 0.72 ? 1 : 2;
    if (cap !== last) { last = cap; caps.forEach((c, i) => c.classList.toggle("is-now", i === cap)); }
  }
  window.HERO = { update };
  addEventListener("resize", () => { measure(); update(cur); });
  addEventListener("load", () => { measure(); update(cur); });
  update(0);
})();
