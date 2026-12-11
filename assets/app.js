/* Monta a página principal (sem #) ou a página de um setor (#academia, #imobiliaria...). */
{
  const D = window.RADAR, C = D.config, FX = window.FX, COMP = window.COMP;
  const raiz = document.getElementById("app");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const brl = v => v.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
  const dataBR = iso => new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
  /* título em dois tons: "parte escura|parte cinza" */
  const dois = t => { const [a, b] = String(t).split("|"); return esc(a) + (b ? ` <span class="t2">${esc(b)}</span>` : ""); };

  const IC = {
    calc: '<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>',
    peso: '<path d="M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12"/>',
    casa: '<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',
    cabide: '<path d="M12 7a2 2 0 1 1 2-2M12 7v2L3 16h18l-9-7"/>',
    prato: '<path d="M3 14h18M5 14a7 7 0 0 1 14 0M12 5v2M4 18h16"/>',
    pasta: '<path d="M4 7h16v12H4zM9 7V5h6v2M4 12h16"/>',
    wa: '<path d="M20 11.6A8.4 8.4 0 0 1 7.6 19L3 20l1.1-4.4A8.4 8.4 0 1 1 20 11.6z"/>',
    seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    barras: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
    linha: '<path d="M3 17l6-6 4 4 8-8"/>'
  };
  const svg = (k, w) => `<svg viewBox="0 0 24 24" width="${w || 20}" height="${w || 20}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
  const wa = texto => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(texto)}`;
  const btnWA = (texto, rotulo, cls) => `<a class="btn ${cls || "btn-dark"}" href="${wa(texto)}" target="_blank" rel="noopener">${svg("wa", 17)}${esc(rotulo)}</a>`;
  const MSG_GERAL = "Oi! Vi a página do Radar 2027 e quero entender o que muda no meu negócio.";

  /* ── blocos ─────────────────────────────────────────── */
  const prazos = () => `
    <div class="countdown appear" style="--d:.3s" id="contador" aria-label="Tempo até a CBS começar a ser cobrada">
      <div class="rot">Até a CBS começar a ser cobrada, em 1º de janeiro de 2027</div>
      ${["dias", "horas", "min", "seg"].map(k => `<div class="caixa"><div class="v">00</div><div class="k">${k}</div></div>`).join("")}
    </div>
    <div class="prazos appear" style="--d:.4s">${C.prazos.slice(0, 2).map(p => `<span><b>${dataBR(p.data)}</b> ${esc(p.rot.toLowerCase())}</span>`).join("")}</div>`;

  const status = rot => `<div><div class="status appear" style="--d:.2s" id="status" data-setor="${esc(rot)}"></div><p class="small status-leg">Clique numa etapa para ver o que acontece nela.</p></div>`;

  const pilha = s => `
    <section class="band" id="vazamentos"><div class="wrap">
      <h2>Três lugares onde ${s.nome === "Contabilidade" ? "o seu escritório" : (s.masc ? "o seu " : "a sua ") + esc(s.rotulo)} pode deixar dinheiro na mesa <span class="t2">em 2027.</span></h2>
      <div class="pilha" id="pilha">${s.vazamentos.map((v, i) => `
        <article class="folha"><div class="n">${i + 1}</div><div><h3>${esc(v[0])}</h3><p>${esc(v[1])}</p></div>
        <div class="pergunta"><b>Pergunta para hoje:</b> ${esc(v[2])}</div></article>`).join("")}
      </div>
    </div></section>`;

  const simulador = s => `
    <section class="band" id="simulador"><div class="wrap">
      <h2>Quanto crédito de CBS as suas compras geram <span class="t2">ao longo de 2027.</span></h2>
      <p class="lead" style="margin-top:14px">Esse dinheiro volta para quem apura a CBS no regime regular ou no Simples híbrido. No Simples puro, ele não entra na conta.</p>
      <div class="sim">
        <form class="ctrl" id="simForm" novalidate>
          <div class="campo"><label for="compras">${esc(s.sim.rot)}</label>
            <input type="text" id="compras" inputmode="numeric" autocomplete="off" value="R$ ${brl(s.sim.ex)}">
            <span class="ajuda">Média por mês, sem centavos.</span></div>
          <div class="campo"><span class="lbl" id="mixRot">Quanto disso vem de fornecedores fora do Simples</span>
            <div class="seg" role="tablist" aria-labelledby="mixRot">${[30, 60, 100].map(p => `<button type="button" role="tab" data-p="${p}" aria-selected="${p === 60}">${p}%</button>`).join("")}</div>
            <span class="ajuda">Fornecedor do Simples gera crédito menor; aqui ele fica de fora.</span></div>
          <p class="small" style="line-height:1.5">Passe o dedo ou o mouse no gráfico para ver mês a mês.</p>
        </form>
        <div class="dado">
          <div class="cab"><div><div class="tit"><i>${svg("linha", 14)}</i>Crédito de CBS acumulado em 2027</div><div class="valor" id="simAno">R$ 0</div></div>
            <span class="chip" id="simMes">R$ 0/mês</span></div>
          <div class="legenda"><span><i class="l1"></i>Seus fornecedores</span><span><i class="l2"></i>Se 100% fossem fora do Simples</span></div>
          <div class="plot" id="plot"><svg viewBox="0 0 840 380" role="img" aria-label="Crédito de CBS acumulado ao longo de 2027"></svg><div class="tip"></div></div>
          <p class="premissas">Estimativa: compras × parte de fornecedores fora do Simples × 10,5%, a alíquota de referência da CBS para 2027 fixada pelo Senado (Resolução nº 61/2026). Não considera reduções do seu setor, IBS nem compras sem direito a crédito. A conta oficial, nota por nota, roda no motor da calculadora no plano Pro.</p>
        </div>
      </div>
    </div></section>`;

  const transicao = () => `
    <section class="band" id="transicao"><div class="wrap">
      <h2>Não acaba em janeiro. <span class="t2">A troca vai até 2033.</span></h2>
      <p class="lead" style="margin-top:14px">A CBS entra inteira em 2027. O IBS substitui ICMS e ISS aos poucos, de 2029 a 2033. Cada ano pede uma revisão de preço e de contrato.</p>
      <div class="dado transicao" id="trans">
        <div class="cab"><div><div class="tit"><i>${svg("barras", 14)}</i>Transição da reforma (LC 214/2025)</div><div class="valor">100% em 2027</div></div>
          <div class="seg" role="tablist" aria-label="Tributo">${[["cbs", "CBS"], ["ibs", "IBS"]].map(([k, r], i) => `<button type="button" role="tab" data-k="${k}" aria-selected="${i === 0}">${r}</button>`).join("")}</div></div>
        <div class="colunas"></div>
      </div>
    </div></section>`;

  const assistente = s => `
    <section class="band" id="assistente"><div class="wrap" style="text-align:center">
      <h2>Pergunte como perguntaria <span class="t2">ao seu contador.</span></h2>
      <p class="lead" style="margin:14px auto 0">O assistente responde no contexto ${s.masc ? "do seu" : "da sua"} ${esc(s.rotulo)} e, no Pro e no Plus, faz a conta no motor oficial.</p>
      <div class="chat" style="text-align:left"><div class="msgs" id="msgs"></div>
        <div class="campo-ia" aria-hidden="true"><span>Pergunte sobre CBS, IBS, Simples ou suas notas…</span><span class="enviar">${svg("seta", 16)}</span></div></div>
      <p class="small" style="margin-top:12px">Exemplo de conversa.</p>
    </div></section>`;

  const comoFunciona = () => `
    <section class="band" id="como"><div class="wrap">
      <h2>Como isso chega <span class="t2">no seu negócio.</span></h2>
      <div class="timeline" id="tl"><div class="trilho"><div class="cheio"></div></div>
        ${[
          ["Primeiro passo", "Conversa de diagnóstico no WhatsApp", "Você conta o tipo de negócio, o regime e o sistema que usa. A gente indica o plano que faz sentido, inclusive o mais barato."],
          ["A base", "Motor de cálculo oficial", "A Calculadora de Tributos que a Receita Federal publicou em código aberto: CBS, IBS e Imposto Seletivo, regime regular e Simples Nacional, com as tabelas de CST, cClassTrib, NCM e NBS."],
          ["Básico", "Skill do seu setor em qualquer IA", "Um arquivo com as regras, as perguntas e o checklist do seu tipo de negócio, para colar no ChatGPT, Claude ou Gemini."],
          ["Pro", "Assistente ligado à calculadora", "A IA conversa com você e chama o motor oficial para cada conta, confere o XML das notas e aponta classificação errada."],
          ["Plus", "Painel, bot e integração", "Painel do mês, alertas e consultas pelo WhatsApp, e ligação com o seu ERP ou emissor de nota."]
        ].map(m => `<div class="marco"><span class="bola"></span><span class="eti">${m[0]}</span><h3>${m[1]}</h3><p>${m[2]}</p></div>`).join("")}
      </div>
    </div></section>`;

  const planos = msg => `
    <section class="band" id="planos"><div class="wrap">
      <h2>Três formas de começar. <span class="t2">Suba quando fizer sentido.</span></h2>
      <p class="lead" style="margin-top:14px">Pro e Plus são mensais porque o motor, as tabelas e a IA rodam e são atualizados todo mês.</p>
      <div class="planos">${D.planos.map(p => `
        <article class="plano ${p.destaque ? "destaque" : ""}">
          ${p.destaque ? '<span class="selo">Conta oficial</span>' : ""}
          <h3>${p.nome}</h3>
          <div class="preco">${p.preco}<small>${p.periodo}</small></div>
          <p class="para">${esc(p.para)}</p>
          <ul>${p.itens.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
          ${p.checkout
            ? `<a class="btn btn-dark" href="${esc(p.checkout)}" target="_blank" rel="noopener">${p.periodo.startsWith("/") ? "Assinar o" : "Comprar o"} ${esc(p.nome)}</a>
               <a class="btn-link" href="${wa(`${msg} Tenho uma dúvida sobre o plano ${p.nome}.`)}" target="_blank" rel="noopener">${svg("wa", 15)}Tirar dúvida no WhatsApp</a>`
            : btnWA(`${msg} Tenho interesse no plano ${p.nome}.`, "Quero o " + p.nome, p.destaque ? "btn-dark" : "btn-soft")}
        </article>`).join("")}
      </div>
    </div></section>`;

  const faq = () => `
    <section class="band" id="duvidas"><div class="wrap">
      <h2>Antes de você perguntar.</h2>
      <div class="faq">${D.faq.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("")}</div>
    </div></section>`;

  const fecho = msg => `
    <section class="band fecho"><div class="wrap"><div class="caixa">
      <h2>Dezembro é o último mês <span class="t2">para decidir com calma.</span></h2>
      <p class="lead">Me chama no WhatsApp. Numa conversa curta você descobre o que muda no seu caso e qual plano faz sentido. Se nenhum fizer, eu te digo.</p>
      ${btnWA(msg, "Quero ver a minha conta")}
    </div></div></section>
    <footer><div class="wrap">
      <div class="links">${Object.entries(D.setores).map(([id, s]) => `<a href="#${id}">${esc(s.nome)}</a>`).join("")}</div>
      <p>${C.marca} é um produto independente e não tem vínculo com a Receita Federal. Usamos o código aberto da Calculadora de Tributos publicado pela Receita Federal sob licença MIT.</p>
      <p>Os números desta página são estimativas ilustrativas com base na LC 214/2025 e na alíquota de referência da CBS de 10,5% fixada pelo Senado para 2027. Não substituem a análise do seu contador.</p>
    </div></footer>
    <div class="fixo-wa">${btnWA(msg, "Falar no WhatsApp")}</div>`;

  /* ── páginas ────────────────────────────────────────── */
  function paginaSetor(id, s) {
    const alvo = id === "contabilidade" ? "carteira" : id === "servicos" ? "empresa" : s.rotulo;
    return `
      <section class="hero"><div class="wrap grid">
        <div>
          <span class="tag appear"><i></i>Reforma Tributária · ${esc(s.nome)}</span>
          <h1 class="appear" style="--d:.08s">${dois(s.h1)}</h1>
          <p class="lead appear" style="--d:.16s">${esc(s.sub)}</p>
          <div class="acts appear" style="--d:.24s">${btnWA(s.msg, (s.masc ? "Ver a conta do meu " : "Ver a conta da minha ") + alvo)}<a class="btn btn-white" href="#simulador">Simular agora</a></div>
          ${prazos()}
        </div>
        ${status(s.nome)}
      </div></section>
      <section class="band preencher" style="padding-top:24px"><div class="wrap"><p id="frase">${esc(s.frase)}</p></div></section>
      ${pilha(s)}${simulador(s)}${transicao()}${assistente(s)}${comoFunciona()}${planos(s.msg)}${faq()}${fecho(s.msg)}`;
  }

  function paginaInicio() {
    const ss = Object.entries(D.setores);
    return `
      <section class="hero"><div class="wrap grid">
        <div>
          <span class="tag appear"><i></i>A CBS começa em 1º de janeiro de 2027</span>
          <h1 class="troca appear" style="--d:.08s">Sua <span class="janela"><span class="fita">${["academia", "imobiliária", "empresa", "contabilidade", "academia"].map(w => `<span>${w}</span>`).join("")}</span></span><br><span class="t2">já sabe quanto vai pagar em 2027?</span></h1>
          <p class="lead appear" style="--d:.16s">PIS e Cofins saem em janeiro e a CBS entra com alíquota de referência de 10,5%, fixada pelo Senado. O Radar 2027 usa o motor de cálculo que a Receita abriu em código aberto e entrega a conta do seu negócio numa IA que fala a sua língua.</p>
          <div class="acts appear" style="--d:.24s">${btnWA(MSG_GERAL, "Ver a minha conta")}<a class="btn btn-white" href="#setores">Escolher meu setor</a></div>
          ${prazos()}
        </div>
        ${status("Seu negócio")}
      </div></section>
      <section class="band" id="setores" style="padding-top:24px"><div class="wrap">
        <h2>Escolha o seu setor. <span class="t2">Cada um perde dinheiro num lugar diferente.</span></h2>
        <div class="setores">${ss.map(([id, s]) => `<a class="setor" href="#${id}"><span class="ic">${svg(s.icone)}</span><h3>${esc(s.nome)}</h3><p>${esc(s.card)}</p><span class="ir">Ver a conta →</span></a>`).join("")}</div>
      </div></section>
      <section class="band preencher"><div class="wrap"><p id="frase">O imposto novo não espera você entender. Em janeiro ele já está na nota, no preço e no caixa.</p></div></section>
      ${transicao()}${comoFunciona()}${planos(MSG_GERAL)}${faq()}${fecho(MSG_GERAL)}`;
  }

  /* ── comportamento ─────────────────────────────────── */
  function simular() {
    const inp = document.getElementById("compras"), plot = document.getElementById("plot");
    if (!inp) return;
    const estado = { pct: .6, mensal: p => (parseInt(inp.value.replace(/\D/g, ""), 10) || 0) * p * C.aliquotaCBS };
    const grafico = COMP.linha(plot, estado);
    const ano = document.getElementById("simAno"), mes = document.getElementById("simMes");
    const atualizar = replay => {
      const m = estado.mensal(estado.pct);
      ano.textContent = "R$ " + brl(Math.round(m * 12));
      mes.textContent = "R$ " + brl(Math.round(m)) + "/mês";
      replay ? grafico.replay() : grafico.redesenhar();
    };
    inp.addEventListener("input", () => {
      const n = parseInt(inp.value.replace(/\D/g, ""), 10);
      inp.value = isNaN(n) ? "" : "R$ " + brl(Math.min(n, 999999999));
      atualizar(false);
    });
    document.querySelectorAll("#simForm .seg button").forEach(b => b.addEventListener("click", () => {
      estado.pct = +b.dataset.p / 100;
      document.querySelectorAll("#simForm .seg button").forEach(o => o.setAttribute("aria-selected", o === b));
      atualizar(true);
    }));
    document.getElementById("simForm").addEventListener("submit", e => e.preventDefault());
    atualizar(false);
    FX.aoVer(plot, () => grafico.replay());
  }

  function conversa(s) {
    const box = document.getElementById("msgs");
    if (!box) return;
    FX.aoVer(box, () => {
      box.innerHTML = `<div class="bolha eu">${esc(s.chat.q)}</div><div class="bolha ia"><span class="digitando"><i></i><i></i><i></i></span></div>`;
      setTimeout(() => {
        const [ini, ...itens] = s.chat.a, fim = itens.pop();
        box.lastElementChild.innerHTML = `${esc(ini)}<ol>${itens.map(i => `<li>${esc(i)}</li>`).join("")}</ol><p style="margin-top:8px">${esc(fim)}</p>`;
      }, 1400);
    });
  }

  function montar() {
    const id = location.hash.slice(1), s = D.setores[id];
    if (!s && id && raiz.dataset.pagina) return;        /* âncora interna: o clique já rolou */
    FX.limpar();
    raiz.innerHTML = s ? paginaSetor(id, s) : paginaInicio();
    raiz.dataset.pagina = s ? id : "inicio";
    document.title = s ? `${C.marca} · ${s.nome}` : `${C.marca} · Reforma Tributária`;
    document.querySelectorAll(".top nav a").forEach(a => a.setAttribute("aria-current", a.getAttribute("href") === "#" + (s ? id : "") ? "page" : "false"));
    const topoBtn = document.querySelector(".top .btn"); if (topoBtn) topoBtn.href = wa(s ? s.msg : MSG_GERAL);
    window.scrollTo(0, 0);

    FX.contador(document.getElementById("contador"), C.inicioCBS);
    const st = document.getElementById("status"); COMP.status(st, st.dataset.setor);
    FX.preencher(document.getElementById("frase"));
    FX.timeline(document.getElementById("tl"));
    FX.troca(document.querySelector(".troca"));
    const p = document.getElementById("pilha"); if (p) FX.pilha(p);
    const t = document.getElementById("trans"); if (t) COMP.colunas(t);
    document.querySelectorAll(".btn").forEach(FX.elastico);
    simular();
    if (s) conversa(s);
  }

  document.addEventListener("click", e => {
    const l = e.target.closest('a[href^="#"]');
    if (!l) return;
    const h = l.getAttribute("href").slice(1);
    if (h && !D.setores[h]) {
      const alvo = document.getElementById(h);
      if (alvo) { e.preventDefault(); alvo.scrollIntoView({ behavior: "smooth" }); }
    }
  });
  window.addEventListener("hashchange", montar);
  montar();
}
