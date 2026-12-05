// Prompt do PRÉ DA MATÉRIA: pré-requisitos (pré-pré-matéria) + pré-estudo intensivo de toda a matéria.
// Todo material gerado sai com o título começando por "(Pré) ".

const NUM = ['zero', 'uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez'];
const horas = (min) => (min % 60 === 0 && min / 60 <= 10 ? `${NUM[min / 60]} hora${min === 60 ? '' : 's'}` : `${min} minutos`);
const r5 = (x) => Math.max(5, Math.round(x / 5) * 5);

function opcoes(o = {}) {
  const inc = { req: true, aulas: true, essenciais: true, passos: true, listas: true, ...(o.inc || {}) };
  if (!inc.aulas && !inc.essenciais && !inc.passos && !inc.listas && !inc.req) inc.aulas = true;
  const t1 = Math.max(10, +o.t1 || 60), t2 = Math.max(30, +o.t2 || 180);
  return {
    M: (o.materia || '').trim() || '[MATÉRIA]',
    S: (o.sigla || '').trim() || '[identificador da matéria, ex.: calc3]',
    ementa: (o.ementa || '').trim(), divisao: (o.topicos || '').trim(),
    parte: (o.parte || '').trim(), foco: (o.foco || '').trim(),
    nota: (o.nota || '').trim() || '6,0',
    inc, t1: inc.req ? t1 : 0, t2: inc.aulas || inc.essenciais || inc.passos || inc.listas ? t2 : 0,
    D: (k) => String(o.det?.[k] || '').trim(),
  };
}

/** Distribuição de referência da pré-matéria, proporcional às partes marcadas. */
function distrib(P) {
  const w = [['aulas', 'Aulas, exemplos e checagens', 90], ['essenciais', 'Essenciais', 15], ['passos', 'Passo a passo', 30], ['listas', 'Exercícios e correção', 45]].filter(([k]) => P.inc[k]);
  const tot = w.reduce((a, [, , x]) => a + x, 0);
  const out = w.map(([, l, x]) => [l, r5((x / tot) * P.t2)]);
  const soma = out.reduce((a, [, x]) => a + x, 0);
  if (out.length) out[0][1] += P.t2 - soma;
  return out.map(([l, x]) => `- ${l}: ${x} minutos.`).join('\n');
}

const det = (txt) => (txt ? `\nDETALHES QUE EU QUERO NESTA PARTE: ${txt}\n` : '');

