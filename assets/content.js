/* Conteúdo da landing Radar 2027.
   Tudo o que muda de setor para setor mora aqui. Para trocar textos, preços ou o número
   do WhatsApp, edite só este arquivo.
   Regras de copy: nada de número de resultado inventado, nada de depoimento, nada de prazo falso.
   Os prazos abaixo são oficiais (Senado, Comitê Gestor do Simples, LC 214/2025). */
window.RADAR = {
  config: {
    marca: "Radar 2027",
    whatsapp: "5521983120628",  /* DDI + DDD + número, só dígitos */
    aliquotaCBS: 0.113,      /* referência proposta pelo TCU para 2027; o Senado decide até 15/12/2026 */
    inicioCBS: "2027-01-01T00:00:00-03:00",
    prazos: [
      { data: "2026-12-15T23:59:59-03:00", rot: "Senado fixa a alíquota da CBS" },
      { data: "2026-12-20T23:59:59-03:00", rot: "Último dia para o Simples desistir do híbrido" },
      { data: "2027-01-01T00:00:00-03:00", rot: "CBS começa a ser cobrada" }
    ]
  },

  planos: [
    { id: "basico", nome: "Básico", preco: "R$ 69,90", periodo: "pagamento único",
      checkout: "",  /* link do checkout da Kiwify; vazio = botão vai para o WhatsApp */
      para: "Para quem quer entender a própria conta hoje, na IA que já usa.",
      itens: [
        "Skill da Reforma Tributária com as regras do seu setor (arquivo .md)",
        "Agente pronto para o ChatGPT, Claude ou Gemini, com a ficha da sua empresa",
        "Tutorial em PDF: que dados juntar, qual modelo usar e como montar em 20 minutos",
        "Contas mostradas, lei citada e prazos de 2027 em português simples"
      ] },
    { id: "pro", nome: "Pro", preco: "R$ 270,90", periodo: "/mês", destaque: true,
      para: "Para quem quer a conta oficial, nota por nota, sem instalar nada.",
      itens: [
        "Tudo do Básico",
        "Assistente tributário conectado ao motor de cálculo oficial (código aberto da Receita)",
        "Cálculo de CBS, IBS e Imposto Seletivo por operação",
        "Conferência do XML das suas notas e da classificação (CST e cClassTrib)",
        "Consulta de NCM, NBS e alíquotas de referência",
        "Implantação feita por nós"
      ] },
    { id: "plus", nome: "Plus", preco: "R$ 498", periodo: "/mês",
      para: "Para quem quer tudo isso dentro da operação, todo dia.",
      itens: [
        "Tudo do Pro",
        "Painel com a sua visão tributária e financeira do mês",
        "Bot no WhatsApp para consultar e receber alertas",
        "Integração com o sistema que você já usa (ERP, emissor de nota)",
        "Validações sob medida para o seu negócio"
      ] }
  ],

  faq: [
    ["A Receita já dá a calculadora de graça. Por que pagar?",
     "O motor é gratuito e aberto, e é justamente por isso que ele é a base do Radar. O que você paga é tudo o que fica em volta: instalar, manter atualizado, adaptar ao seu setor, explicar o resultado e ligar com as suas notas e o seu sistema. A calculadora pura pede Java, banco de dados e conhecimento técnico."],
    ["Vocês são da Receita Federal?",
     "Não. O Radar 2027 é um produto independente. Usamos o código aberto da Calculadora de Tributos que a Receita Federal publicou no GitHub sob licença MIT, que permite esse uso."],
    ["Meu contador já cuida disso.",
     "Ótimo, o Radar trabalha a favor dele. O Básico te dá as perguntas certas para levar na próxima conversa; o Pro dá a ele a conta oficial nota por nota, sem retrabalho. A decisão final continua sendo sua com o seu contador."],
    ["IA não erra conta de imposto?",
     "Pode errar, por isso a gente separa as coisas. No Básico a IA explica as regras e mostra o raciocínio, sempre avisando quando é estimativa. No Pro e no Plus quem calcula é o motor oficial, e a IA só explica o resultado."],
    ["E se a alíquota mudar no dia 15 de dezembro?",
     "A alíquota de 2027 só fica definida quando o Senado votar. Nos planos mensais, as tabelas são atualizadas conforme as publicações oficiais. As estimativas desta página usam a proposta do TCU e dizem isso em cada número."],
    ["Quanto tempo leva para começar?",
     "O Básico é entregue logo após o pagamento. Pro e Plus começam com uma conversa de diagnóstico no WhatsApp; o prazo de implantação a gente combina na conversa, depois de ver o seu sistema."]
  ],

  setores: {
    contabilidade: {
      nome: "Contabilidade", rotulo: "escritório contábil", icone: "calc",
      card: "Sua carteira inteira precisa de uma decisão antes de 2027.",
      h1: "Sua carteira inteira vai te perguntar|a mesma coisa em janeiro.",
      sub: "Simples puro ou híbrido? Quanto muda o preço? A nota está certa? O Radar 2027 coloca o motor de cálculo oficial da Reforma no seu escritório, com IA que responde pelo cliente e você só confere.",
      frase: "Em janeiro, o cliente não vai perguntar se você conhece a reforma. Vai perguntar por que ninguém avisou antes.",
      vazamentos: [
        ["Decisão do Simples feita no chute, cliente por cliente",
         "Quem optou pelo IBS e pela CBS fora do DAS tem até 20 de dezembro para desistir, e o cancelamento é irretratável. Fazer essa conta à mão para toda a carteira em duas semanas não fecha.",
         "Quantos clientes seus estão no híbrido sem uma conta documentada que justifique?"],
        ["Classificação errada na nota vira retrabalho e crédito perdido",
         "CST e cClassTrib errados geram nota rejeitada ou crédito que o cliente do seu cliente não aproveita. O motor oficial valida o grupo da nota contra o padrão antes de virar problema.",
         "Quem confere hoje a classificação das notas que seus clientes emitem?"],
        ["Consultoria da reforma que você entrega de graça",
         "Toda pergunta sobre 2027 que você responde no WhatsApp é consultoria. Com o cálculo pronto e explicado, ela vira serviço que o escritório cobra.",
         "Quanto do seu dezembro vai embora respondendo a mesma dúvida?"]
      ],
      sim: { rot: "Compras e despesas mensais do cliente que podem gerar crédito", ex: 80000 },
      chat: { q: "Meu cliente é academia no Simples, fatura uns 90 mil por mês e quase todo cliente dele é pessoa física. Vale ficar no híbrido?",
        a: ["Vou conferir três pontos antes de recomendar:", "Quem compra dele: pessoa física não aproveita crédito, então o principal motivo para sair do DAS fica mais fraco.", "Quanto ele compra com crédito: equipamentos, reforma e energia contam se ele estiver no regime regular.", "Custo de operação: fora do DAS ele passa a apurar CBS e IBS por conta própria.", "Me manda as compras dos últimos 12 meses que eu rodo as duas contas na calculadora oficial."] },
      msg: "Oi! Vi a página do Radar 2027 para escritórios contábeis e quero entender como funciona para a minha carteira."
    },

    academia: {
      nome: "Academias", rotulo: "academia", icone: "peso",
      card: "Mensalidade de 2027 vendida com a conta de 2026.",
      h1: "Sua mensalidade de 2027|está sendo vendida com a conta de 2026.",
      sub: "Plano anual, matrícula, personal, suplemento na recepção: cada coisa entra de um jeito na Reforma Tributária. O Radar 2027 mostra a conta do seu tipo de academia antes de você renovar preço e contrato.",
      frase: "A academia que reajusta depois de descobrir o imposto já perdeu o aluno que fechou o plano anual em dezembro.",
      vazamentos: [
        ["Plano anual com preço travado e imposto novo",
         "O aluno que fecha o anual agora paga o mesmo valor até o fim de 2027. Se a conta tributária mudar no meio do caminho, a diferença sai da sua margem, não do bolso dele.",
         "Seus planos longos têm alguma cláusula para mudança de tributo?"],
        ["Crédito de equipamento e reforma que fica parado",
         "No regime regular, o imposto pago em esteira, reforma e energia vira crédito. No Simples puro, não vira. Para academia, que vende para pessoa física, às vezes o puro ainda compensa, mas isso se decide com a conta, não no achismo.",
         "Você sabe quanto vai comprar em equipamento nos próximos 12 meses?"],
        ["Um preço único para coisas que pagam imposto diferente",
         "Mensalidade é serviço; o suplemento da recepção é mercadoria. Misturar tudo num preço só esconde onde a margem está indo embora.",
         "Quanto da sua receita vem de produto vendido na recepção?"]
      ],
      sim: { rot: "Compras e despesas mensais (equipamentos, manutenção, energia, reforma)", ex: 25000 },
      chat: { q: "Tenho uma academia no Simples com 600 alunos e vou trocar metade dos aparelhos em 2027. Isso muda alguma coisa?",
        a: ["Muda a conta da escolha entre Simples puro e híbrido:", "No híbrido, o imposto destacado na nota dos aparelhos vira crédito para abater a CBS e o IBS que você deve.", "Por outro lado, seus alunos são pessoa física e não usam crédito, então o desconto que o cliente PJ pediria não existe aqui.", "E fora do DAS você passa a apurar CBS e IBS separadamente.", "Me passa o valor da troca e o faturamento mensal que eu monto as duas contas lado a lado."] },
      msg: "Oi! Vi a página do Radar 2027 para academias e quero ver a conta da minha."
    },

    imobiliaria: {
      nome: "Imobiliárias", rotulo: "imobiliária", icone: "casa",
      card: "Contrato assinado hoje atravessa a transição inteira.",
      h1: "O aluguel que você assina hoje|vai atravessar a reforma inteira.",
      sub: "Venda, locação, administração e corretagem de imóveis têm regras próprias na Reforma Tributária. O Radar 2027 mostra como cada operação da sua imobiliária entra na conta, com o motor de cálculo oficial.",
      frase: "Contrato de 30 meses assinado em dezembro de 2026 começa num sistema de impostos e termina em outro.",
      vazamentos: [
        ["Contrato longo sem cláusula para o imposto novo",
         "A transição vai de 2027 a 2033. Contrato de locação e de administração assinado agora passa por várias mudanças de alíquota sem nenhuma previsão de reajuste tributário.",
         "Seus contratos padrão falam o que acontece se o tributo mudar?"],
        ["Regime específico de imóveis aplicado como regra geral",
         "Operações com bens imóveis têm tratamento próprio, com reduções que não entram sozinhas. Classificação genérica na nota significa pagar como se a regra especial não existisse.",
         "Quem classifica hoje as operações na nota da sua imobiliária?"],
        ["Proprietário e inquilino PJ olhando o crédito",
         "Empresa que aluga imóvel vai querer aproveitar o crédito do que paga. Quem souber mostrar isso na proposta sai na frente na hora de captar e fechar contrato comercial.",
         "Quantos dos seus contratos têm empresa de um dos lados?"]
      ],
      sim: { rot: "Despesas mensais da imobiliária que podem gerar crédito (sistemas, marketing, reformas, serviços)", ex: 30000 },
      chat: { q: "Administro 300 contratos de aluguel. O que eu preciso mudar no contrato padrão antes de 2027?",
        a: ["Três pontos para revisar com o seu jurídico:", "Uma cláusula de reajuste ou repasse para mudança de tributo durante a transição, que vai até 2033.", "A separação entre o aluguel em si e a sua taxa de administração, que é serviço da imobiliária.", "Para inquilino empresa, como o tributo aparece no documento, porque ele vai querer o crédito.", "Quer que eu simule um contrato residencial e um comercial no motor oficial?"] },
      msg: "Oi! Vi a página do Radar 2027 para imobiliárias e quero entender o impacto nos meus contratos."
    },

    moda: {
      nome: "Lojas de roupa", rotulo: "loja de roupa", icone: "cabide",
      card: "Etiqueta, margem e fornecedor: tudo muda de conta.",
      h1: "A etiqueta de 2027|não pode ser a de 2026 com um número novo.",
      sub: "Na Reforma Tributária o imposto vem destacado na nota e o crédito das suas compras passa a contar diferente. O Radar 2027 mostra a conta da sua loja, peça por peça, com o motor de cálculo oficial.",
      frase: "Quem só remarca a etiqueta em janeiro está decidindo a margem do ano inteiro no escuro.",
      vazamentos: [
        ["Crédito das compras que você não está contando",
         "No regime regular, a CBS e o IBS pagos na compra das peças viram crédito. Comprar de fornecedor do Simples gera menos crédito que comprar de quem está no regime regular. O mesmo tecido pode sair mais caro.",
         "Você sabe quanto da sua compra vem de fornecedor do Simples?"],
        ["Preço remarcado no chute",
         "Com o imposto destacado na nota, a conta da margem muda. Remarcar tudo com o mesmo percentual ignora que cada linha de produto tem custo e crédito diferentes.",
         "Sua margem é calculada por peça ou por loja inteira?"],
        ["Venda para outras lojas sem mostrar o crédito",
         "Se você vende no atacado ou para outras lojas, seu cliente vai comparar o crédito que cada fornecedor gera. Isso pesa na escolha entre Simples puro e híbrido.",
         "Quanto do seu faturamento vem de venda para CNPJ?"]
      ],
      sim: { rot: "Compras mensais de mercadoria e despesas que podem gerar crédito", ex: 60000 },
      chat: { q: "Tenho duas lojas de roupa no Simples e compro de fábricas que também são do Simples. Isso me prejudica?",
        a: ["Depende de onde você vai ficar em 2027:", "Se continuar no Simples puro, o crédito das compras não entra na sua conta e a origem do fornecedor pesa menos.", "Se for para o híbrido, compra de fornecedor do Simples gera menos crédito que compra de quem está no regime regular.", "Então vale comparar o preço final de cada fornecedor já descontado o crédito.", "Me manda as notas de compra de um mês que eu comparo os fornecedores pela calculadora oficial."] },
      msg: "Oi! Vi a página do Radar 2027 para lojas de roupa e quero ver a conta da minha loja."
    },

    restaurante: {
      nome: "Restaurantes", rotulo: "restaurante", masc: true, icone: "prato",
      card: "Prato e cerveja vão pagar imposto diferente.",
      h1: "No mesmo pedido, o prato e a cerveja|vão pagar imposto diferente.",
      sub: "Bares e restaurantes têm regime próprio na Reforma Tributária: redução de 40% na CBS e no IBS para o que é preparado na casa, e nenhuma redução para a bebida alcoólica. O Radar 2027 separa a conta do seu cardápio com o motor de cálculo oficial.",
      frase: "Quem precifica o cardápio inteiro com a mesma conta paga a mais num lado e cobra a menos no outro.",
      vazamentos: [
        ["Cardápio inteiro com a mesma conta",
         "A redução de 40% vale para a comida preparada na casa e para bebida não alcoólica preparada aí. Bebida alcoólica e produto só revendido ficam de fora. Preço igual para tudo esconde onde a margem some.",
         "Quanto do seu faturamento vem de bebida alcoólica?"],
        ["Crédito de insumo que fica parado",
         "No regime regular, o imposto pago em insumos, gás, energia e equipamentos vira crédito. No Simples puro, não vira. A escolha entre puro e híbrido pesa direto no custo do prato.",
         "Você sabe quanto compra de fornecedor fora do Simples?"],
        ["Cliente empresa que não abate nada",
         "A lei proíbe que a empresa que compra a refeição aproveite crédito da CBS e do IBS. Evento, almoço corporativo e contrato de refeição vão ser negociados com essa conta na mesa.",
         "Quanto do seu movimento vem de empresa, evento ou encomenda?"]
      ],
      sim: { rot: "Compras mensais de insumos, bebidas, gás, energia e manutenção", ex: 45000 },
      chat: { q: "Tenho um restaurante no Simples e metade do faturamento é bebida. A redução de 40% vale pra tudo?",
        a: ["Não vale para tudo, e isso muda o seu preço:", "A redução de 40% é para a comida preparada na casa e para bebida não alcoólica preparada aí.", "Bebida alcoólica fica sem redução.", "No Simples puro essa diferença fica dentro do DAS; no híbrido ela aparece direto na sua apuração.", "Me manda o faturamento separado entre comida e bebida que eu rodo as duas contas na calculadora oficial."] },
      msg: "Oi! Vi a página do Radar 2027 para restaurantes e quero ver a conta do meu."
    },

    servicos: {
      nome: "Serviços B2B", rotulo: "empresa de serviços", icone: "pasta",
      card: "Seu cliente PJ vai escolher fornecedor pelo crédito.",
      h1: "Seu cliente empresa vai escolher fornecedor|pelo crédito que ele gera.",
      sub: "Agência, TI, consultoria, engenharia, marketing: o ISS de hoje dá lugar à CBS e ao IBS, e o seu cliente PJ passa a abater o que você destaca na nota. O Radar 2027 mostra se a sua proposta continua competitiva em 2027.",
      frase: "Em 2027, dois orçamentos com o mesmo preço não vão custar o mesmo para o seu cliente.",
      vazamentos: [
        ["Perder cotação para quem gera mais crédito",
         "Empresa no Lucro Real ou Presumido abate a CBS e o IBS que paga ao fornecedor. Fornecedor no Simples puro gera menos crédito, e o comprador vai perceber na planilha dele.",
         "Quantos dos seus clientes são empresas do Lucro Real ou Presumido?"],
        ["Contrato de 12 a 36 meses sem cláusula tributária",
         "Contrato recorrente assinado agora atravessa anos de transição. Sem previsão de reajuste por mudança de tributo, a diferença sai da sua margem.",
         "Seus contratos recorrentes falam de mudança de tributo?"],
        ["Ferramentas e terceiros que viram crédito",
         "Software, mídia, freelancer PJ, coworking: no regime regular, boa parte disso vira crédito. No Simples puro, não.",
         "Quanto você gasta por mês com ferramentas e terceiros?"]
      ],
      sim: { rot: "Gastos mensais com ferramentas, mídia, terceiros PJ e estrutura", ex: 40000 },
      chat: { q: "Tenho uma agência no Simples e 80% dos meus clientes são empresas grandes. Devo ir para o híbrido?",
        a: ["Seu caso é o mais comum entre os que se beneficiam do híbrido, mas confira três coisas:", "Quanto crédito seus clientes perdem hoje comprando de você no Simples puro.", "Quanto você gasta com mídia, software e terceiros que viraria crédito seu.", "Se a sua equipe dá conta de apurar CBS e IBS fora do DAS.", "Me passa o faturamento e os gastos do último trimestre que eu rodo as duas contas no motor oficial."] },
      msg: "Oi! Vi a página do Radar 2027 para empresas de serviço e quero ver se ainda fico competitivo em 2027."
    }
  }
};
