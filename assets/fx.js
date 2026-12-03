/* Efeitos de movimento do Radar 2027.
   Adaptados da vitrine "36 animações em JavaScript" do canal Não Codei (naocodei.com/free-code),
   trocando a rolagem do quadro de demonstração pela rolagem da página.
   Cada efeito só roda enquanto está na tela e respeita prefers-reduced-motion. */
(function () {
  "use strict";
  var FX = (window.FX = {});
  FX.timers = [];
  var calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var limitar = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* rolagem: um único listener para todos os efeitos, um quadro por vez */
  var tarefas = [], pedido = false, ligado = false;
  function aoRolar(fn) {
    tarefas.push(fn);
    if (!ligado) {
      ligado = true;
      var rodar = function () { pedido = false; tarefas.forEach(function (t) { t(); }); };
      var pedir = function () { if (!pedido) { pedido = true; requestAnimationFrame(rodar); } };
      window.addEventListener("scroll", pedir, { passive: true });
      window.addEventListener("resize", pedir);
    }
    fn();
  }
  FX.limpar = function () { tarefas.length = 0; FX.timers.forEach(clearInterval); FX.timers.length = 0; };

  /* dispara uma vez quando o elemento entra na tela */
  function aoVer(el, fn, margem) {
    if (!el) return;
    if (!("IntersectionObserver" in window)) { fn(); return; }
    var io = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { io.disconnect(); fn(); }
    }, { rootMargin: margem || "0px 0px -15% 0px" });
    io.observe(el);
  }
  FX.aoVer = aoVer;

  /* 01 · cartões que empilham */
  FX.pilha = function (raiz) {
    var folhas = [].slice.call(raiz.querySelectorAll(".folha"));
    if (calmo || !folhas.length) return;
    aoRolar(function () {
      folhas.forEach(function (f, i) {
        var prox = folhas[i + 1];
        if (!prox) return;
        var topo = parseFloat(getComputedStyle(f).top) || 0;
        var p = limitar(1 - (prox.getBoundingClientRect().top - topo) / (f.offsetHeight + 18), 0, 1);
        f.style.transform = "scale(" + (1 - p * 0.06).toFixed(4) + ")";
        f.style.filter = "brightness(" + (1 - p * 0.06).toFixed(3) + ")";
      });
    });
  };

  /* 04 · texto que se preenche */
  FX.preencher = function (p) {
    if (!p) return;
    p.innerHTML = p.textContent.trim().split(/\s+/).map(function (w) { return "<span>" + w + "</span>"; }).join(" ");
    var palavras = [].slice.call(p.querySelectorAll("span"));
    if (calmo) { palavras.forEach(function (w) { w.style.color = "#17181a"; }); return; }
    aoRolar(function () {
      var r = p.getBoundingClientRect(), alt = window.innerHeight;
      var prog = limitar((alt * 0.85 - r.top) / (r.height + alt * 0.45), 0, 1);
      var cursor = prog * (palavras.length + 6) - 3;
      palavras.forEach(function (w, i) {
        var d = limitar((cursor - i) / 3, 0, 1);
        w.style.color = "rgba(23,24,26," + (0.13 + d * 0.87).toFixed(3) + ")";
      });
    });
  };

  /* 07 · linha do tempo que se desenha */
  FX.timeline = function (raiz) {
    if (!raiz) return;
    var cheio = raiz.querySelector(".cheio"), trilho = raiz.querySelector(".trilho");
    var marcos = [].slice.call(raiz.querySelectorAll(".marco"));
    aoRolar(function () {
      var linha = window.innerHeight * 0.6;
      var r = trilho.getBoundingClientRect();
      cheio.style.height = limitar((linha - r.top) / r.height, 0, 1) * 100 + "%";
      marcos.forEach(function (m) { m.classList.toggle("aceso", m.getBoundingClientRect().top + 10 < linha); });
    });
  };

  /* 14 · botão elástico (só onde existe mouse) */
  FX.elastico = function (btn) {
    if (calmo || !window.matchMedia("(hover: hover)").matches) return;
    var escala = 1, vel = 0, alvo = 1, id = null;
    function passo() {
      vel = (vel + (alvo - escala) * 0.22) * 0.72;
      escala += vel;
      btn.style.transform = "scale(" + escala.toFixed(4) + ")";
      id = Math.abs(vel) > 0.0005 || Math.abs(alvo - escala) > 0.0005 ? requestAnimationFrame(passo) : null;
    }
    function mirar(v) { alvo = v; if (!id) id = requestAnimationFrame(passo); }
    btn.addEventListener("mouseenter", function () { mirar(1.03); });
    btn.addEventListener("mouseleave", function () { mirar(1); });
    btn.addEventListener("mousedown", function () { mirar(0.97); });
    btn.addEventListener("mouseup", function () { mirar(1.03); });
  };

  /* 17 · palavras que se alternam */
  FX.troca = function (raiz) {
    if (!raiz) return;
    var fita = raiz.querySelector(".fita");
    var n = fita.children.length, i = 0;
    if (calmo || n < 2) return;
    FX.timers.push(setInterval(function () {
      i++;
      fita.style.transition = "transform .55s cubic-bezier(.16,1,.3,1)";
      fita.style.transform = "translateY(" + (-i * 100 / n) + "%)";
      if (i === n - 1) setTimeout(function () { fita.style.transition = "none"; fita.style.transform = "translateY(0)"; i = 0; }, 580);
    }, 2000));
  };

  /* 18 · odômetro (aceita "12.345") */
  FX.odometro = function (el, texto) {
    if (el.dataset.txt !== texto || !el.children.length) {
      el.innerHTML = texto.split("").map(function (c) {
        if (!/\d/.test(c)) return '<span class="sep">' + c + "</span>";
        var nums = ""; for (var k = 0; k <= 9; k++) nums += "<span>" + k + "</span>";
        return '<span class="digito"><span class="fita">' + nums + "</span></span>";
      }).join("");
      el.dataset.txt = texto;
    }
    var fitas = el.querySelectorAll(".fita"), digs = texto.replace(/\D/g, "");
    fitas.forEach(function (f, i) {
      setTimeout(function () { f.style.transform = "translateY(" + (-parseInt(digs[i], 10) * 10) + "%)"; }, calmo ? 0 : 60 + i * 70);
    });
  };

  /* 19 · contador regressivo até uma data real */
  FX.contador = function (raiz, alvoISO) {
    var vs = raiz.querySelectorAll(".v"), fim = new Date(alvoISO).getTime();
    function tick() {
      var s = Math.max(0, Math.floor((fim - Date.now()) / 1000));
      var vals = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
      vs.forEach(function (c, i) { c.textContent = String(vals[i]).padStart(2, "0"); });
    }
    tick(); FX.timers.push(setInterval(tick, 1000));
  };

  /* 25 · barras que crescem (larguras em %) */
  FX.barras = function (raiz, dados) {
    var maior = Math.max.apply(null, dados.map(function (d) { return d.v; })) || 1;
    raiz.querySelectorAll(".cheio").forEach(function (c, i) {
      setTimeout(function () { c.style.width = (dados[i].v / maior * 100).toFixed(1) + "%"; }, calmo ? 0 : i * 120);
    });
  };

  /* 29 · confete no clique do WhatsApp */
  FX.confete = function (x, y) {
    if (calmo) return;
    var cv = document.createElement("canvas");
    cv.className = "confete"; document.body.appendChild(cv);
    var ctx = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.scale(dpr, dpr);
    var cores = ["#ffffff", "#ff5b2e", "#ffb199", "#7ee0b4"], ps = [];
    for (var i = 0; i < 80; i++) ps.push({ x: x, y: y, vx: (Math.random() - .5) * 11, vy: Math.random() * -9 - 3, g: Math.random() * 6, dg: (Math.random() - .5) * .3, c: cores[i % 4], l: 4 + Math.random() * 5, a: 7 + Math.random() * 7 });
    (function rodar() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      var vivos = 0;
      ps.forEach(function (p) {
        p.vy += .32; p.vx *= .995; p.x += p.vx; p.y += p.vy; p.g += p.dg;
        if (p.y < innerHeight + 30) vivos++;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.g); ctx.fillStyle = p.c; ctx.fillRect(-p.l / 2, -p.a / 2, p.l, p.a); ctx.restore();
      });
      vivos ? requestAnimationFrame(rodar) : cv.remove();
    })();
  };

  /* nota fiscal: linhas acendem uma a uma e o carimbo bate */
  FX.nota = function (raiz) {
    var lns = raiz.querySelectorAll(".ln"), carimbo = raiz.querySelector(".carimbo");
    aoVer(raiz, function () {
      lns.forEach(function (l, i) { setTimeout(function () { l.classList.add("on"); }, calmo ? 0 : 250 + i * 320); });
      setTimeout(function () { carimbo.classList.add("on"); }, calmo ? 0 : 400 + lns.length * 320);
    }, "0px");
  };
})();