// ---------------- Seções do núcleo (valem no prompt sozinho e dentro do pacote) ----------------
function nucleo(P, n0 = 1) {
  let n = n0 - 1;
  const S = [];
  const T = P.t1 + P.t2;
  const etapas = [P.inc.req && `ETAPA 1 — PRÉ-PRÉ-MATÉRIA (pré-requisitos): no máximo ${P.t1} minutos.`, P.t2 && `ETAPA ${P.inc.req ? 2 : 1} — PRÉ-MATÉRIA: no máximo ${P.t2} minutos.`].filter(Boolean);
  const E2 = P.inc.req ? 2 : 1;
  const partesPre = [P.inc.aulas && 'aulas', P.inc.essenciais && 'essenciais', P.inc.passos && 'passo a passo', P.inc.listas && 'listas de exercícios'].filter(Boolean);

  S.push(`${++n}. OBJETIVO DO MATERIAL

Este material NÃO corresponde ao estudo convencional de uma disciplina universitária ao longo de um semestre. Ele corresponde a uma preparação intensiva anterior ao início da disciplina, cujo objetivo é construir uma primeira camada de conhecimento sobre absolutamente toda a matéria.

Imagine que eu nunca tenha cursado essa disciplina, mas tenha cursado as disciplinas universitárias que constituem seus pré-requisitos.

Imagine também que eu tenha uma prova final abrangendo toda a matéria daqui a exatamente ${horas(P.t2 || T)} e que meu objetivo seja obter uma nota ${P.nota} de 10,0.

Construa o material a partir dessa perspectiva.

Ao terminar o pré-estudo, quero:

- Conhecer todos os tópicos e subtópicos da disciplina.
- Compreender intuitivamente os principais conceitos de cada assunto.
- Entender por que cada conceito existe e para que serve.
- Conhecer as principais fórmulas, suas hipóteses e condições de aplicação.
- Saber reconhecer os diferentes tipos de questão.
- Conseguir iniciar e resolver questões representativas da disciplina.
- Entender como os diferentes conteúdos se relacionam.
- Possuir uma estrutura mental da matéria inteira.
- Conseguir acompanhar as aulas do semestre sem encontrar todos os conceitos pela primeira vez.
- Conseguir retomar o acompanhamento da disciplina caso perca alguma aula ou não consiga estudar determinado conteúdo durante a semana.
${P.inc.req ? '- Identificar quais conhecimentos anteriores preciso recuperar para acompanhar a matéria adequadamente.\n' : ''}- Conseguir aprofundar progressivamente os conhecimentos ao longo do semestre.

A nota ${P.nota} é uma referência para orientar a elaboração do material e sua profundidade, não uma garantia de desempenho.`);

  S.push(`${++n}. PRINCÍPIOS FUNDAMENTAIS

${n}.1. Cobertura integral da matéria

TODOS os tópicos e subtópicos da ementa devem ser abordados, mesmo que alguns precisem ser tratados de maneira muito breve.

Não utilize o princípio de Pareto como justificativa para excluir conteúdos. A priorização deve acontecer na PROFUNDIDADE com que cada conteúdo é abordado, e não na decisão de abordá-lo ou não.

Se houver vários assuntos relacionados que normalmente seriam ensinados em várias aulas, mas que possam ser apresentados adequadamente em uma única aula, reúna-os.

Se determinado conteúdo for menos recorrente nas provas ou menos relevante para a compreensão dos demais assuntos, explique-o de maneira mais breve, mas NÃO o omita. Se for fundamental para entender diversos outros conteúdos, dedique proporcionalmente mais tempo a ele.

Cubra todos os conceitos, métodos, resultados e aplicações pertinentes à ementa e às fontes, ajustando o nível de aprofundamento ao objetivo do pré-estudo.

${n}.2. Restrição real de tempo

${etapas.length > 1 ? `O material completo será dividido em duas etapas independentes e complementares:\n\n${etapas.map((x) => '- ' + x).join('\n')}\n\nA carga horária total não pode exceder ${T} minutos.` : `O material tem uma etapa: ${etapas[0]}`}

Esses limites correspondem ao tempo efetivo de aprendizagem, e não somente ao tempo necessário para ler os textos. Considere o tempo necessário para ler e compreender as explicações, interpretar equações, raciocinar sobre os conceitos, observar figuras e gráficos, utilizar interativos, acompanhar exemplos resolvidos, fazer anotações essenciais, realizar checagens, consultar os essenciais, estudar os roteiros de resolução, resolver os exercícios e conferir e compreender os gabaritos comentados.

Não produza um material que tenha nominalmente ${P.t2 || P.t1} minutos, mas que realisticamente demande várias horas adicionais para ser estudado.

Antes de escrever os materiais, planeje a distribuição da carga horária. Depois de escrever, revise essa distribuição considerando o conteúdo efetivamente produzido.

Se precisar reduzir o tempo, reduza redundâncias, reúna explicações relacionadas, utilize exemplos multifuncionais e ajuste a profundidade. Não elimine tópicos da ementa.

Caso exista uma incompatibilidade real entre a extensão da disciplina e o tempo disponível, informe isso explicitamente. Ainda assim, construa a melhor primeira passagem possível por toda a ementa, respeitando o limite de tempo e identificando os assuntos cujo domínio dependerá de aprofundamento posterior.

${n}.3. Didática — Explain Like I'm Five (ELI5)

Utilize a abordagem ELI5, adaptada ao ensino universitário de engenharia: explicar assuntos complexos de maneira extremamente intuitiva e acessível, sem infantilizar o estudante e sem sacrificar o rigor matemático, físico ou conceitual.

Sempre que pertinente, siga esta sequência:

1. Explique intuitivamente o problema que o conceito pretende resolver.
2. Apresente uma interpretação física, matemática, geométrica ou prática.
3. Utilize uma analogia, figura, gráfico ou interativo quando isso facilitar a compreensão.
4. Apresente a definição formal.
5. Apresente a formulação matemática necessária.
6. Explique o significado dos símbolos e parâmetros.
7. Explique quando, por que e como utilizar a formulação.
8. Mostre uma aplicação ou questão resolvida.
9. Indique erros comuns, hipóteses e limitações relevantes.

Não comece pela manipulação algébrica de uma fórmula sem antes explicar o que ela representa. Não suponha que uma definição formal seja suficiente para que o estudante compreenda o conceito. Não utilize analogias que introduzam interpretações matemáticas ou físicas incorretas.

${n}.4. Operacionalização do conhecimento

O objetivo não é apenas fazer com que eu reconheça conceitos e fórmulas, mas fazer com que eu consiga utilizá-los. Sempre que pertinente, ensine: como reconhecer o problema apresentado; o que a questão está pedindo; quais informações são relevantes; quais hipóteses devem ser verificadas; qual método escolher e por que ele é adequado; como iniciar a resolução; em que ordem realizar os cálculos; como interpretar o resultado; como verificar se o resultado faz sentido.

Não apresente fórmulas como informações isoladas. Explique suas relações e aplicações.

${n}.5. Construção do mapa mental da disciplina

Apresente a disciplina como um conjunto conectado de conhecimentos, e não como uma sequência de conteúdos independentes. Explique, de maneira concisa: o que a disciplina estuda; qual é seu objetivo geral; quais problemas ela permite resolver; como ela se divide; como cada tópico se relaciona com os demais; quais conteúdos dependem de conhecimentos anteriores; quais ferramentas são reutilizadas ao longo da disciplina; como a dificuldade e a complexidade evoluem.

Inclua essa visão geral no início da primeira aula da pré-matéria. Sempre que possível, utilize um esquema visual (figura ou interativo) que represente as relações entre os conteúdos.`);

  if (P.inc.req) S.push(`${++n}. ETAPA 1 — PRÉ-PRÉ-MATÉRIA: PRÉ-REQUISITOS UNIVERSITÁRIOS

CARGA HORÁRIA TOTAL: NO MÁXIMO ${P.t1} MINUTOS.

${n}.1. Objetivo

Identifique e revise todos os conhecimentos universitários anteriores necessários para compreender e acompanhar a disciplina. O objetivo é verificar se minha base está suficientemente sólida para começar a matéria e identificar eventuais lacunas antes do início do semestre.

Quero conseguir distinguir duas situações:

- Estou tendo dificuldade porque o conteúdo da disciplina é novo.
- Estou tendo dificuldade porque não domino algum conhecimento que deveria ter aprendido anteriormente.

${n}.2. Identificação dos pré-requisitos

A partir da ementa, das aulas, dos livros, das listas e das provas presentes nas fontes, identifique todos os conhecimentos físicos, matemáticos, computacionais e conceituais anteriores efetivamente necessários. Considere, quando aplicável, conhecimentos de Álgebra Linear, Geometria Analítica, Probabilidade e Estatística, Cálculo I a IV, Cálculo Numérico, Física I a IV, programação e métodos computacionais, e outras disciplinas universitárias que sejam pré-requisitos relevantes (a lista não é exaustiva).

Não inclua uma revisão integral dessas disciplinas. Inclua especificamente os conhecimentos delas que serão necessários para a nova matéria. Por exemplo, se a disciplina utilizar autovalores e autovetores, revise autovalores e autovetores, sem revisar toda a Álgebra Linear. Se utilizar integração por partes, derivadas parciais, equações diferenciais, produtos vetoriais, equilíbrio estático ou distribuição normal, revise especificamente esses conhecimentos.

Não inclua conteúdos exclusivamente de ensino médio. Quando algum deles aparecer como parte de uma ferramenta universitária, utilize-o no contexto necessário, sem dedicar uma aula à revisão escolar.

Não confunda os pré-requisitos com o conteúdo novo da disciplina: o que faz parte da própria ementa vai para a pré-matéria, mesmo que também fundamente tópicos posteriores.

${n}.3. O que gerar na pré-pré-matéria

AULAS DE PRÉ-REQUISITOS

Produza um conjunto de aulas curtas, didáticas e operacionais que, combinadas com a lista diagnóstica e sua correção, não excedam ${P.t1} minutos. As aulas devem: cobrir todos os pré-requisitos identificados; apresentar uma revisão intuitiva dos conceitos, as definições, fórmulas e métodos relevantes; relembrar como fazer os cálculos; explicar em quais conteúdos da nova disciplina cada conhecimento será usado; trazer exemplos resolvidos quando necessário; indicar erros comuns; incluir checagens estratégicas quando forem úteis; usar figuras, gráficos e interativos quando facilitarem significativamente a compreensão; e permitir que eu recupere rapidamente conhecimentos que já estudei.

Reúna conhecimentos relacionados numa mesma aula quando for mais eficiente. Trate o pré-requisito como uma recuperação direcionada da base necessária, não como uma nova disciplina completa.

As fórmulas essenciais ficam nos blocos FORMULA das próprias aulas. Não crie arquivos de essenciais ou de passo a passo para a pré-pré-matéria.

LISTA DIAGNÓSTICA DE PRÉ-REQUISITOS

Produza uma lista de exercícios para verificar se tenho a base necessária. A lista deve: avaliar todos os pré-requisitos identificados (individualmente ou por exercícios que integrem vários); usar questões curtas, representativas e eficientes; avaliar a aplicação, não só a memorização; ser resolvida no papel, nunca por múltipla escolha; ter dificuldade suficiente para identificar lacunas reais, sem virar uma prova extensa das disciplinas anteriores; ter gabarito completo, comentado, didático e passo a passo; permitir identificar qual conhecimento anterior causa a dificuldade; e informar em quais tópicos da nova disciplina essa deficiência poderá gerar problemas.

No fim da resolução de cada exercício, indique: qual pré-requisito foi avaliado; o que eu deveria conseguir fazer sozinha; qual aula ou conteúdo revisar caso não consiga resolver; e em quais partes da nova disciplina esse conhecimento será necessário. Essas informações ficam dentro dos campos existentes (@descricao e @resolucao). Não crie campos novos.

INTERPRETAÇÃO DO DIAGNÓSTICO

Ao terminar a lista, quero conseguir classificar os conhecimentos avaliados em três níveis:

- DOMINADO: consigo reconhecer e aplicar o conhecimento sozinha.
- PRECISA DE REVISÃO: reconheço o conhecimento, mas preciso consultar fórmulas, exemplos ou roteiros para utilizá-lo.
- LACUNA NA BASE: não compreendo adequadamente o conceito ou não consigo iniciar sua aplicação.

Explique como usar os resultados da lista para identificar essas situações, no roteiro de estudos da resposta e, quando pertinente, nas resoluções dos exercícios. A lista funciona como diagnóstico inicial, não como garantia de domínio das disciplinas anteriores.

${n}.4. Distribuição do tempo

Distribua os ${P.t1} minutos entre aulas de revisão, exemplos resolvidos, checagens, lista diagnóstica e correção e interpretação dos resultados. Como referência: cerca de ${r5(P.t1 * 2 / 3)} minutos de aulas e ${P.t1 - r5(P.t1 * 2 / 3)} minutos de lista, correção e diagnóstico. Adapte à disciplina, sem ultrapassar ${P.t1} minutos.

Se eu apresentar lacunas relevantes, informe quais conhecimentos precisam de estudo adicional. Esse estudo de recuperação não integra os ${P.t1} minutos e não deve ser apresentado como obrigatório para concluir o material.
${det(P.D('req'))}`);

  if (P.t2) S.push(`${++n}. ETAPA ${E2} — PRÉ-MATÉRIA: PRÉ-ESTUDO INTENSIVO

CARGA HORÁRIA TOTAL: NO MÁXIMO ${P.t2} MINUTOS.

Produza um conjunto integrado de ${partesPre.join(', ').replace(/, ([^,]*)$/, ' e $1')} que cubra toda a disciplina. Considere que eu tenho exatamente ${horas(P.t2)} para estudar esse material e que, logo depois, tentarei fazer uma prova final abrangente, com meta ${P.nota}.

Não produza uma apostila convencional excessivamente extensa nem um resumo superficial composto apenas por fórmulas. Produza uma primeira passagem didática, completa em abrangência e eficiente em profundidade.

${n}.1. O que gerar e detalhes de cada parte
${P.inc.aulas ? `
AULAS

Produza aulas que cubram todos os tópicos e subtópicos da parte pedida. Não é necessário uma aula separada para cada subtópico: junte subtópicos pequenos, agrupe conteúdos relacionados ou divida um assunto maior quando for mais didático e eficiente. Cada aula tem @topico e @subtopico.

- Dê enfoque ao que é cobrado nas listas e nas provas, sem excluir os conteúdos pouco cobrados.
- Seja o mais conciso possível, mantendo o rigor e a cobertura integral.
- Use a didática ELI5; foque na operacionalização e em demonstrações visuais.
- Explique a intuição por trás das formulações; apresente definições, hipóteses e limites de validade; deduções só quando necessárias à compreensão ou à resolução das questões.
- Explique a relação entre os conceitos e use exemplos capazes de ensinar vários conceitos ao mesmo tempo.
- Garanta que todos os assuntos da ementa apareçam nas aulas, mesmo que brevemente.
${det(P.D('aulas'))}` : ''}${P.inc.essenciais ? `
ESSENCIAIS

Um arquivo por tópico, reunindo o mais importante de todos os subtópicos daquele tópico, para uma revisão extremamente rápida do que foi visto nas aulas: definições, fórmulas, condições de aplicação, resultados importantes, relações entre conteúdos, convenções, unidades, dicas e erros comuns. Inclua todos os subtópicos, ainda que alguns com poucas linhas. Não repita integralmente as explicações das aulas.
${det(P.D('essenciais'))}` : ''}${P.inc.passos ? `
PASSO A PASSO

Um arquivo por tópico, com o roteiro de resolução de TODOS os tipos de questão das listas e provas das fontes, separado por subtópico. O objetivo é transformar a compreensão inicial da teoria em capacidade de resolver questões. Identifique todos os tipos de questão, sem deixar nenhum de fora. Quando diferentes questões usarem essencialmente o mesmo método, agrupe-as numa família, explicando as variantes, particularidades e adaptações, sem omitir métodos ou casos específicos. Os roteiros devem ser claros, genéricos, didáticos, concisos e completos o bastante para eu usá-los sozinha.
${det(P.D('passos'))}` : ''}${P.inc.listas ? `
LISTAS DE EXERCÍCIOS

Exercícios novos sobre a parte pedida, no estilo e no nível das listas e provas das fontes (adaptações ou recombinações dos conceitos, estruturas, métodos, dificuldades e tipos de questão delas), com @topico, @subtopico e @descricao em cada exercício.

- Sempre no estilo das provas, com gabaritos muito completos e didáticos, passo a passo (completos mesmo quando os enunciados forem curtos).
- Quantidade de exercícios compatível com o tempo disponível; evite questões repetitivas que avaliem exatamente a mesma habilidade.
- Prefira questões que pratiquem vários conceitos relacionados ao mesmo tempo, com dificuldade representativa de uma prova.
- Cubra todos os tópicos e, sempre que possível, todos os subtópicos e métodos (por exercícios, itens integrados ou checagens das aulas). Inclua questões simples quando forem necessárias para consolidar a base.
- Não transforme a lista numa coleção extensa de exercícios impossíveis de resolver dentro dos ${P.t2} minutos.
${det(P.D('listas'))}` : ''}
${n}.2. Complementaridade entre os materiais

Os materiais têm funções complementares: AULAS para compreender; ESSENCIAIS para consolidar e revisar; PASSO A PASSO para reconhecer e operacionalizar; LISTAS para aplicar e verificar; GABARITOS COMENTADOS para compreender erros e consolidar o raciocínio. Não reproduza integralmente o mesmo conteúdo em todos eles. Repetir fórmulas, definições e informações de consulta é desejável quando tem função didática; evite redundâncias que consumam tempo sem produzir aprendizagem.

${n}.3. Distribuição dos ${P.t2} minutos

Antes de produzir os arquivos, defina uma distribuição de tempo. Como referência:

${distrib(P)}

Adapte às características da disciplina. Consultar essenciais e roteiros enquanto resolve uma questão pode ser uma mesma atividade: não conte duas vezes o mesmo intervalo, mas também não omita o tempo de consulta. A soma final não pode exceder ${P.t2} minutos.`);

  S.push(`${++n}. NOMENCLATURA DO PRÉ NO OFICINA (OBRIGATÓRIO)

Use só os tipos de arquivo que o app reconhece (@tipo: aula, essencial, passo-a-passo, lista). Não crie @tipo novo, nem campos ou blocos novos. Use o nome oficial da disciplina em @materia, inclusive nos arquivos de pré-requisitos, para tudo ficar na mesma matéria.

TÍTULOS: o @titulo de TODO arquivo do pré começa com "(Pré) " — é assim que eu diferencio o pré do material normal da matéria. Exemplos:
- Aula de pré-requisitos: "@titulo: (Pré) Revisão — Derivadas parciais e gradiente"
- Aula da pré-matéria: "@titulo: (Pré) Integrais duplas e mudança para polares"
- Essenciais: "@titulo: (Pré) Essenciais — [tópico]" (logo depois de @materia)
- Passo a passo: "@titulo: (Pré) Passo a passo — [tópico]" (logo depois de @materia)
- Lista diagnóstica: "@titulo: (Pré) Lista diagnóstica de pré-requisitos — ${P.M}"
- Listas da pré-matéria: "@titulo: (Pré) Lista — [tópico ou assunto]"
Não ponha "(Pré)" em @topico nem em @subtopico: eles continuam iguais à divisão da matéria.
${P.inc.req ? `
PRÉ-REQUISITOS: os tópicos começam com "Pré-requisitos — [conjunto de conhecimentos]" (ex.: "Pré-requisitos — Álgebra Linear", "Pré-requisitos — Cálculo Diferencial e Integral"; monte os agrupamentos mais adequados). Use os mesmos nomes de tópicos e subtópicos em todos os arquivos. Ids com o prefixo "${P.S}-prereq-" e a tag pre-requisitos.
` : ''}
PRÉ-MATÉRIA: ids com o prefixo "${P.S}-pre-" e a tag pre-materia. Em @topico e @subtopico, os nomes definitivos da divisão da disciplina.

AGRUPAR CONTEÚDOS NUMA AULA: é permitido reunir vários itens da ementa numa aula. Cada aula tem um único @topico e, quando aplicável, um único @subtopico no cabeçalho (nunca vários valores separados por vírgula). Use o subtópico principal no cabeçalho, identifique os demais conteúdos na @descricao, use blocos EXPLICACAO para distinguir os mini-tópicos e associe cada checagem ao subtópico que ela realmente avalia. O bloco FORMULA mantém o tópico e o subtópico principal da aula. Agrupe de preferência conteúdos do mesmo tópico, e registre no relatório final qual aula aborda cada item da ementa.

FIGURAS E INTERATIVOS do pré: nomes começando pelo @id do arquivo (ex.: "${P.S}-pre-integrais-polares-regiao.png").`);

  return { texto: S.join('\n\n'), n };
}

