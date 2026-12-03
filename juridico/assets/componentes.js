/* Componentes de dado do Radar 2027, em JavaScript puro (sem React nem Framer Motion).
   Adaptados das referências do Pinstack: "Deployment Status", "Market chart" e "Overview chart card". */
(function () {
  "use strict";
  var C = (window.COMP = {});
  var calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EASE = function (t) { return 1 - Math.pow(1 - t, 3.2); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var brl = function (v) { return "R$ " + Math.round(v).toLocaleString("pt-BR"); };
  var curto = function (v) { return v >= 1e6 ? "R$ " + (v / 1e6).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " mi" : v >= 1e3 ? "R$ " + Math.round(v / 1e3) + " mil" : "R$ " + Math.round(v); };

  /* ícones do card de status */
  var IC = {
    ok: '<svg class="ic" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" fill="#009C2A" fill-opacity=".12"/><path d="M6.25 10.25l2.5 2.5 5-5.5" stroke="#009C2A" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    fila: '<svg class="ic" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" stroke="#A1A1AA" stroke-width="1.5" stroke-dasharray="2.8 2.8" stroke-linecap="round"/></svg>',
    roda: (function () {
      var a = [[10, 2, 10, 5.5, 1], [15.66, 4.34, 13.18, 6.82, .85], [18, 10, 14.5, 10, .7], [15.66, 15.66, 13.18, 13.18, .55], [10, 18, 10, 14.5, .4], [4.34, 15.66, 6.82, 13.18, .25], [2, 10, 5.5, 10, .2], [4.34, 4.34, 6.82, 6.82, .15]];
      return '<svg class="ic gira" viewBox="0 0 20 20" fill="none">' + a.map(function (l) { return '<line x1="' + l[0] + '" y1="' + l[1] + '" x2="' + l[2] + '" y2="' + l[3] + '" stroke="#FB571C" stroke-opacity="' + l[4] + '" stroke-width="1.8" stroke-linecap="round"/>'; }).join("") + "</svg>";
    })()
  };

  /* ── 1. Conferência tributária (do "Deployment Status") ───────────── */
  C.status = function (raiz, setor) {
    var passos = (window.RADAR && window.RADAR.passos) || [
      ["Leitura das notas", "Lendo o XML de compra e venda", "Notas do período lidas", ["Lendo XML de NF-e, NFC-e e NFS-e do período", "Separando compras, vendas e serviços"]],
      ["Classificação", "Conferindo CST e cClassTrib", "Classificação conferida", ["Cada operação recebe CST e cClassTrib", "Operações com regra própria do setor são marcadas"]],
      ["Cálculo de CBS e IBS", "Rodando o motor oficial", "Cálculo feito por operação", ["Motor: Calculadora de Tributos (código aberto, MIT)", "Base de cálculo, alíquotas de referência e crédito"]],
      ["Simples puro × híbrido", "Comparando as duas contas", "Comparação pronta", ["Mesmo período, as duas formas de recolher", "Crédito aproveitado e custo de apurar fora do DAS"]],
      ["Relatório pronto", "Aguardando as etapas", "Enviado no seu WhatsApp", ["Resumo em português, com a conta aberta", "Perguntas para levar ao seu contador"]]
    ];
    raiz.innerHTML =
      '<div class="cab"><h3>' + ((window.RADAR && window.RADAR.statusTitulo) || "Conferência tributária") + '</h3><button type="button" class="st-badge"><span class="q"></span><span class="lb">Conferindo</span></button></div>' +
      '<div class="sub"><b>' + esc(setor) + '</b><span>exemplo de execução</span></div>' +
      '<div class="prog"><div class="rot"><span>Andamento</span><span class="pc">0%</span></div><div class="bar"><div class="cheia"></div><div class="listras"></div></div></div>' +
      '<div class="passos">' + passos.map(function (p, i) {
        return '<div class="passo" data-i="' + i + '"><button type="button" aria-expanded="false"><span class="icw"></span><span><span class="t">' + p[0] + '</span><br><span class="s"></span></span><span class="d"></span></button>' +
          '<div class="log">' + p[3].map(function (l) { return "<div>" + l + "</div>"; }).join("") + "</div></div>";
      }).join("") + "</div>";

    var fase = 0, timer = null;
    var els = raiz.querySelectorAll(".passo"), badge = raiz.querySelector(".st-badge");
    function pintar() {
      els.forEach(function (el, i) {
        var feito = i < fase, ativo = i === fase;
        el.classList.toggle("ativo", ativo);
        el.querySelector(".icw").innerHTML = feito ? IC.ok : ativo ? IC.roda : IC.fila;
        el.querySelector(".s").textContent = feito ? passos[i][2] : ativo ? passos[i][1] : "Na fila";
        el.querySelector(".d").textContent = feito ? "OK" : ativo ? "Agora" : "Na fila";
      });
      var pct = Math.round(fase / passos.length * 100);
      raiz.querySelector(".pc").textContent = pct + "%";
      raiz.querySelector(".cheia").style.width = pct + "%";
      raiz.querySelector(".listras").style.display = pct >= 100 ? "none" : "";
      var pronto = fase >= passos.length;
      badge.classList.toggle("feito", pronto);
      badge.querySelector(".lb").textContent = pronto ? "Refazer" : "Conferindo";
    }
    function avancar() {
      clearTimeout(timer);
      if (fase < passos.length) { fase++; pintar(); }
      if (fase < passos.length) timer = setTimeout(avancar, calmo ? 0 : 2200);
    }
    badge.addEventListener("click", function () {
      clearTimeout(timer);
      if (fase >= passos.length) { fase = 0; pintar(); timer = setTimeout(avancar, 1600); } else avancar();
    });
    els.forEach(function (el) {
      el.querySelector("button").addEventListener("click", function () {
        var ab = el.classList.toggle("aberto");
        this.setAttribute("aria-expanded", ab);
      });
    });
    pintar();
    if (calmo) { fase = passos.length; pintar(); return; }
    window.FX.aoVer(raiz, function () { timer = setTimeout(avancar, 1400); }, "0px");
  };

  /* ── 2. Crédito acumulado em 2027 (do "Market chart") ─────────────── */
  var W = 840, H = 380, X0 = 65, X1 = 815, Y0 = 24, YB = 344, XC = (X0 + X1) / 2;
  var MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  C.linha = function (raiz, estado) {
    /* estado: { mensal(pct) → crédito por mês, pct } */
    var svg = raiz.querySelector("svg"), tip = raiz.querySelector(".tip");
    var xAtual = X0, anim = null;
    var xMes = function (m) { return X0 + (m / 12) * (X1 - X0); };   /* m de 0 (início de jan) a 12 */
    function escala() {
      var topo = Math.max(estado.a ? estado.a() : 0, estado.b ? estado.b() : estado.mensal(1)) * 12 || 1;
      var passo = Math.pow(10, Math.floor(Math.log10(topo / 4)));
      var bonito = [1, 2, 2.5, 5, 10].map(function (k) { return k * passo; }).find(function (s) { return topo / s <= 5; }) || passo * 10;
      return Math.ceil(topo / bonito) * bonito;
    }
    function desenhar() {
      var max = escala();
      var y = function (v) { return YB - (v / max) * (YB - Y0); };
      var a = estado.a ? estado.a() : estado.mensal(estado.pct), b = estado.b ? estado.b() : estado.mensal(1);
      var m = (xAtual - X0) / (X1 - X0) * 12;
      var ticks = [0, .25, .5, .75, 1].map(function (k) { return { v: max * k, y: y(max * k) }; });
      var pa = function (x) { return y(a * (x - X0) / (X1 - X0) * 12); };
      var s = "";
      s += '<defs><linearGradient id="gA" x1="0" y1="' + Y0 + '" x2="0" y2="' + YB + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FB571C" stop-opacity=".24"/><stop offset="1" stop-color="#FB571C" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="gS" x1="0" y1="' + Y0 + '" x2="0" y2="' + YB + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FB571C" stop-opacity="0"/><stop offset=".35" stop-color="#FB571C" stop-opacity=".55"/><stop offset="1" stop-color="#FB571C" stop-opacity=".1"/></linearGradient></defs>';
      ticks.forEach(function (t, i) {
        s += '<text x="0" y="' + (t.y + 4) + '" fill="#71717A" font-size="15" font-weight="500">' + curto(t.v) + "</text>";
        s += '<line x1="' + X0 + '" y1="' + t.y + '" x2="' + X1 + '" y2="' + t.y + '" stroke="rgba(255,255,255,' + (i === 0 ? .12 : .05) + ')" ' + (i === 0 ? "" : 'stroke-dasharray="3 5"') + ' shape-rendering="crispEdges"/>';
      });
      [0, 3, 6, 9, 12].forEach(function (k, i, arr) {
        var anc = i === 0 ? "start" : i === arr.length - 1 ? "end" : "middle";
        s += '<text x="' + xMes(k) + '" y="370" text-anchor="' + anc + '" fill="#71717A" font-size="15" font-weight="500">' + (k === 12 ? "dez" : MESES[k]) + "</text>";
      });
      /* referência: 100% dos fornecedores fora do Simples */
      s += '<path d="M' + X0 + " " + YB + " L" + X1 + " " + y(b * 12) + '" stroke="#52525b" stroke-width="1.6" stroke-dasharray="5 5" fill="none"/>';
      /* sua linha: cheia até o marcador, tracejada depois */
      s += '<path d="M' + X0 + " " + YB + " L" + xAtual + " " + pa(xAtual) + " L" + xAtual + " " + YB + ' Z" fill="url(#gA)"/>';
      s += '<path d="M' + X0 + " " + YB + " L" + xAtual + " " + pa(xAtual) + '" stroke="#FB571C" stroke-width="2.6" stroke-linecap="round" fill="none"/>';
      s += '<path d="M' + xAtual + " " + pa(xAtual) + " L" + X1 + " " + pa(X1) + '" stroke="rgba(251,87,28,.45)" stroke-width="1.8" stroke-dasharray="5 5" fill="none"/>';
      s += '<line x1="' + xAtual + '" y1="' + Y0 + '" x2="' + xAtual + '" y2="' + YB + '" stroke="url(#gS)" stroke-width="1.5"/>';
      s += '<circle cx="' + xAtual + '" cy="' + pa(xAtual) + '" r="10" fill="#FB571C" opacity=".15"/><circle cx="' + xAtual + '" cy="' + pa(xAtual) + '" r="4.5" fill="#121214" stroke="#FB571C" stroke-width="2.25"/>';
      svg.innerHTML = s;

      /* balão em HTML, posicionado em % do quadro */
      var idx = Math.min(11, Math.max(0, Math.ceil(m) - 1));
      tip.innerHTML = '<div class="topo"><b>' + brl(a * m) + "</b><span>até " + (m < .05 ? "1º de jan" : "fim de " + MESES[idx]) + '</span></div><hr><div class="ln"><span>' + (estado.rotA || "Hoje") + '</span><b>' + brl(a) + '/mês</b></div><div class="ln"><span>' + (estado.rotB || "Se 100% fora") + '</span><b>' + brl(b) + "/mês</b></div>";
      var r = raiz.getBoundingClientRect(), k = r.width / W;
      var tw = tip.offsetWidth, th = tip.offsetHeight;
      var left = xAtual * k < tw + 30 ? xAtual * k + 16 : xAtual * k - tw - 16;
      var top = Math.min(Math.max(pa(xAtual) * (r.height / H) - th / 2, 4), YB * (r.height / H) - th);
      tip.style.transform = "translate(" + left + "px," + top + "px)";
    }
    function deslizar(para, dur) {
      if (anim) cancelAnimationFrame(anim);
      if (calmo) { xAtual = para; desenhar(); return; }
      var de = xAtual, t0 = performance.now();
      (function passo(t) {
        var p = Math.min(1, (t - t0) / (dur * 1000));
        xAtual = de + (para - de) * EASE(p); desenhar();
        if (p < 1) anim = requestAnimationFrame(passo);
      })(t0);
    }
    function mover(e) {
      var r = svg.getBoundingClientRect();
      if (anim) cancelAnimationFrame(anim);
      xAtual = Math.min(X1, Math.max(X0, (e.clientX - r.left) * (W / r.width))); desenhar();
    }
    svg.addEventListener("pointerdown", mover);
    svg.addEventListener("pointermove", mover);
    svg.addEventListener("pointerleave", function () { deslizar(XC, .7); });
    new ResizeObserver(desenhar).observe(raiz);
    desenhar();
    return {
      replay: function () { xAtual = X0; desenhar(); deslizar(XC, 1.4); },
      redesenhar: desenhar
    };
  };

  /* ── 3. Transição ano a ano (do "Overview chart card") ────────────── */
  var TRANS = {
    cbs: { rot: "CBS (federal)", titulo: "100% em 2027", dados: [
      ["2026", 4, "Teste", "0,9% destacado na nota, sem recolhimento efetivo"],
      ["2027", 100, "Em vigor", "Substitui PIS e Cofins. Alíquota fixada pelo Senado"],
      ["2028", 100, "Em vigor", "Ainda com a redução transitória de 0,1 ponto"],
      ["2029", 100, "Em vigor", "CBS cheia enquanto o IBS entra"],
      ["2030", 100, "Em vigor", "CBS cheia enquanto o IBS entra"],
      ["2031", 100, "Em vigor", "CBS cheia enquanto o IBS entra"],
      ["2032", 100, "Em vigor", "CBS cheia enquanto o IBS entra"],
      ["2033", 100, "Sistema completo", "CBS e IBS no lugar de PIS, Cofins, ICMS e ISS"]] },
    ibs: { rot: "IBS (estados e municípios)", titulo: "100% em 2033", dados: [
      ["2026", 4, "Teste", "0,1% destacado na nota"],
      ["2027", 4, "Teste", "0,1%. ICMS e ISS seguem inteiros"],
      ["2028", 4, "Teste", "0,1%. ICMS e ISS seguem inteiros"],
      ["2029", 10, "10%", "do ICMS e do ISS trocados por IBS"],
      ["2030", 20, "20%", "do ICMS e do ISS trocados por IBS"],
      ["2031", 30, "30%", "do ICMS e do ISS trocados por IBS"],
      ["2032", 40, "40%", "do ICMS e do ISS trocados por IBS"],
      ["2033", 100, "100%", "ICMS e ISS extintos"]] }
  };
  C.colunas = function (raiz) {
    var chave = "cbs", ativo = "2027";
    var area = raiz.querySelector(".colunas"), val = raiz.querySelector(".valor");
    function montar(crescer) {
      var d = TRANS[chave];
      val.textContent = d.titulo;
      area.innerHTML = '<div class="grade" aria-hidden="true">' + [25, 50, 75, 100].map(function (p) { return '<i style="bottom:' + p + '%"></i>'; }).join("") + "</div>" +
        d.dados.map(function (r) {
          return '<button type="button" class="col' + (r[0] === ativo ? " on" : "") + '" data-ano="' + r[0] + '" aria-pressed="' + (r[0] === ativo) + '" aria-label="' + r[0] + ": " + r[2] + ". " + r[3] + '">' +
            '<span class="area"><span class="b" style="height:' + Math.max(4, r[1]) + '%"></span><span class="bal"><b>' + r[2] + "</b>" + r[3] + '</span></span><span class="ano">' + r[0] + "</span></button>";
        }).join("");
      var bs = area.querySelectorAll(".b");
      bs.forEach(function (b, i) {
        if (calmo || !crescer) { b.style.transform = "scaleY(1)"; return; }
        b.style.transitionDelay = (0.18 + i * 0.045) + "s";
        requestAnimationFrame(function () { requestAnimationFrame(function () { b.style.transform = "scaleY(1)"; }); });
      });
      area.querySelectorAll(".col").forEach(function (c) {
        var marcar = function () {
          ativo = c.dataset.ano;
          area.querySelectorAll(".col").forEach(function (o) { var on = o === c; o.classList.toggle("on", on); o.setAttribute("aria-pressed", on); });
        };
        c.addEventListener("click", marcar); c.addEventListener("focus", marcar);
        if (window.matchMedia("(hover: hover)").matches) c.addEventListener("mouseenter", marcar);
      });
    }
    raiz.querySelectorAll(".seg button").forEach(function (bt) {
      bt.addEventListener("click", function () {
        if (bt.dataset.k === chave) return;
        chave = bt.dataset.k;
        raiz.querySelectorAll(".seg button").forEach(function (o) { o.setAttribute("aria-selected", o === bt); });
        montar(true);
      });
    });
    montar(false);
    area.querySelectorAll(".b").forEach(function (b) { b.style.transform = "scaleY(0)"; });
    window.FX.aoVer(raiz, function () { montar(true); });
  };
})();
