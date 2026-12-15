/* =========================================================
   SCRIPT GERAL — Nayara Almeida
   Usado por TODAS as páginas.
   1) Troca o tema de cor do fundo ao clicar na nuvem
      e lembra a escolha ao mudar de página.
   2) Anima o nome: ao passar o mouse, as letras se invertem
      ("nayara almeida" → "adiemla arayan").
   ========================================================= */

/* ---------- 1) TEMA DE COR ---------- */
(function () {
  var TOTAL_TEMAS = 4;
  var CHAVE = "tema-nayara";
  var raiz = document.documentElement;

  var atual = 1;
  try {
    var salvo = parseInt(localStorage.getItem(CHAVE), 10);
    if (salvo >= 1 && salvo <= TOTAL_TEMAS) atual = salvo;
  } catch (e) {}

  raiz.setAttribute("data-tema", atual);

  var botao = document.getElementById("botaoNuvem");
  if (!botao) return;

  botao.addEventListener("click", function () {
    atual = atual % TOTAL_TEMAS + 1; // 1 → 2 → 3 → 4 → 1
    raiz.setAttribute("data-tema", atual);

    try { localStorage.setItem(CHAVE, atual); } catch (e) {}

    botao.classList.remove("pulo");
    void botao.offsetWidth;
    botao.classList.add("pulo");
  });
})();

/* ---------- 2) NOME QUE SE INVERTE ---------- */
(function () {
  var nome = document.getElementById("nome");
  if (!nome) return;

  var original = nome.textContent.trim();
  var invertido = original.split("").reverse().join("");
  var ATRASO = 45; // ms entre uma letra e outra

  // Divide o nome em letras individuais
  nome.textContent = "";
  var letras = original.split("").map(function (c) {
    var s = document.createElement("span");
    s.className = "letra";
    s.setAttribute("aria-hidden", "true");
    s.textContent = c;
    nome.appendChild(s);
    return s;
  });

  var timers = [];

  function trocarPara(texto) {
    timers.forEach(clearTimeout);
    timers = [];
    letras.forEach(function (el, i) {
      timers.push(setTimeout(function () {
        el.classList.remove("vira");
        void el.offsetWidth;
        el.classList.add("vira");
        // troca a letra no meio da virada
        timers.push(setTimeout(function () { el.textContent = texto[i]; }, 190));
      }, i * ATRASO));
    });
  }

  nome.addEventListener("mouseenter", function () { trocarPara(invertido); });
  nome.addEventListener("mouseleave", function () { trocarPara(original); });
  nome.addEventListener("focus",      function () { trocarPara(invertido); });
  nome.addEventListener("blur",       function () { trocarPara(original); });
})();

/* ---------- 3) TEXTO DA HOME (vem de texto-home.txt) ----------
   Edite o arquivo texto-home.txt para mudar o texto da página inicial.
   Linha em branco = novo parágrafo. */
(function () {
  var caixa = document.getElementById("texto-home");
  if (!caixa) return;

  fetch("texto-home.txt", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error(); return r.text(); })
    .then(function (texto) {
      texto = texto.trim();
      if (!texto) return;
      caixa.textContent = "";
      texto.split(/\n\s*\n/).forEach(function (bloco) {
        var p = document.createElement("p");
        p.textContent = bloco.trim();   // textContent: seguro, não interpreta HTML
        caixa.appendChild(p);
      });
    })
    .catch(function () { /* mantém o texto reserva do HTML */ });
})();