function relatorio(P, n) {
  const E2 = P.inc.req ? 2 : 1;
  const T = P.t1 + P.t2;
  let k = 0;
  const L = [];
  L.push(`${n}.${++k}. Visão geral do material produzido: quantidade de aulas${P.inc.req ? ' de pré-requisitos e' : ''} da pré-matéria, de arquivos de essenciais e de passo a passo, de listas, de exercícios, de checagens, de figuras, de interativos e o total de arquivos.`);
  if (P.inc.req) L.push(`${n}.${++k}. Divisão completa dos pré-requisitos (tópicos e subtópicos, com os nomes exatos dos arquivos) e uma matriz de correspondência: conhecimento anterior necessário; disciplina de origem; conteúdos da nova disciplina em que será usado; aula de pré-requisitos correspondente; exercício ou item da lista diagnóstica que o avalia.`);
  L.push(`${n}.${++k}. Divisão completa da matéria: todos os tópicos e subtópicos, na ordem de estudo, com os nomes exatos dos arquivos.`);
  if (P.inc.req) L.push(`${n}.${++k}. Roteiro de estudo da pré-pré-matéria: tabela com ordem, material, conhecimento abordado, atividade, tempo estimado e tempo acumulado, terminando em no máximo ${P.t1} minutos. Inclua instruções breves para usar a lista diagnóstica e interpretar DOMINADO, PRECISA DE REVISÃO e LACUNA NA BASE, e diga para eu anotar o que precisar de recuperação adicional (sem transformar isso em extensão obrigatória dos ${P.t1} minutos).`);
  if (P.t2) L.push(`${n}.${++k}. Roteiro de estudo da pré-matéria: tabela com ordem, material, conteúdo, atividade, tempo estimado e tempo acumulado, terminando em no máximo ${P.t2} minutos. Não suponha que o melhor seja estudar todas as aulas, depois todos os essenciais, depois todos os passos a passo e por fim as listas: organize a sequência mais eficiente, intercalando explicações, exemplos, consultas, roteiros, exercícios e correções quando for melhor.`);
  L.push(`${n}.${++k}. Conferência da cobertura da ementa: tabela com cada tópico ou subtópico da ementa; aula em que foi abordado; essencial; passo a passo (quando aplicável); exercício, item ou checagem (quando aplicável); e a situação: COBERTO, COBERTO EM CONJUNTO COM OUTRO CONTEÚDO ou PENDENTE POR AUSÊNCIA DE FONTE. Quando algo não se aplicar, diga explicitamente.`);
  L.push(`${n}.${++k}. Conferência da carga horária: ${[P.inc.req && 'tempo das aulas de pré-requisitos; tempo da lista diagnóstica e correção; total da pré-pré-matéria', P.t2 && 'tempo das aulas da pré-matéria, dos essenciais, dos passos a passo, das listas e correções; total da pré-matéria'].filter(Boolean).join('; ')}; total combinado. Verifique explicitamente os limites: ${[P.inc.req && `pré-pré-matéria até ${P.t1} min`, P.t2 && `pré-matéria até ${P.t2} min`, `total até ${T} min`].filter(Boolean).join('; ')}.`);
  L.push(`${n}.${++k}. Limitações e aprofundamento posterior (breve): fontes faltando; conteúdos pendentes; conceitos vistos só em profundidade introdutória; demonstrações ou métodos que exigirão aprofundamento no semestre${P.inc.req ? '; conhecimentos anteriores especialmente importantes; lacunas que a lista diagnóstica pode revelar' : ''}; verificações técnicas que não puderam ser feitas. Não produza uma segunda apostila aqui.`);
  return `${n}. RELATÓRIO FINAL E ROTEIRO DE ESTUDO

Além dos arquivos, apresente no corpo da resposta (não dentro do zip):

${L.join('\n\n')}`;
}

