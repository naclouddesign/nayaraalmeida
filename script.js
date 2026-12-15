/* =========================================================
   SCRIPT GERAL — Nayara Almeida
   Usado por TODAS as páginas.
   1) Troca o tema de cor do fundo ao clicar na nuvem
      e lembra a escolha ao mudar de página.
   2) Anima o nome: ao passar o mouse, o nome inteiro vira
      como num espelho.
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

/* ---------- 2) NOME QUE VIRA ESPELHO ----------
   Ao passar o mouse, o nome inteiro vira de uma vez, como se
   estivesse refletido num espelho. A velocidade fica no style.css
   (--duracao-espelho). */
(function () {
  var nome = document.getElementById("nome");
  if (!nome) return;

  var original = nome.textContent.trim();

  // Divide o nome em letras individuais
  nome.textContent = "";
  original.split("").forEach(function (c) {
    var s = document.createElement("span");
    s.className = "letra";
    s.setAttribute("aria-hidden", "true");
    s.textContent = c;
    nome.appendChild(s);
  });

  function espelhar(ligado) { nome.classList.toggle("espelhado", ligado); }

  nome.addEventListener("mouseenter", function () { espelhar(true); });
  nome.addEventListener("mouseleave", function () { espelhar(false); });
  nome.addEventListener("focus",      function () { espelhar(true); });
  nome.addEventListener("blur",       function () { espelhar(false); });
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

/* ---------- 4) TEXTO DA PÁGINA ABOUT (vem de sobre.txt) ----------
   Edite o arquivo sobre.txt para mudar o texto da página about.
   Linha em branco = novo parágrafo. */
(function () {
  var caixa = document.getElementById("texto-sobre");
  if (!caixa) return;

  fetch("sobre.txt", { cache: "no-cache" })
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
