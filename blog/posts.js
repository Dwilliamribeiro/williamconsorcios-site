/*
  LISTA DE ARTIGOS DO BLOG
  Para publicar um artigo novo: coloque o arquivo .html dele nesta pasta (blog/)
  e adicione um bloco igual aos de baixo NO TOPO da lista (o mais novo primeiro).
  tag: "EUA", "Portugal", "Europa", "Reino Unido", "Irlanda" ou "Geral"
*/
const POSTS = [
  {
    slug: "mandar-dinheiro-dos-eua-para-o-brasil-preciso-declarar",
    titulo: "Mandei dinheiro dos EUA para o Brasil: preciso declarar? IOF, IRS e origem dos recursos",
    resumo: "IOF de 0,38% na chegada, quando declarar no Brasil e no IRS, o limite de US$ 19 mil para doações e o que guardar para comprovar a origem do dinheiro.",
    tag: "EUA",
    data: "2026-12-31"
  },
  {
    slug: "consorcio-imobiliario-recorde-2026-vale-a-pena-morando-fora",
    titulo: "Consórcio imobiliário bate recorde em 2026: vale a pena para quem mora fora?",
    resumo: "1,71 milhão de cotas de imóvel vendidas em 2026. O custo real, um exemplo em dólar, euro e libra, e quando o consórcio vale ou não vale a pena.",
    tag: "Geral",
    data: "2026-12-29"
  },
  {
    slug: "credito-habitacao-negado-portugal-consorcio-imovel-brasil",
    titulo: "Banco negou seu crédito em Portugal? Veja o caminho do consórcio de imóvel no Brasil",
    resumo: "Seus direitos se o banco disser não, a taxa de esforço de 45% e quanto uma parcela de consórcio de imóvel no Brasil pesa no salário em euro.",
    tag: "Portugal",
    data: "2026-12-24"
  },
  {
    slug: "consorcio-sem-juros-parcela-sobe-incc-taxa-de-administracao",
    titulo: "Consórcio não tem juros, mas a parcela sobe? Entenda o INCC e a taxa de administração",
    resumo: "Taxa de administração, fundo de reserva, correção pelo INCC e lance: o custo real do consórcio de imóvel, com a parcela em reais, dólar, euro e libra.",
    tag: "Geral",
    data: "2026-12-22"
  },
  {
    slug: "voltar-ao-brasil-comprar-casa-ganhando-em-euro",
    titulo: "Vai voltar ao Brasil em 2027? Como planejar a casa própria enquanto ainda ganha em euro",
    resumo: "Parcela, lance, mudança e imposto na chegada: o que dá para adiantar em Portugal, e o que não dá para prometer, antes de voltar com a casa encaminhada.",
    tag: "Portugal",
    data: "2026-12-17"
  },
  {
    slug: "saida-fiscal-comprar-imovel-consorcio-no-brasil",
    titulo: "Fez a saída fiscal? Você ainda pode comprar imóvel e fazer consórcio no Brasil",
    resumo: "CPF, conta de não residente, impostos e consórcio: o que muda e o que continua igual para quem mora nos EUA e já deu (ou vai dar) saída fiscal.",
    tag: "EUA",
    data: "2026-12-15"
  },
  {
    slug: "quanto-custa-mandar-euro-para-o-brasil",
    titulo: "Quanto custa mandar euro para o Brasil? IOF, spread e como pagar menos",
    resumo: "Espanha, Itália ou Alemanha: onde está o custo de cada remessa em euro, como comparar pelo VET e como transformar o envio mensal em patrimônio.",
    tag: "Europa",
    data: "2026-12-10"
  },
  {
    slug: "comprar-casa-em-portugal-ou-no-brasil-ganhando-em-euro",
    titulo: "Comprar casa em Portugal ou no Brasil? O que pesa para quem ganha em euro",
    resumo: "Entrada de cerca de € 27 mil, taxa de esforço de 45% e Euribor: o que pesa em Portugal e como fica um consórcio de imóvel no Brasil pago em reais.",
    tag: "Portugal",
    data: "2026-12-08"
  },
  {
    slug: "morando-no-reino-unido-imovel-no-brasil-salario-em-libra",
    titulo: "Mora no Reino Unido? Quanto crédito de imóvel no Brasil o seu salário em libra sustenta",
    resumo: "Libra a R$ 7,27: quanto uma parcela de consórcio de imóvel pesa no salário britânico, os custos reais e os documentos de renda que costumam pedir.",
    tag: "Reino Unido",
    data: "2026-12-03"
  },
  {
    slug: "brasileiros-na-irlanda-patrimonio-no-brasil",
    titulo: "Brasileiros na Irlanda: como começar um patrimônio no Brasil sem precisar voltar",
    resumo: "Euro a R$ 6,06, parcela em reais e custos sem letra miúda: quanto um consórcio de imóvel pesa no salário de quem vive na Irlanda.",
    tag: "Irlanda",
    data: "2026-12-01"
  },
  {
    slug: "brasileiro-no-exterior-pode-fazer-consorcio-de-imovel",
    titulo: "Brasileiro que mora fora pode fazer consórcio de imóvel? CPF, renda e procuração",
    resumo: "O passo a passo para quem mora nos EUA ou na Europa: CPF regular, adesão online, parcelas em reais, comprovação de renda e escritura por procuração.",
    tag: "Geral",
    data: "2026-11-26"
  },
  {
    slug: "dolar-alto-comprar-imovel-no-brasil-morando-nos-eua",
    titulo: "Dólar perto de R$ 6: quanto o seu salário nos EUA vale para comprar imóvel no Brasil",
    resumo: "Quanto o seu dinheiro dos EUA rende em reais hoje, quanto uma parcela de imóvel pesa em dólar e por que planejar pensando num dólar mais baixo.",
    tag: "EUA",
    data: "2026-11-24"
  },
  {
    slug: "consorcio-ou-financiamento-morando-no-exterior",
    titulo: "Consórcio ou financiamento: o que faz mais sentido para quem mora no exterior?",
    resumo: "Juros, câmbio, renda comprovada lá fora e prazo: um comparativo direto para brasileiros nos EUA e na Europa que querem um imóvel no Brasil.",
    tag: "Geral",
    data: "2026-11-19"
  }
];