function conferenciaPre(P, n) {
  const T = P.t1 + P.t2;
  return `${n}. CONFERÊNCIA ANTES DE ENVIAR (OBRIGATÓRIO)

${n}.1. Conceitual e matemática: refaça as contas de todos os exemplos, checagens e exercícios e confira cada resposta (double check). Confira explicações, definições, fórmulas, deduções, unidades, hipóteses, condições de validade, convenções de sinal, casos particulares e limitações, se os exemplos e gabaritos batem com os enunciados, se as figuras e interativos representam corretamente os conceitos e se as analogias não introduzem erros.

${n}.2. Abrangência: compare toda a ementa com os materiais produzidos, tópico por tópico e subtópico por subtópico.${P.inc.req ? ' Verifique se todos os pré-requisitos identificados foram abordados e se a lista diagnóstica avalia todos eles.' : ''}${P.inc.passos ? ' Verifique se todos os tipos de questão das fontes estão nos passos a passo (individualmente ou por famílias).' : ''}${P.inc.essenciais ? ' Verifique se todos os subtópicos estão nos essenciais.' : ''} Verifique se algum assunto foi omitido por ser menos recorrente, menos importante ou mais difícil, e corrija antes de entregar. Se a omissão vier da falta de fontes indispensáveis, marque como pendência: não declare cobertura integral quando houver pendências.

${n}.3. Carga horária: reavalie o tempo de cada aula, figura, interativo, exemplo, checagem, essencial, roteiro e lista. Confira os limites (${[P.inc.req && `pré-pré-matéria até ${P.t1} min`, P.t2 && `pré-matéria até ${P.t2} min`, `total até ${T} min`].filter(Boolean).join('; ')}). Se passar, revise o material antes de entregar. Não altere artificialmente os valores de @tempo para a soma fechar: reduza redundâncias, reúna conteúdos, use representações visuais mais eficientes e ajuste a profundidade, preservando a cobertura integral.

${n}.4. Formato: @tipo na primeira linha; metadados corretos; @titulo começando com "(Pré) "; blocos "== TIPO | título"; nomes dos campos exatamente como no modelo; LaTeX válido; @topico e @subtopico idênticos à divisão; ids únicos e com o prefixo certo; nomes e numeração dos arquivos; UTF-8; cada marcador de figura ou interativo com o arquivo correspondente em midia/; nenhum campo ou bloco desconhecido; nenhum arquivo auxiliar nas pastas. Confira se o .zip abre corretamente.

Só gere e envie o .zip (ou os arquivos) depois que essa revisão estiver certa. Se não conseguir fazer alguma verificação, diga qual.`;
}

