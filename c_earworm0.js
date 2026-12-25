
/* ---------- LANGUAGE ----------
   Every game on this site shares the "kb.lang" setting, so picking Korean in one game carries over.
   L("English", "한국어") returns the text for the current language. ?lang=ko or ?lang=en overrides it. */
let LANG = (() => {
  const ok = v => v === "ko" || v === "en";
  const q = new URLSearchParams(location.search).get("lang");
  let s = null; try { s = localStorage.getItem("kb.lang"); } catch (e) {}
  return ok(q) ? q : ok(s) ? s : /^ko/i.test(navigator.language || "") ? "ko" : "en";
})();
const L = (en, ko) => LANG === "ko" ? ko : en;
const langHooks = [];
const langBtns = () => `<button type="button" data-lang="en" lang="en" aria-pressed="${LANG === "en"}">EN</button><button type="button" data-lang="ko" lang="ko" aria-pressed="${LANG === "ko"}">한국어</button>`;
const langRow = () => `<div class="kblang row" role="group" aria-label="Language / 언어">${langBtns()}</div>`;
function setLang(v) {
  LANG = v === "ko" ? "ko" : "en";
  try { localStorage.setItem("kb.lang", LANG); } catch (e) {}
  document.documentElement.lang = LANG;
  document.title = L("Earworm", "Earworm 1초 듣고 노래 맞히기");
  document.querySelectorAll(".kblang").forEach(el => el.innerHTML = langBtns());
  langHooks.forEach(f => f());
}
document.documentElement.lang = LANG; document.title = L("Earworm", "Earworm 1초 듣고 노래 맞히기");
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-lang]"); if (b) setLang(b.dataset.lang); });
