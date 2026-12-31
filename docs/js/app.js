"use strict";
const $ = (s) => document.querySelector(s);
const root = document.documentElement;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

/* Language: English lives in the HTML, Persian in data-fa attributes. */
const nodes = [...document.querySelectorAll("[data-fa]")];
nodes.forEach((n) => (n.dataset.en = n.innerHTML));
function setLang(lang) {
  const fa = lang === "fa";
  root.lang = lang;
  root.dir = fa ? "rtl" : "ltr";
  document.querySelectorAll("[data-fa]").forEach((n) => (n.innerHTML = fa ? n.dataset.fa : n.dataset.en));
  $("#lang").textContent = fa ? "English" : "فارسی";
}
const asked = new URLSearchParams(location.search).get("lang");
setLang((asked || store.get("lang")) === "fa" ? "fa" : "en");
$("#lang").addEventListener("click", () => {
  const next = root.lang === "fa" ? "en" : "fa";
  setLang(next);
  store.set("lang", next);
});

$("#theme").addEventListener("click", () => {
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : !matchMedia("(prefers-color-scheme: light)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  store.set("theme", root.dataset.theme);
});

/* Projects: duplicate the exact original two-column composition for a seamless vertical loop. */
const projectsTrack = $("#projects-track");
const originalProjectSet = projectsTrack.querySelector(".project-set");
const repeatedProjectSet = originalProjectSet.cloneNode(true);
repeatedProjectSet.setAttribute("aria-hidden", "true");
repeatedProjectSet.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
repeatedProjectSet.querySelectorAll("a,button,[tabindex]").forEach((node) => {
  node.setAttribute("tabindex", "-1");
  node.setAttribute("aria-hidden", "true");
});
projectsTrack.append(repeatedProjectSet);
const projectsAnimation = projectsTrack.getAnimations()[0];
const projectViewport = $("#project-viewport");
projectViewport.addEventListener("wheel", (event) => {
  if (!projectsAnimation || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  event.preventDefault();
  const current = Number(projectsAnimation.currentTime) || 0;
  projectsAnimation.currentTime = current + Math.max(-240, Math.min(240, event.deltaY * 9));
}, { passive: false });
projectViewport.addEventListener("keydown", (event) => {
  if (!projectsAnimation || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  event.preventDefault();
  const current = Number(projectsAnimation.currentTime) || 0;
  projectsAnimation.currentTime = current + (event.key === "ArrowDown" ? 850 : -850);
});

/* SourcesList miniature */
let release = "trixie", format = "deb822";
const MAIN = "https://deb.debian.org/debian";
const SEC = "https://security.debian.org/debian-security";
function render() {
  const groups = [[MAIN, [release, release + "-updates"]], [SEC, [release + "-security"]]];
  const comps = "main contrib non-free-firmware";
  $("#out").textContent = format === "legacy"
    ? groups.flatMap(([url, s]) => s.map((x) => `deb ${url} ${x} ${comps}`)).join("\n")
    : groups.map(([url, s]) => `Type: deb\nURIs: ${url}\nSuites: ${s.join(" ")}\nComponents: ${comps}\nSigned-By: /usr/share/keyrings/debian-archive-keyring.gpg`).join("\n\n");
}
document.querySelectorAll(".seg button").forEach((b) =>
  b.addEventListener("click", () => {
    b.parentElement.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    if (b.dataset.rel) release = b.dataset.rel;
    if (b.dataset.fmt) format = b.dataset.fmt;
    render();
  }));
render();

$("#copy").addEventListener("click", async (e) => {
  const button = e.currentTarget;
  try {
    await navigator.clipboard.writeText("a.a.drv73358@gmail.com");
    button.textContent = root.lang === "fa" ? "کپی شد" : "Copied";
  } catch {
    getSelection().selectAllChildren($(".mail"));
    button.textContent = root.lang === "fa" ? "انتخاب شد" : "Selected";
  }
});