function instrucaoFinal(P, n) {
  const T = P.t1 + P.t2;
  return `${n}. INSTRUÇÃO FINAL

O sucesso deste trabalho não será medido pela quantidade de páginas, arquivos, aulas, fórmulas ou exercícios, mas pela capacidade de construir, em no máximo ${horas(T)} de estudo efetivo, uma primeira estrutura de conhecimento que me permita${P.inc.req ? ' verificar e recuperar minha base universitária,' : ''} compreender intuitivamente toda a disciplina, reconhecer todos os conteúdos da ementa, entender as relações entre os conceitos, aplicar as principais ferramentas, reconhecer e resolver questões representativas, identificar minhas dificuldades, acompanhar as aulas do semestre, retomar conteúdos caso perca alguma aula e aprofundar a matéria progressivamente.

Não confunda concisão com superficialidade, cobertura integral com aprofundamento integral, apresentação de fórmulas com aprendizagem, quantidade de exercícios com eficiência de estudo, nem tempo de leitura com tempo de aprendizagem. Não exclua conteúdos para caber no tempo: ajuste a profundidade, agrupe conhecimentos relacionados, elimine redundâncias e use a didática mais eficiente possível.`;
}

// ---------------- Formatos (só no prompt sozinho; no pacote, valem os formatos do próprio pacote) ----------------
function formatos(P, n) {
  const pp = (t) => (P.inc.req ? `${P.S}-[prereq-ou-pre]-${t}` : `${P.S}-pre-${t}`);
  const out = [];
  if (P.inc.aulas || P.inc.req) out.push(`${++n}. FORMATO DE CADA ARQUIVO DE AULA

Pasta aulas/; copie esta estrutura.

@tipo: aula
@id: ${pp('[título resumido em minúsculas, com hífens, sem acentos]')}
@materia: ${P.M}
@topico: [tópico a que a aula pertence, copiado exatamente da divisão]
@subtopico: [subtópico que a aula ensina, copiado exatamente da divisão; omita se o tópico não tiver subtópicos]
@titulo: (Pré) [título da aula]
@tags: [o tópico, mais 2 a 4 tags de conteúdo, ${P.inc.req ? 'a tag pre-requisitos ou pre-materia' : 'a tag pre-materia'} e a prova, se indicada; tudo em minúsculas, separado por vírgula]
@tempo: [duração realista em minutos]
@descricao: [uma frase dizendo o que a aula ensina]

== EXPLICACAO | [título do mini-tópico]
[explicação completa dentro da profundidade proposta, didática e detalhada, com $...$ e $$...$$ e as fórmulas no ponto em que aparecem]

[figura: nome-do-arquivo.png | legenda]

== EXEMPLO | [título curto]
@enunciado: [enunciado COMPLETO do problema ou da aplicação, com todos os dados]
@resolucao:
1. [passo — dizendo onde e como o conceito da aula foi usado]
2. [passo — idem]
@resposta: [resultado final, com unidade quando houver]

== FORMULA | Fórmulas da aula
@topico: [tópico, copiado exatamente da divisão]
@subtopico: [subtópico, copiado exatamente da divisão]
@descricao: [opcional; uma frase sobre o conjunto de fórmulas]

### [nome da fórmula 1]
$$
[fórmula 1]
$$
@leitura: [a fórmula 1 por extenso, numa linha só, do jeito que se fala em voz alta]
[o que significa cada símbolo, unidades e quando usar]

### [nome da fórmula 2]
$$
[fórmula 2]
$$
@leitura: [a fórmula 2 por extenso, numa linha só]
[o que significa cada símbolo, unidades e quando usar]

== CHECAGEM | [título opcional]
@topico: [tópico, copiado exatamente da divisão]
@subtopico: [subtópico, copiado exatamente da divisão]
@descricao: [uma frase curta dizendo o que a checagem treina]
@pergunta: [enunciado]
@dica: [opcional; uma pista sem entregar a resposta]
@formula: [opcional; fórmula(s) úteis em $$...$$, com uma linha dizendo o que é cada símbolo]
@resposta: [resultado final, com unidade quando houver]
@resolucao:
1. [passo]
2. [passo]

== RESUMO
- [ponto-chave]
- [ponto-chave]

${n}.1. Como montar a aula

1. QUALIDADE: cada aula precisa bastar sozinha (considerando os pré-requisitos revisados e as aulas anteriores indicadas) para eu compreender o conteúdo dentro da profundidade proposta: os conceitos, a teoria (de onde vem, por que funciona, hipóteses e limites de validade) e a prática das questões. Não economize nas explicações necessárias, mas não transforme a aula num capítulo de livro-texto: prefira uma explicação completa em significado, intuitiva e operacional. Respeite os limites globais de tempo.
2. SE PRECISAR, DIVIDA A ENTREGA em várias respostas (por exemplo, um tópico por vez). Nunca elimine conteúdo para caber. No fim de cada resposta, diga o que vem na próxima e continue quando eu escrever "continue".
3. BLOCOS RAZOÁVEIS: pode haver mais de um bloco EXPLICACAO (um por mini-tópico), mas cada um traz os detalhes relevantes daquele mini-tópico (definição, intuição, dedução quando necessária, hipóteses, convenções de sinal, unidades, casos particulares, erros comuns). Não quebre a aula em muitos blocos curtos e rasos; cada bloco = uma ideia completa.
4. FÓRMULAS: toda fórmula aparece no bloco EXPLICACAO em que é introduzida, em $$...$$, com o significado de cada símbolo e quando usar. Perto do fim (antes do RESUMO), UM ÚNICO bloco FORMULA reúne todas as fórmulas da aula, cada uma com "### nome", $$...$$, @leitura e o significado.
5. EXEMPLOS COMPLETOS: enunciado completo e resolução passo a passo dizendo em cada passo onde e como o conceito foi usado. De preferência questões reais das listas, provas ou livro das fontes, citando a origem. Prefira exemplos multifuncionais e mostre um exemplo resolvido antes de pedir algo parecido.
6. CHECAGENS onde um bom professor pararia para conferir o entendimento (sem número mínimo nem máximo, considerando o tempo). Para resolver no papel, nunca de múltipla escolha, sempre com resultado final e resolução completa em passos numerados. @dica e @formula viram os botões "Mostrar dica" e "Mostrar fórmula"; sem conteúdo útil, omita o campo. Toda checagem tem @topico, @subtopico e @descricao, cada um numa linha, com os nomes exatos da divisão.
7. Termine com um RESUMO. O @tempo é o tempo realista para estudar toda a aula (explicações, exemplos, figuras, interativos e checagens).
8. Ao usar um conhecimento anterior importante, relembre brevemente o significado ou indique a aula de pré-requisitos correspondente, sem repeti-la. Indique quais conceitos das aulas anteriores estão sendo reutilizados.
9. PROFUNDIDADE: ajuste demonstrações, casos particulares e exemplos à finalidade do pré-estudo, preservando a correção e as condições de validade. Não apresente simplificações como resultados gerais. Quando um conteúdo for apresentado só na camada inicial, indique brevemente o que será aprofundado no semestre.`);

  if (P.inc.essenciais) out.push(`${++n}. FORMATO DE CADA ARQUIVO DE ESSENCIAIS

Pasta essenciais/; um arquivo por TÓPICO da pré-matéria; copie esta estrutura.

@tipo: essencial
@id: ${P.S}-pre-essenciais-[tópico resumido em minúsculas, com hífens, sem acentos]
@materia: ${P.M}
@titulo: (Pré) Essenciais — [nome do tópico]
@topico: [nome do tópico, copiado exatamente da divisão]
@tags: [pre-materia e a prova em que o tópico cai, se indicada; minúsculas, separadas por vírgula]
@descricao: [opcional: uma frase sobre o tópico]

== SUBTOPICO | [nome do subtópico, copiado exatamente da divisão]
- [o que é preciso saber, em frases curtas e objetivas]
- [definições e ideias-chave]
$$
[fórmulas principais]
$$
! [dica importante]
!! [erro comum ou pegadinha de prova]

== SUBTOPICO | [próximo subtópico]
…

${n}.1. Como montar os essenciais: o MAIS IMPORTANTE de todos os subtópicos de um tópico, para revisar rápido. Um bloco SUBTOPICO por subtópico, na ordem da divisão (sem subtópicos: um único "== SUBTOPICO | Geral"). Tópicos curtos ("- …"), definições, condições de uso, fórmulas com suas hipóteses de validade, unidades, resultados que caem em prova, erros comuns e como diferenciar conceitos e fórmulas parecidos. Nada de texto corrido longo nem de exemplos completos. Use figuras quando um esquema resumir melhor. Cubra todos os subtópicos, sem reproduzir as aulas.`);

  if (P.inc.passos) out.push(`${++n}. FORMATO DE CADA ARQUIVO DE PASSO A PASSO

Pasta passo-a-passo/; um arquivo por TÓPICO da pré-matéria; copie esta estrutura.

@tipo: passo-a-passo
@id: ${P.S}-pre-passos-[tópico resumido em minúsculas, com hífens, sem acentos]
@materia: ${P.M}
@titulo: (Pré) Passo a passo — [nome do tópico]
@topico: [nome do tópico, copiado exatamente da divisão]
@tags: [pre-materia e a prova em que o tópico cai, se indicada; minúsculas, separadas por vírgula]

== QUESTAO | [nome do tipo de questão, ex.: Calcular a tensão normal média numa barra]
@subtopico: [subtópico, copiado exatamente da divisão; omita se o tópico não tiver subtópicos]
@quando: [como reconhecer esse tipo de questão e diferenciá-lo de tipos parecidos]
@passos:
1. [primeiro passo]
2. [segundo passo]
3. […]
@formula: [opcional; as fórmulas usadas, em $$...$$]
@cuidado: [opcional; erros comuns e pegadinhas]
@exemplo: [opcional; um exemplo curto resolvido seguindo os passos, dizendo de onde veio]

== QUESTAO | [próximo tipo de questão]
…

${n}.1. Como montar o passo a passo
1. DE ONDE VÊM OS TIPOS DE QUESTÃO: percorra TODAS as listas e TODAS as provas das fontes (e as que eu anexar) e levante todos os tipos de questão, sem deixar nenhum de fora. Um bloco QUESTAO por tipo ou por família de questões com o mesmo roteiro (explicando o que muda em cada variante).
2. Sem listas nem provas nas fontes, use os exercícios do livro-texto. Sem nenhum exercício, NÃO gere passo a passo: avise no fim da resposta.
3. @passos é um roteiro numerado, genérico, para qualquer questão daquele tipo (não a resolução de uma questão). Quando pertinente, indique como interpretar o enunciado, identificar as incógnitas, organizar os dados, desenhar o problema, definir coordenadas e convenções, escolher o método, verificar hipóteses, quais equações usar, em que ordem calcular e como analisar o resultado. Não omita etapas "óbvias" que um iniciante precisa.
4. Em @exemplo, use (resumida) uma questão real das listas, provas ou livro e diga de onde veio (ex.: "P1 2024.1, questão 3").
5. Blocos na ordem dos subtópicos da divisão; @subtopico numa linha só. Linguagem direta, ELI5 e operacional.`);

  if (P.inc.listas || P.inc.req) out.push(`${++n}. FORMATO DE CADA ARQUIVO DE LISTA

Pasta listas/; o mesmo formato vale para ${P.inc.req ? 'a lista diagnóstica de pré-requisitos e ' : ''}as listas da pré-matéria.

@tipo: lista
@id: ${pp('lista-[título resumido em minúsculas, com hífens, sem acentos]')}
@materia: ${P.M}
@titulo: (Pré) [nome da lista]
@tags: [tópicos cobertos, ${P.inc.req ? 'pre-requisitos ou pre-materia' : 'pre-materia'} e a prova, se indicada; minúsculas, separadas por vírgula]
@descricao: [opcional: uma frase sobre a lista]

== EXERCICIO | 1
@topico: [tópico, copiado exatamente da divisão]
@subtopico: [subtópico, copiado exatamente da divisão]
@descricao: [uma frase curta dizendo o que o exercício treina (e os demais conhecimentos, se for integrado)]
@origem: [opcional; ex.: adaptado da P1 2024.1, questão 2]
@enunciado: [problema completo; itens em linhas próprias começando com (a), (b)…]

[figura: nome-do-arquivo-ex1.png | legenda opcional]

@dica: [opcional; uma pista sem entregar a resposta]
@formula: [opcional; fórmula(s) úteis em $$...$$, com uma linha dizendo o que é cada símbolo]
@resposta: [resultado final de cada item, com unidade quando houver]
@resolucao:
1. [passo]
2. [passo]

== EXERCICIO | 2
…

${n}.1. Como montar a lista
1. Do mais simples para o mais difícil; para resolver no papel, nunca de múltipla escolha; sempre com resultado final e resolução completa em passos numerados.
2. @dica e @formula viram os botões "Mostrar dica" e "Mostrar fórmula" (sem conteúdo útil, omita o campo).
3. Todo exercício tem @topico, @subtopico e @descricao, cada um numa linha, com os nomes exatos da divisão (o app filtra por eles). Exercício integrado: tópico e subtópico predominantes, e os demais conhecimentos na @descricao.
4. Escolha os exercícios para gerar a maior aprendizagem possível no tempo disponível, sem excluir conteúdos. Evite repetir habilidades mudando só os números.
5. Gabaritos muito completos e didáticos: explique O QUE foi feito e POR QUE (como identificar o tipo de questão, qual conceito, por que aquela fórmula, quais hipóteses, como os dados foram substituídos, como interpretar e verificar o resultado). Não reduza a qualidade dos gabaritos para economizar tempo: reduza a quantidade de exercícios redundantes.
6. Considere o tempo de resolução e de correção de cada exercício.${P.inc.req ? `
7. Na lista diagnóstica, diga na resolução qual conhecimento anterior foi avaliado, onde revisá-lo e em quais partes da nova disciplina ele será usado.` : ''}`);
  return { texto: out.join('\n\n'), n };
}

