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

/* ---------- 5) RASTRO DO MOUSE ----------
   Uma linha acompanha o cursor. Ela fica sempre com a mesma força e some
   "encolhendo": o começo do traço some primeiro, até chegar no cursor.
   A cor é a do tema atual (muda junto com a elipse).
   O cursor do mouse vira uma seta desenhada só com linhas, na cor do tema,
   e a linha sai da ponta dela.
   Tempo, grossura e tamanho da seta ficam no style.css
   (--rastro-duracao, --rastro-espessura, --cursor-tamanho). */
(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var tela = document.createElement("canvas");
  tela.className = "rastro";
  tela.setAttribute("aria-hidden", "true");
  document.body.appendChild(tela);
  var ctx = tela.getContext("2d");
  var raiz = document.documentElement;

  function ajustar() {
    var d = window.devicePixelRatio || 1;
    tela.width = window.innerWidth * d;
    tela.height = window.innerHeight * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  ajustar();
  window.addEventListener("resize", ajustar);

  var pontos = [];
  var rodando = false;
  var pos = null; // posição atual do cursor (null = mouse fora da página)

  // esconde a seta padrão do sistema (a seta colorida é desenhada no canvas)
  raiz.classList.add("cursor-rastro");

  function lerVariaveis() {
    var cs = getComputedStyle(raiz);
    var dur = parseFloat(cs.getPropertyValue("--rastro-duracao")) || 1.5;
    var esp = parseFloat(cs.getPropertyValue("--rastro-espessura")) || 4;
    var cor = cs.getPropertyValue("--c3").trim() || "#FF7AE5";
    var tam = parseFloat(cs.getPropertyValue("--cursor-tamanho")) || 18;
    return { dur: dur * 1000, esp: esp, cor: cor, tam: tam };
  }

  function desenhar() {
    var v = lerVariaveis();
    var agora = performance.now();
    pontos = pontos.filter(function (p) { return agora - p.t < v.dur; });
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = v.cor;
    ctx.lineWidth = v.esp;
    for (var i = 1; i < pontos.length; i++) {
      var a = pontos[i - 1], b = pontos[i];
      if (b.novo) continue; // não liga o fim de um traço ao começo de outro
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    // seta do cursor: ponta no mouse, três linhas (para a direita, para baixo e na diagonal)
    if (pos) {
      ctx.beginPath();
      ctx.moveTo(pos.x + v.tam, pos.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.lineTo(pos.x, pos.y + v.tam);
      ctx.moveTo(pos.x, pos.y);
      ctx.lineTo(pos.x + v.tam, pos.y + v.tam);
      ctx.stroke();
    }

    if (pontos.length) {
      requestAnimationFrame(desenhar);
    } else {
      rodando = false;
    }
  }

  var ultimo = 0;
  raiz.addEventListener("mouseleave", function () {
    pos = null;
    if (!rodando) { rodando = true; requestAnimationFrame(desenhar); }
  });

  window.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return; // no celular não há cursor
    var agora = performance.now();
    pos = { x: e.clientX, y: e.clientY };
    pontos.push({ x: e.clientX, y: e.clientY, t: agora, novo: agora - ultimo > 200 });
    ultimo = agora;
    if (!rodando) { rodando = true; requestAnimationFrame(desenhar); }
  });
})();
