/* Conteúdo do Radar Jurídico 2027 (advocacia).
   Dois pilares: Tributário (motor de cálculo oficial de código aberto da Receita Federal)
   e Leis (base aberta ctresb/leis: Constituição, normas federais e estaduais em Markdown).
   Regras de copy: sem resultado inventado, sem depoimento, sem prazo falso, sem prometer desfecho de causa.
   A ferramenta apoia o advogado; não substitui a análise dele. */
window.RADAR = {
  modo: "juridico",
  statusTitulo: "Caso em andamento",
  config: {
    marca: "Radar Jurídico",
    whatsapp: "5521983120628",
    aliquotaCBS: 0.105,          /* referência fixada pelo Senado para 2027 (Resolução nº 61/2026) */
    reducaoAdv: 0.30,            /* LC 214/2025, art. 127: redução de 30% para a advocacia e outras profissões regulamentadas */
    pisCofinsPresumido: 0.0365,  /* PIS 0,65% + Cofins 3% no Lucro Presumido (cumulativo) */
    inicioCBS: "2027-01-01T00:00:00-03:00",
    prazos: [
      { data: "2026-12-20T23:59:59-03:00", rot: "Último dia para o Simples desistir do híbrido" }
    ]
  },

  passos: [
    ["Leitura do caso", "Lendo contrato, notas e regime do cliente", "Caso lido", ["Contrato, notas fiscais e regime tributário do cliente", "Pontos que a reforma alcança são marcados"]],
    ["Busca na base de leis", "Procurando os artigos aplicáveis", "Artigos encontrados", ["Constituição, LC 214/2025, LC 227/2026 e lei estadual", "Cada artigo vem com o link da fonte oficial"]],
    ["Cálculo oficial", "Rodando a calculadora da Receita", "Conta feita por operação", ["CBS, IBS e Imposto Seletivo pelo motor de código aberto", "Simples puro × híbrido quando o cliente é do Simples"]],
    ["Rascunho com fontes", "Montando o resumo para o cliente", "Rascunho pronto", ["Linguagem do cliente, com a conta aberta", "Cada afirmação aponta para o artigo"]],
    ["Revisão do advogado", "Aguardando sua revisão", "Pronto para enviar", ["Nada sai sem você aprovar", "Você ajusta, assina e envia"]]
  ],

  pilares: [
    { tit: "Tributário", txt: "O motor de cálculo oficial da Reforma Tributária, publicado pela Receita Federal em código aberto: CBS, IBS e Imposto Seletivo por operação, regime regular e Simples Nacional, com as tabelas de CST e cClassTrib." },
    { tit: "Leis", txt: "A base aberta de legislação brasileira em Markdown, com a Constituição e mais de 320 mil normas federais e estaduais. O assistente busca o artigo, cita a fonte oficial e mostra o texto antes de você usar." }
  ],

  planos: [
    { id: "basico", nome: "Básico", preco: "R$ 9,90", periodo: "pagamento único",
      checkout: "https://pay.kiwify.com.br/Y9I1hAj",  /* checkout Kiwify; vazio = botão vai para o WhatsApp */
      para: "Para o advogado que quer responder sobre a reforma hoje, na IA que já usa.",
      itens: [
        "Skill jurídica da reforma: CBS, IBS, Simples híbrido, ITCMD e contratos até 2033 (arquivo .md)",
        "Agente pronto para o ChatGPT, Claude ou Gemini, com a ficha do seu escritório",
        "Tutorial em PDF: que dados juntar, qual modelo usar e como montar em 20 minutos",
        "Respostas com artigo citado, conta mostrada e redação de cláusula a pedido"
      ] },
    { id: "pro", nome: "Pro", preco: "R$ 69,90", periodo: "/mês", destaque: true,
      checkout: "https://pay.kiwify.com.br/GTM0xel",
      para: "Para o escritório que quer a conta oficial e a lei citada no mesmo lugar.",
      itens: [
        "Tudo do Básico",
        "Assistente ligado à calculadora oficial e à base de leis, com citação de artigo e link da fonte",
        "Simulação Simples puro × híbrido por cliente, com relatório em PDF com a marca do escritório",
        "Comparador de versões: o que mudou em uma lei, artigo por artigo",
        "Gerador de cláusulas e de rascunho de parecer com as fontes anexadas",
        "Conferência das notas do cliente (CST e cClassTrib)"
      ] },
    { id: "plus", nome: "Plus", preco: "R$ 270", periodo: "/mês",
      para: "Para o escritório que quer transformar a reforma em carteira recorrente.",
      itens: [
        "Tudo do Pro",
        "Monitor legislativo: alerta no WhatsApp quando muda uma norma que você acompanha",
        "Painel da carteira: regime, risco e prazos de cada cliente na transição",
        "Bot de triagem no WhatsApp do escritório, que passa para o advogado na hora certa",
        "Calculadora com a marca do escritório para oferecer aos clientes",
        "Integração com o sistema jurídico que você já usa"
      ] }
  ],

  faq: [
    ["A IA vai dar parecer no meu lugar?",
     "Não. O Radar Jurídico faz a busca, a conta e o rascunho com as fontes; a análise, a assinatura e a responsabilidade continuam sendo do advogado. Nada sai para o cliente sem a sua revisão."],
    ["De onde vem a legislação?",
     "Da base aberta ctresb/leis, que converte em Markdown a legislação publicada nas fontes oficiais. Cada artigo citado vem com o link da fonte, porque o texto da base é informativo e não substitui o Diário Oficial. Há lacunas conhecidas, como leis estaduais do RJ ainda não coletadas, e o assistente avisa quando não encontra a norma."],
    ["E a calculadora tributária?",
     "É a Calculadora de Tributos que a Receita Federal publicou em código aberto, sob licença MIT. O Radar Jurídico é independente e não tem vínculo com a Receita Federal."],
    ["Serve para o meu próprio escritório?",
     "Sim. A advocacia tem redução de 30% na CBS e no IBS (LC 214/2025, art. 127), mas a conta muda bastante conforme o regime. O simulador desta página mostra a diferença entre o PIS/Cofins de hoje e a CBS de 2027 para os seus honorários."],
    ["Qual é a alíquota da CBS em 2027?",
     "O Senado fixou a alíquota de referência em 10,5% (Resolução nº 61/2026), abaixo dos 11,3% calculados pelo TCU. As estimativas desta página já usam esse valor. Nos planos mensais, as tabelas acompanham as publicações oficiais."],
    ["Quanto tempo leva para começar?",
     "O Básico é entregue logo após o pagamento. Pro e Plus começam com uma conversa curta no WhatsApp para entender a sua área e o seu sistema."]
  ],

  setores: {
    tributario: {
      nome: "Tributário", rotulo: "escritório tributário", masc: true, icone: "balanca",
      card: "A carteira inteira vai pedir parecer sobre 2027 ao mesmo tempo.",
      h1: "Seus clientes vão pedir parecer sobre 2027|e a conta precisa sair da calculadora oficial.",
      sub: "CBS, IBS, Simples puro ou híbrido, regimes específicos: cada cliente vai querer uma resposta fundamentada e com número. O Radar Jurídico junta a calculadora oficial da Receita e a base de leis para você responder com o artigo e a conta.",
      frase: "Parecer sobre a reforma sem a conta oficial vira opinião. Com a conta e o artigo, vira trabalho que o cliente paga.",
      vazamentos: [
        ["Consulta repetida que não escala",
         "Até 20 de dezembro, empresa do Simples que optou pelo híbrido ainda pode desistir, e a escolha é irretratável. Responder cliente por cliente, à mão, consome a semana inteira do escritório.",
         "Quantos clientes do Simples o escritório atende hoje?"],
        ["Parecer sem número oficial",
         "A Receita abriu o motor de cálculo da reforma: CBS, IBS e Imposto Seletivo por operação, com a classificação de cada item. Parecer que mostra essa conta resiste melhor à pergunta do cliente e do fisco.",
         "Seus pareceres de reforma trazem a conta por operação?"],
        ["Legislação que muda debaixo do parecer",
         "LC 214/2025, LC 227/2026, resoluções do Comitê Gestor e leis estaduais seguem mudando. Saber exatamente qual artigo mudou, e quando, é o que separa a atualização do retrabalho.",
         "Como o escritório acompanha hoje as alterações da LC 214?"]
      ],
      chat: { q: "Cliente do Simples, prestador de serviço para empresas grandes. Vale desistir do híbrido até 20/12?",
        a: ["Vou montar a resposta com conta e fonte:", "Regra: no híbrido, CBS e IBS saem do DAS e são apurados pelo regime regular, com direito a crédito (LC 214/2025; manual de opção do Simples).", "Conta: rodo as duas formas na calculadora oficial com o faturamento e as compras dos últimos 12 meses.", "Ponto de decisão: cliente que vende para empresa no regime regular tende a ganhar competitividade no híbrido, porque gera crédito maior para o comprador.", "Me passa o faturamento, as compras e o perfil dos clientes dele que eu deixo o rascunho pronto para a sua revisão."] },
      msg: "Oi! Vi a página do Radar Jurídico para escritórios tributários e quero entender como funciona."
    },

    empresarial: {
      nome: "Empresarial", rotulo: "escritório empresarial", masc: true, icone: "predio",
      card: "Reorganização, contrato social e cadeia de fornecedores entram em revisão.",
      h1: "A reforma vai mexer na estrutura dos seus clientes|antes de mexer no imposto deles.",
      sub: "Crédito de CBS e IBS, escolha de fornecedor, reorganização societária e contratos recorrentes: o cliente empresarial vai rever a estrutura inteira. O Radar Jurídico entrega a lei citada e a conta oficial para cada decisão.",
      frase: "Em 2027, escolher fornecedor também é escolher quanto crédito de imposto a empresa vai aproveitar.",
      vazamentos: [
        ["Fornecedor escolhido sem olhar o crédito",
         "No regime regular, o cliente abate a CBS e o IBS que paga ao fornecedor. Fornecedor no Simples puro gera crédito menor. A revisão da cadeia vira trabalho jurídico e contratual.",
         "Seus clientes já pediram revisão de contratos com fornecedores?"],
        ["Reorganização feita com a regra antiga",
         "Holding, incorporação e mudança de regime decididas agora atravessam toda a transição até 2033. A conta que justificava a estrutura em 2025 pode não fechar em 2027.",
         "Quantas estruturas societárias da carteira foram pensadas antes da LC 214?"],
        ["Contrato recorrente sem cláusula tributária",
         "Prestação de serviço, fornecimento e licença de longo prazo precisam prever o que acontece quando o tributo muda no meio do contrato.",
         "Os modelos de contrato do escritório já têm cláusula de reequilíbrio tributário?"]
      ],
      chat: { q: "Cliente quer trocar fornecedores do Simples por fornecedores do regime regular por causa do crédito. Como fundamento?",
        a: ["Organizo em três partes:", "Regra do crédito: no regime regular, o adquirente aproveita a CBS e o IBS destacados; do fornecedor no Simples, o crédito é o valor recolhido dentro do DAS (LC 214/2025).", "Conta: comparo o custo líquido de cada fornecedor na calculadora oficial, já descontado o crédito.", "Contrato: verifico prazo, multa de rescisão e cláusula de revisão de preço dos contratos atuais.", "Me manda a lista de fornecedores e os contratos que eu preparo o quadro comparativo para a sua revisão."] },
      msg: "Oi! Vi a página do Radar Jurídico para escritórios de direito empresarial e quero entender como funciona."
    },

    imobiliario: {
      nome: "Imobiliário", rotulo: "escritório imobiliário", masc: true, icone: "casa",
      card: "Compra, venda e aluguel ganham regime próprio na reforma.",
      h1: "Operações com imóveis têm regime próprio na reforma|e o contrato de hoje vai atravessar a transição inteira.",
      sub: "Venda, locação, incorporação e administração de imóveis têm regras específicas de CBS e IBS. O Radar Jurídico encontra o artigo certo e faz a conta oficial de cada operação do seu cliente.",
      frase: "Contrato de locação assinado hoje começa num sistema de impostos e termina em outro.",
      vazamentos: [
        ["Regime específico aplicado como regra geral",
         "Operações com bens imóveis têm tratamento próprio, com reduções que não se aplicam sozinhas. Estruturar a operação sem olhar o regime específico é pagar como se ele não existisse.",
         "Seus clientes de incorporação já simularam a operação no regime novo?"],
        ["Contrato longo sem previsão de tributo",
         "A transição vai de 2027 a 2033. Locação, compra e venda a prazo e administração assinadas agora passam por várias mudanças sem cláusula que preveja o reajuste.",
         "Os contratos padrão dos seus clientes tratam da mudança de tributo?"],
        ["Imóvel em holding sem revisão",
         "A LC 227/2026 mudou a forma de avaliar participações para o ITCMD, aproximando a base do valor real do patrimônio. Estruturas de holding imobiliária precisam ser revistas com a regra nova.",
         "Quantas holdings imobiliárias da carteira foram revistas em 2026?"]
      ],
      chat: { q: "Cliente vai lançar um empreendimento em 2027. O que muda para ele na venda das unidades?",
        a: ["Divido em lei, conta e contrato:", "Lei: localizo no regime específico de bens imóveis da LC 214/2025 os artigos de incorporação e venda, com o link da fonte.", "Conta: simulo a venda de uma unidade na calculadora oficial, com as reduções aplicáveis.", "Contrato: reviso o modelo de promessa de compra e venda para a transição até 2033.", "Me passa o VGV estimado e o cronograma de vendas que eu deixo o rascunho pronto para a sua revisão."] },
      msg: "Oi! Vi a página do Radar Jurídico para escritórios de direito imobiliário e quero entender como funciona."
    },

    sucessoes: {
      nome: "Sucessões", rotulo: "escritório de família e sucessões", masc: true, icone: "familia",
      card: "ITCMD progressivo e base pelo valor de mercado mudam o planejamento.",
      h1: "O ITCMD ficou progressivo em todo o país|e o planejamento sucessório precisa ser refeito.",
      sub: "A EC 132 tornou o ITCMD obrigatoriamente progressivo e a LC 227/2026 trouxe a base pelo valor de mercado e regras para bens no exterior. O Radar Jurídico cruza a lei federal com a lei do estado do cliente e mostra o artigo de cada ponto.",
      frase: "Planejamento sucessório feito com a regra antiga pode custar à família justamente o que ele prometia economizar.",
      vazamentos: [
        ["Alíquota única que vai deixar de existir",
         "Com a progressividade obrigatória, quanto maior o quinhão, maior a alíquota. Os estados estão adaptando suas leis, e o planejamento precisa acompanhar a lei do estado do cliente.",
         "A lei de ITCMD do estado dos seus clientes já foi adaptada?"],
        ["Base de cálculo pelo valor contábil",
         "A LC 227/2026 determina que a base seja o valor de mercado e mudou a avaliação de participações societárias. Doação de quotas avaliada pelo critério antigo pode estar subdimensionada.",
         "Quantas doações de quotas da carteira usaram o valor patrimonial contábil?"],
        ["Bens no exterior fora do planejamento",
         "A LC 227/2026 regulou a cobrança do ITCMD sobre bens e heranças no exterior. Estruturas que contavam com a falta de lei precisam ser revistas.",
         "Algum cliente tem patrimônio fora do Brasil?"]
      ],
      chat: { q: "Cliente quer doar quotas da holding familiar para os filhos ainda este ano. O que mudou?",
        a: ["Separo o que é federal e o que é estadual:", "Federal: a LC 227/2026 trata da progressividade obrigatória e do critério de avaliação das participações; trago os artigos com o link da fonte.", "Estadual: busco a lei de ITCMD do estado do cliente na base e confiro se já foi adaptada. Se a base não tiver a lei do estado, eu aviso.", "Conta: comparo a doação agora com o cenário da tabela progressiva.", "Me diz o estado, o valor estimado das quotas e o número de donatários que eu preparo o rascunho para a sua revisão."] },
      msg: "Oi! Vi a página do Radar Jurídico para escritórios de família e sucessões e quero entender como funciona."
    },

    contratos: {
      nome: "Contratos", rotulo: "escritório de contratos", masc: true, icone: "contrato",
      card: "Todo contrato longo vai precisar de cláusula tributária nova.",
      h1: "Todo contrato que passa de 2027|vai precisar de uma cláusula que ainda não está nele.",
      sub: "Preço com imposto destacado, crédito para o comprador e transição até 2033: contratos de prestação, fornecimento e locação precisam prever a mudança. O Radar Jurídico gera a cláusula com a fonte e calcula o efeito no preço.",
      frase: "Contrato sem cláusula tributária transfere para uma das partes um custo que ninguém negociou.",
      vazamentos: [
        ["Preço sem dizer se o tributo está dentro ou fora",
         "Na CBS e no IBS o tributo é calculado por fora e destacado no documento. Contrato que fala só em preço final abre discussão sobre quem absorve a diferença.",
         "Os modelos do escritório definem se o preço inclui ou não o tributo?"],
        ["Reequilíbrio que só cobre a inflação",
         "Cláusula de reajuste por índice não cobre mudança de tributo. A transição de 2027 a 2033 traz mudanças de alíquota quase todo ano.",
         "Seus contratos têm gatilho de revisão por mudança tributária?"],
        ["Cliente que perde negócio pelo crédito",
         "Comprador no regime regular aproveita crédito do que paga. Fornecedor que não mostra isso na proposta perde a concorrência sem saber por quê.",
         "Seus clientes fornecedores já mostram o crédito gerado nas propostas?"]
      ],
      chat: { q: "Preciso de uma cláusula de reequilíbrio tributário para um contrato de prestação de serviços de 36 meses.",
        a: ["Monto em três blocos:", "Preço: deixo explícito que o valor não inclui CBS e IBS, que serão destacados no documento fiscal (LC 214/2025).", "Gatilho: mudança de alíquota, criação, extinção ou alteração de base dos tributos dá direito à revisão do preço, com prazo para a outra parte responder.", "Transição: cito o cronograma de 2027 a 2033 e a regra para os períodos de convivência entre tributos antigos e novos.", "Me passa o contrato que eu adapto a cláusula ao texto e marco os pontos para a sua revisão."] },
      msg: "Oi! Vi a página do Radar Jurídico para escritórios de contratos e quero entender como funciona."
    }
  }
};