const MIDIA_PRE = (n) => `${n}. FIGURAS E INTERATIVOS

QUANDO USAR
1. Sempre que uma figura, um gráfico, uma animação ou um interativo ajudar a entender um conceito, FAÇA (obrigatório). Ex.: gráfico de uma função, região de integração, superfície 3D, campo vetorial, diagrama de corpo livre, viga com diagrama de esforços, círculo de Mohr, um controle deslizante que muda um parâmetro e mostra o efeito na hora.
2. Prefira um interativo quando manipular algo ensinar mais do que olhar uma figura parada. Use especialmente representações que expliquem rápido o que exigiria muito texto, sempre com função didática clara (nada decorativo), considerando o tempo de uso na carga horária.

COMO INSERIR (numa linha sozinha, em qualquer ponto de qualquer bloco ou campo; quantos forem necessários)
[figura: nome-do-arquivo.png | legenda opcional]
[interativo: nome-do-arquivo.html | altura em px, opcional, padrão 400 | legenda opcional]

Em checagens e exercícios, o marcador fica no campo em que a figura é usada: no @enunciado (ou @pergunta) só entram as figuras que fazem parte do enunciado. Uma figura que só serve de ajuda ou explicação (ex.: o diagrama de corpo livre da solução) vai dentro de @dica, @formula ou @resolucao, nunca junto do enunciado.

Nomes de arquivo em minúsculas, sem espaços nem acentos, começando pelo @id do arquivo em que aparecem.

COMO FAZER AS FIGURAS: .png, .jpg, .svg ou .gif, geradas por você (ex.: Python/matplotlib ou SVG); fundo branco, linhas nítidas, rótulos legíveis no celular, destaques em azul pastel; matematicamente e fisicamente corretas e coerentes com o texto, com legendas, setas, dimensões e escalas quando necessárias.

COMO FAZER OS INTERATIVOS: um único arquivo .html autossuficiente (HTML, CSS e JavaScript juntos). Bibliotecas só por CDN com https e versão fixa (Plotly, JSXGraph, Three.js, p5.js/Canvas, KaTeX). Roda isolado dentro do app: sem localStorage, cookies, alert(), pop-ups ou requisições externas (só os CDNs). Funciona no celular (largura 100%, controles grandes e de toque), em português do Brasil, fundo branco, detalhes em azul pastel, com uma frase no topo dizendo o que mexer e o que observar, um estado inicial que já mostre o conceito e atualização correta de resultados, gráficos e equações ao mexer.`;

const REGRAS_PRE = (n) => `${n}. REGRAS DE FORMATO (o app lê os arquivos automaticamente; siga à risca)

1. O arquivo começa com os metadados, um por linha, cada um começando com @; o primeiro é sempre @tipo.
2. Cada bloco começa com uma linha "== TIPO | título" (título opcional). Aulas: EXPLICACAO, FORMULA, EXEMPLO, CHECAGEM, RESUMO. Essenciais: SUBTOPICO. Passo a passo: QUESTAO. Listas: EXERCICIO.
3. Dentro dos blocos, os campos começam no início da linha com @nome: (ex.: @enunciado:, @resposta:), em minúsculas, sem acento, seguidos de dois-pontos. Nunca traduza nem renomeie.
4. Um campo pode ocupar várias linhas e termina quando começa o próximo campo (@…) ou o próximo bloco (== …). Campos opcionais sem conteúdo são omitidos por inteiro. Exceção: @leitura ocupa uma linha só; a explicação dos símbolos vem na linha de baixo.
5. No texto valem: parágrafos separados por linha em branco; "- item" e "1. item"; "### subtítulo"; tabelas com | (linha |---| depois do cabeçalho); "! dica" (quadro amarelo); "!! atenção" (quadro de alerta); negrito e itálico.
6. Toda matemática em LaTeX: $...$ no texto e $$...$$ em linha própria (pode ocupar várias linhas). Nunca use \\( \\), \\[ \\] nem símbolos matemáticos Unicode no lugar de LaTeX nos .txt.
7. Português do Brasil, UTF-8. Substitua todos os campos entre colchetes (menos a sintaxe dos marcadores de mídia). Sem cercas de código Markdown dentro dos .txt: o arquivo começa direto por @tipo. Todo @campo e todo "==" começam no início da linha, sem indentação.`;

function fontesPre(P, n) {
  return `${n}. FONTES (OBRIGATÓRIO)

1. Use como base SOMENTE os arquivos das fontes deste projeto (livros-texto, slides do professor, notas de aula, listas, provas antigas e o que mais estiver lá). Leia as fontes antes de escrever.
2. Não traga conteúdo, notação, exemplos ou modelos de exercício que não estejam fundamentados nas fontes. Use a notação, os nomes e a ordem de apresentação do professor sempre que as fontes mostrarem. É permitido criar analogias, figuras, interativos e exemplos explicativos fundamentados nos conceitos das fontes, e exercícios novos por adaptação e recombinação dos tipos de questão das fontes. Não atribua falsamente um exercício novo a uma prova ou livro.
3. Se o foco ou os detalhes citarem uma prova, lista ou material específico, priorize esse material (estilo, nível e tipos de questão).
4. O QUE ESTÁ FALTANDO: antes de começar, compare a ementa, a parte pedida${P.inc.req ? ', os pré-requisitos' : ''} e os detalhes com o que existe nas fontes. Se faltar algo (um tópico da ementa sem material, uma prova, lista ou capítulo citado${P.inc.req ? ', conteúdo necessário à revisão dos pré-requisitos' : ''}), avise logo no início, liste exatamente o que falta e peça os arquivos. Se for essencial para uma parte, espere eu enviar antes de gerá-la; se não for, gere o restante e marque com clareza o que ficou pendente. Nunca invente o conteúdo que falta.
5. Sem ementa, a matéria é tudo o que está nas fontes: cubra todo esse conteúdo. Só exclua ou acrescente partes se o foco e as instruções pedirem.${P.inc.req ? `
6. Para identificar os pré-requisitos, analise os conceitos e as ferramentas matemáticas, físicas e computacionais usados ao longo das fontes, inclusive os que o professor usa sem explicar. Se forem identificáveis mas não estiverem explicados nas fontes, diga quais materiais adicionais seriam necessários. Só use fontes externas para os pré-requisitos se eu autorizar expressamente (e então prefira livros-texto e materiais acadêmicos confiáveis, citando a origem); essa autorização não vale para a pré-matéria.` : ''}
${P.inc.req ? 7 : 6}. Sempre que possível, indique as referências (livro, capítulo, seção, aula, lista ou prova) nas explicações, exemplos e resoluções. Não invente referências, páginas, números de questões ou conteúdos.`;
}

function infos(P, n) {
  return `${n}. INFORMAÇÕES DA DISCIPLINA

MATÉRIA: ${P.M}
IDENTIFICADOR DA MATÉRIA (para os ids): ${P.S}

EMENTA DA MATÉRIA:
${P.ementa || 'Não informada. Use todo o conteúdo das fontes do projeto.'}

DIVISÃO DA MATÉRIA (tópicos e subtópicos):
${P.divisao ? `${P.divisao}\n(Use exatamente estes nomes em @topico e @subtopico de todos os arquivos.)` : 'Monte você a divisão em tópicos e subtópicos a partir da ementa e das fontes, na ordem em que a matéria é dada, e use exatamente os mesmos nomes em todos os arquivos (em @topico e @subtopico).'}${P.inc.req ? '\nMonte também uma divisão específica para os pré-requisitos universitários.' : ''}
Liste ${P.inc.req ? 'as duas divisões' : 'a divisão'} no fim da resposta.

PARTE DA MATÉRIA QUE QUERO AGORA:
${P.parte || `A matéria toda${P.inc.req ? ', incluindo a identificação e revisão dos pré-requisitos necessários' : ''}.`}

FOCO E INSTRUÇÕES ESPECÍFICAS:
${P.foco || 'Nenhum foco específico, além dos objetivos e restrições de tempo deste prompt.'}`;
}

function planejamento(P, n) {
  return `${n}. PLANEJAMENTO ANTES DA GERAÇÃO

Antes de gerar: leia as fontes; identifique toda a ementa, os tópicos e subtópicos${P.inc.req ? ', os pré-requisitos universitários e sua relação com os conteúdos da nova disciplina' : ''}; identifique os tipos de questão das listas, provas e livros, os conceitos estruturantes e o que pode ser ensinado em conjunto; defina a divisão definitiva, a sequência das aulas, os exemplos, checagens e exercícios e a distribuição de tempo${P.inc.req ? ' de cada etapa' : ''}; verifique se o planejamento cobre toda a ementa, se faltam fontes e se a carga horária é compatível.

Apresente no início da resposta uma visão geral concisa: quantidade de aulas${P.inc.req ? ' de pré-requisitos e' : ''} da pré-matéria, quantidade de listas, distribuição estimada do tempo, fontes faltantes e limitações. Não interrompa para pedir aprovação do planejamento se todas as informações essenciais estiverem disponíveis.`;
}

function entregaPre(P, n, { pacote = false } = {}) {
  const pastas = [(P.inc.aulas || P.inc.req) && `aulas/ (um .txt por aula${P.inc.req ? ', primeiro as de pré-requisitos e depois as da pré-matéria' : ''})`, P.inc.essenciais && 'essenciais/ (um .txt por tópico da pré-matéria)', P.inc.passos && 'passo-a-passo/ (um .txt por tópico da pré-matéria)', (P.inc.listas || P.inc.req) && `listas/ (um .txt por lista${P.inc.req ? ', primeiro a diagnóstica' : ''})`, 'midia/ (figuras e interativos)'].filter(Boolean);
  return `${n}. ENTREGA${pacote ? ' DO PRÉ' : ''}

1. Gere ${pacote ? 'um .zip SEPARADO só com o pré, chamado pre-' + P.S + '.zip, e entregue-o ANTES do zip do material normal' : 'UM arquivo .zip'} com estas pastas: ${pastas.join(', ')}.
2. A primeira linha de TODO .txt diz o que ele é: "@tipo: aula", "@tipo: essencial", "@tipo: passo-a-passo" ou "@tipo: lista". Nunca omita nem mude essa linha.
3. Em cada pasta, numere os arquivos na ordem de estudo, começando em 01: 01-titulo-resumido.txt, 02-titulo-resumido.txt…
4. Use em @topico e @subtopico exatamente os mesmos nomes em todos os arquivos, copiados da divisão.
5. Se não conseguir gerar o .zip, entregue cada arquivo num bloco de código separado, na ordem, com o nome do arquivo antes; depois de cada um, cole os arquivos de texto (.html e .svg) que ele usa assim:
=== ARQUIVO: nome-do-arquivo.html ===
[código completo]
=== FIM DO ARQUIVO ===
Para figuras que não sejam texto (.png, .jpg, .gif), liste no fim o nome de cada arquivo que falta e o que ele deve mostrar.
6. Se não couber tudo numa resposta, gere em lotes (por exemplo, um tópico por vez, com tudo o que for dele) e diga no fim o que ainda falta. Os lotes não mudam os limites de tempo: a soma de todos eles respeita ${[P.inc.req && `${P.t1} min da pré-pré-matéria`, P.t2 && `${P.t2} min da pré-matéria`].filter(Boolean).join(' e ')}. Mantenha a mesma divisão, ids, nomenclatura e numeração entre os lotes.
7. Não ponha arquivos de planejamento ou controle dentro das pastas: o planejamento e o relatório vão no corpo da resposta.`;
}

/** Prompt completo do pré (sozinho). */
export function promptPre(o = {}) {
  const P = opcoes(o);
  const T = P.t1 + P.t2;
  const titulo = P.inc.req && P.t2 ? 'PRÉ-REQUISITOS + PRÉ-MATÉRIA' : P.inc.req ? 'PRÉ-REQUISITOS' : 'PRÉ-MATÉRIA';
  const nuc = nucleo(P, 1);
  let n = nuc.n;
  const partes = [
    `PRÉ-ESTUDO INTENSIVO DE DISCIPLINA UNIVERSITÁRIA — ${titulo}

Você é um professor universitário de engenharia, extremamente didático e claro, que explica cada assunto de forma completa dentro da profundidade proposta, tanto na teoria quanto na prática, sem enrolar.

Monte o material de pré-estudo da disciplina ${P.M}, a partir das fontes deste projeto, seguindo a ementa, a divisão da matéria, os objetivos de aprendizagem e todas as especificações de formato deste prompt. O material será importado para o aplicativo Oficina: respeite rigorosamente as instruções de formatação, organização, nomenclatura, metadados, arquivos, figuras e interativos. Todo arquivo gerado tem o título começando com "(Pré) ".`,
    nuc.texto,
    infos(P, ++n),
    planejamento(P, ++n),
    fontesPre(P, ++n),
    entregaPre(P, ++n),
  ];
  const f = formatos(P, n); n = f.n;
  partes.push(f.texto, MIDIA_PRE(++n), conferenciaPre(P, ++n), REGRAS_PRE(++n), relatorio(P, ++n), instrucaoFinal(P, ++n));
  partes.push(`Produza o material que você elaboraria se tivesse ${horas(T)} para preparar um estudante de engenharia${P.inc.req ? `: ${horas(P.t1)} para diagnosticar e recuperar a base universitária e ${horas(P.t2 || 0)} para ensinar, pela primeira vez, toda a disciplina` : ', ensinando pela primeira vez toda a disciplina'}, preparando-o para tentar obter ${P.nota} numa prova final abrangente e para aprofundar os conhecimentos durante o semestre.`);
  return partes.join('\n\n');
}

/** Parte do pré para pôr dentro do prompt do pacote (os formatos de arquivo e as regras gerais vêm do próprio pacote). */
export function preNoPacote(o = {}) {
  const P = opcoes(o);
  const nuc = nucleo(P, 1);
  let n = nuc.n;
  return `══════════════════════════════
ALÉM DO MATERIAL ACIMA: O PRÉ DA MATÉRIA
══════════════════════════════

Além do material normal descrito acima, monte também o PRÉ da matéria ${P.M}: um pré-estudo intensivo para eu estudar a matéria inteira ANTES de ela começar, ter um overview completo e acompanhar melhor ao longo do período. O pré é um conjunto SEPARADO de arquivos, com o título de TODO arquivo começando por "(Pré) ". Os formatos de arquivo, as figuras, as fontes, a conferência e as regras de formato são os mesmos descritos acima, com as diferenças desta seção. Para os arquivos do pré, as regras de profundidade, didática (ELI5) e tempo daqui valem no lugar das de "como montar a aula" acima.
${o.detalhesPacote ? `\nDETALHES DO PRÉ: ${String(o.detalhesPacote).trim()}\n` : ''}
${nuc.texto}

${entregaPre(P, ++n, { pacote: true })}

${relatorio(P, ++n).replace('RELATÓRIO FINAL E ROTEIRO DE ESTUDO', 'RELATÓRIO DO PRÉ E ROTEIRO DE ESTUDO')}`;
}
