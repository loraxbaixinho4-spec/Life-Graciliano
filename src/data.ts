export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quote {
  text: string;
  source: string;
  context: string;
}

export interface ComparisonPoint {
  title: string;
  graciliano: string;
  dostoievsky: string;
  synthesis: string;
}

export const BIOGRAPHY_DATA = {
  vida: {
    title: "Uma Trajetória Firme no Sertão e na História",
    text: "Nascido em Quebrangulo, Alagoas, em 1892, Graciliano Ramos de Oliveira cresceu no ambiente árido do sertão nordestino — uma paisagem física e social que moldaria permanentemente sua visão de mundo e sua estética literária. Pertencente à brilhante Geração de 1930 do Regionalismo Brasileiro, Graciliano levou a literatura nacional a patamares de profundidade psicológica inéditos.\n\nSua carreira literária teve um começo incomum: em 1928, ele foi eleito prefeito de Palmeira dos Índios. Os relatórios oficiais que redigiu para a prefeitura — repletos de um estilo seco, preciso e de uma honestidade orçamentária implacável — chamaram a atenção do editor Augusto Frederico Schmidt, no Rio de Janeiro. Esse estilo desprovido de adornos tornou-se a marca registrada de sua obra ficcional.\n\nEm 1936, no rastro da Intentona Comunista, ele foi preso sem processo ou julgamento formal pela polícia política do governo Getúlio Vargas. Essa dolorosa experiência no cárcere, que durou quase um ano, foi registrada em sua monumental obra póstuma *Memórias do Cárcere*. Graciliano faleceu em 1953, no Rio de Janeiro, consagrado como um dos pilares absolutos da prosa de língua portuguesa.",
    highlights: [
      { year: "1892", event: "Nascimento em Quebrangulo, Alagoas." },
      { year: "1928", event: "Eleito prefeito de Palmeira dos Índios. Seus relatórios municipais literários o revelam ao país." },
      { year: "1933", event: "Publicação de Caetés, seu romance de estreia, seguido por São Bernardo (1934)." },
      { year: "1936", event: "Prisão de Graciliano sob a ditadura de Getúlio Vargas. Nascimento de Angústia." },
      { year: "1938", event: "Lançamento de Vidas Secas, obra-prima que retrata a saga da família do sertanejo Fabiano." },
      { year: "1953", event: "Falecimento no Rio de Janeiro e consagração literária permanente." }
    ]
  },
  formaDeVida: {
    title: "Austeridade e a Estética do Espremer",
    text: "Graciliano Ramos vivia como escrevia: com extrema austeridade, rigor e uma aversão visceral à opulência e à falsidade. Sua figura física e moral exalava uma retidão quase ascética. Rejeitava o papel do literato vaidoso e o adjetivo fútil, preferindo a companhia do silêncio e o rigor do trabalho administrativo público, cargo que exerceu para garantir seu sustento e independência intelectual.\n\nEle encarava o ato de escrever como uma tarefa de artesão físico. Em uma de suas passagens mais célebres, comparou a escrita ao trabalho das lavadeiras de Alagoas:\n\n'Deve-se escrever da mesma maneira como as lavadeiras lá de Alagoas fazem seu trabalho. Elas começam com uma primeira lavada, molham a roupa na beira do rio, depois torcem... Depois dão uma segunda lavada, tornam a molhar, e torcem. Depois ensaboam e torcem uma, duas vezes. Depois enxaguam, dão mais uma torcida, espremendo até não pingar mais uma gota d'água. Só depois de tudo isso é que a roupa é estendida no varal.'\n\nEssa postura traduzia-se em um homem reservado, de poucas e cortantes palavras, que odiava a bajulação e enxergava as fraturas sociais do Brasil sem qualquer filtro romântico.",
    attributes: [
      { label: "Sobriedade", desc: "Aversão completa a derramamentos sentimentais, lirismos vazios ou adornos barrocos." },
      { label: "Trabalho Físico", desc: "Para ele, a escrita era artesanal, um corte cirúrgico sobre a linguagem." },
      { label: "Ascetismo", desc: "Vida modesta, focado nos problemas concretos do povo e nos abusos de poder." }
    ]
  },
  comoEraVisto: {
    title: "O Mestre Espinhoso de Humildade Profunda",
    text: "Pelo círculo literário e de amigos (como José Lins do Rego, Rachel de Queiroz, Jorge Amado e Carlos Drummond de Andrade), Graciliano era visto ao mesmo tempo com reverência tremenda e um leve receio intimidado. Era carinhosamente chamado de 'Graça' pelos mais próximos — um apelido irônico para alguém que raramente sorria, mas cuja sensibilidade humana era gigantesca.\n\nEra visto como um homem de integridade incorruptível e julgamento literário implacável. Não hesitava em apontar mediocridade, mas era o primeiro a se autoavaliar com crueza absoluta (declarava frequentemente que seus romances eram falhos ou insatisfatórios).\n\nOs críticos de sua época identificaram nele o remodelador da prosa brasileira: um escritor que rejeitou o preciosismo parnasiano para tocar na ferida viva e seca do país. Debaixo de sua casca de espinhos, seus contemporâneos sabiam que habitava um coração profundamente solidário, capaz de se indignar contra as injustiças que desumanizavam os Fabianos e as Baleias do sertão.",
    testemonies: [
      { author: "Carlos Drummond de Andrade", quote: "A precisão matemática de seu estilo era, na verdade, a sua forma mais nobre de moralidade." },
      { author: "Rachel de Queiroz", quote: "Atrás daquele homem carrancudo, austero, escondia-se o mais terno e fiel dos companheiros." },
      { author: "Antonio Candido", quote: "Graciliano eliminou o 'ruído de fundo' da prosa brasileira, deixando a nota pura e dolorosa da realidade." }
    ]
  }
};

export const DOSTOIEVSKY_COMPARISON: ComparisonPoint[] = [
  {
    title: "1. A Sondagem do Subsolo Humano",
    graciliano: "Em *Angústia*, Luís da Silva é um pequeno burocrata e revisor de Alagoas que rumina sua miséria moral, ciúme do rival Julião Tavares e rancor social em um fluxo febril de pensamentos acumulados em seu quarto imundo.",
    dostoievsky: "Em *Memórias do Subsolo*, o narrador anônimo desfia sua inveja, orgulho doentio e impotência social, atacando a racionalidade moderna e a sua própria degradação psicológica a partir de sua habitação claustrofóbica.",
    synthesis: "Ambos desnudam a mente de homens humilhados e ofendidos. Luís da Silva é o legítimo herdeiro brasileiro do Homem do Subsolo: recluso, atormentado pelo rancor e impotente diante da engrenagem social."
  },
  {
    title: "2. O Crime Espicaçado pela Culpa",
    graciliano: "Luís da Silva comete o assassinato de Julião Tavares. Após o ato, sua mente entra em um colapso de delírios febris, em que o limite entre a realidade de Maceió e seus fantasmas de infância se dissolvem em pura alucinação de culpa.",
    dostoievsky: "Raskolnikov, em *Crime e Castigo*, assassina a velha usurária. A partir de então, o romance torna-se um laboratório clínico da febre da culpa, onde a vigilância interna consome sua sanidade física e mental.",
    synthesis: "O crime não é uma aventura policial, mas uma fratura psicológica. A perseguição não é exercida principalmente pela polícia externa (como o delegado Porfírio em Dostoiévski), mas pela própria mente que racha sob o peso do ato."
  },
  {
    title: "3. A Estética: Escassez Feroz contra Dilúvio Clínico",
    graciliano: "Usa um bisturi estilístico. Suas frases são curtas, cortantes, sem adjetivações sentimentais. A opressão psicológica é representada por meio do silêncio, das elipses e do vazio expressivo.",
    dostoievsky: "Usa um turbilhão verbal. Seus romances são polifônicos, dramáticos, compostos de longos diálogos febris, confissões imensas de centenas de páginas e crises epiléticas de revelação espiritual.",
    synthesis: "Eis o contraste estilístico mais fascinante: Graciliano ramos alcança a mesma profundidade psicológica de Dostoiévski pela via oposta — não pela acumulação febril de palavras, mas pela contenção seca e rigorosa do silêncio."
  },
  {
    title: "4. Os Oprimidos e a Desumanização",
    graciliano: "Em *Vidas Secas*, a seca reduz os retirantes Fabiano e Sinhá Vitória a um estado quase animal. A cachorra Baleia é humanizada, enquanto os homens perdem a articulação verbal, mostrando como as condições sociais roubam a dignidade humana.",
    dostoievsky: "Em obras como *Humilhados e Ofendidos* e *Recordações da Casa dos Mortos*, as condições de extrema pobreza e aprisionamento na Sibéria reduzem os seres humanos a pedaços de carne degradados, testando seus limites éticos.",
    synthesis: "Ambos os autores são grandes cronistas da dor. Eles se recusam a romantizar a pobreza: para eles, a opressão deforma o ser humano e esmaga o espírito, criando indivíduos fragmentados e desesperados."
  },
  {
    title: "5. A Saída: Materialismo Crítico vs. Transcendência Espiritual",
    graciliano: "Filosoficamente vinculado ao materialismo histórico, Graciliano Ramos não busca consolas ou redenção divina. O sofrimento é social e terreno, e a saída está na consciência e na transformação das estruturas sociais, ou resta a trágica resignação.",
    dostoievsky: "Movido por uma intensa angústia religiosa, Dostoiévski busca a cura do sofrimento na fé mística, no amor cristão sacrificial (como o de Sônia por Raskolnikov) e na regeneração espiritual através do sofrimento aceito.",
    synthesis: "Onde o gênio russo encontra a transcendência na luz da cruz e no espiritualismo eslavo, o sábio alagoano finca os pés na terra batida e seca, apontando que a salvação das 'vidas secas' é uma questão material, política e humana."
  }
];

export const LITERARY_QUOTES: Quote[] = [
  {
    text: "A palavra não foi feita para enfeitar, brilhar como ouro falso; a palavra foi feita para dizer.",
    source: "Graciliano Ramos",
    context: "Sua máxima sobre a função social e estética da linguagem — um combate à afetação literária."
  },
  {
    text: "Fabiano... governava o mundo, mas não sabia falar... Às vezes, porém, convencia-se de que era gente.",
    source: "Vidas Secas (Graciliano Ramos)",
    context: "Uso dramático do discurso livre para expressar a profunda alienação linguística e humana do sertanejo."
  },
  {
    text: "A dor e o sofrimento são sempre inevitáveis para uma inteligência generosa e um coração profundo.",
    source: "Crime e Castigo (Fiódor Dostoiévski)",
    context: "A conexão direta com Luís da Silva de 'Angústia' — a mente atormentada pelo peso de sua própria consciência."
  },
  {
    text: "Antes de mais nada, amemos a vida mais do que o seu sentido.",
    source: "Os Irmãos Karamazov (Fiódor Dostoiévski)",
    context: "O apelo vital que contrasta com o niilismo e pessimismo que assombram tanto os heróis russos quanto os de Graciliano."
  },
  {
    text: "A terra é uma coisa terrível. É um deserto onde a gente caminha sob um sol de fogo sem achar uma sombra.",
    source: "Angústia (Graciliano Ramos)",
    context: "A analogia entre o cenário de Maceió/interior e a asfixia psicológica que consome o narrador."
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Em qual cidade Graciliano Ramos atuou como prefeito, redigindo relatórios municipais tão brilhantes e secos que atraíram o olhar de editores cariocas?",
    options: [
      "Maceió (AL)",
      "Palmeira dos Índios (AL)",
      "Quebrangulo (AL)",
      "Recife (PE)"
    ],
    correctIndex: 1,
    explanation: "Em Palmeira dos Índios, Graciliano escreveu relatórios de prestação de contas que são puras relíquias literárias: diretos, secos de futilidades e implacavelmente éticos."
  },
  {
    id: 2,
    question: "Qual célebre metáfora Graciliano usou para explicar o seu exaustivo e rigoroso processo de revisão de texto?",
    options: [
      "Esculpir mármore até que sobre apenas a alma.",
      "Lixar a madeira até suavizar todas as farpas da palavra.",
      "As lavadeiras de Alagoas lavando e espremendo a roupa até não pingar uma gota a mais.",
      "Peneirar ouro na corrente de água barrenta do sertão."
    ],
    correctIndex: 2,
    explanation: "Ele ensinava que escrever deve ser como as lavadeiras de Alagoas: lavar, ensaboar, enxaguar e espremer a roupa repetidamente, até que não reste qualquer gota/palavra inútil."
  },
  {
    id: 3,
    question: "Qual obra de Graciliano Ramos apresenta como protagonista Luís da Silva, um rancoroso funcionário público frequentemente apontado como o 'Homem do Subsolo' brasileiro?",
    options: [
      "Vidas Secas",
      "São Bernardo",
      "Caetés",
      "Angústia"
    ],
    correctIndex: 3,
    explanation: "Publicado em 1936, 'Angústia' é o romance mais existencial e psicológico de Graciliano. A mente febril de Luís da Silva racha de ciúme, inveja social e culpa, ecoando as dores dostoiévskianas."
  },
  {
    id: 4,
    question: "Como o círculo intelectual dos anos 30 via Graciliano Ramos (a quem chamavam intimamente de 'Graça')?",
    options: [
      "Como um aristocrata elegante, fã de grandes jantares e discussões acadêmicas em salões refinados.",
      "Como uma figura austera, honesta até a crueza, mestre da precisão técnica mas detentor de imensa sensibilidade.",
      "Como um diletante místico que buscava inspiração no sobrenatural e na feitiçaria sertaneja.",
      "Como um escritor apressado que detestava gastar tempo revisando seus próprios textos."
    ],
    correctIndex: 1,
    explanation: "Os amigos o sabiam espinhoso e avesso a sentimentalismos fáceis, porém dono de uma integridade moral inabalável e generosa compaixão com os humildes."
  },
  {
    id: 5,
    question: "A principal diferença filosófica entre Graciliano Ramos e Fiódor Dostoiévski sobre o sofrimento reside em:",
    options: [
      "Graciliano via o sofrimento como um enigma puramente físico; Dostoiévski achava que a dor era uma ilusão.",
      "Dostoiévski ruma à redenção cristã e transcendência espiritual; Graciliano Ramos mantém-se fiel ao materialismo secular e à crítica social.",
      "Graciliano acreditava no heroísmo burguês para restaurar a ordem; Dostoiévski defendia a revolução anarquista armada.",
      "Ambos defendiam o mesmo misticismo católico para aplacar as dores do homem pobre."
    ],
    correctIndex: 1,
    explanation: "Onde Dostoiévski busca pacificar a dor humana no altar da fé e purificação da dor (como Sônia em Crime e Castigo), Graciliano aponta que o sofrimento está fincado nas estruturas materiais brutas do mundo real."
  },
  {
    id: 6,
    question: "Qual célebre personagem de 'Vidas Secas' representa a humanidade mais compassiva da obra, ironicamente contrastando com as dificuldades linguísticas de seus donos humanos?",
    options: [
      "O Soldado Amarelo",
      "O Menino Mais Velho",
      "A cachorra Baleia",
      "Sinhá Vitória"
    ],
    correctIndex: 2,
    explanation: "Baleia é humanizada por Graciliano Ramos: ela sonha com um mundo cheio de preás gordos em seu leito de morte, evidenciando que, sob a extrema penúria da seca, as barreiras entre homens e animais se misturam sutilmente."
  }
];

export const QUIZ_QUESTIONS_LV2: QuizQuestion[] = [
  {
    id: 1,
    question: "O protagonista de 'São Bernardo', Paulo Honório, busca controlar tudo e todos ao seu redor (terras, pessoas, esposas) como mercadorias. Qual herói trágico de Dostoiévski compartilha dessa lógica fria e calculista antes de desmoronar moralmente?",
    options: [
      "Dmitri Karamazov, impulsionado por suas paixões carnais desmedidas.",
      "Raskólnikov, com sua teoria utilitarista de que homens extraordinários estão acima do bem e do mal.",
      "Príncipe Mishkin, cuja bondade divina é confundida com idiotice pelas engrenagens sociais.",
      "Aliocha Karamazov, o jovem monge movido pela compaixão espiritual absoluta."
    ],
    correctIndex: 1,
    explanation: "Paulo Honório racionaliza as relações humanas através do valor e propriedade, assim como Raskólnikov tenta usar lógica fria e utilitária para justificar seu assassinato antes de ser engolido pela própria humanidade."
  },
  {
    id: 2,
    question: "Ambos os autores viveram o horror do cárcere político e transformaram a opressão em literatura. Quais são os respectivos livros autobiográficos gerados por essas dolorosas experiências de prisão em Alagoas/Ilha Grande e na Sibéria?",
    options: [
      "São Bernardo (Graciliano) & O Jogador (Dostoiévski).",
      "Vidas Secas (Graciliano) & Demônios (Dostoiévski).",
      "Memórias do Cárcere (Graciliano) & Recordações da Casa dos Mortos (Dostoiévski).",
      "Infância (Graciliano) & Diário de um Escritor (Dostoiévski)."
    ],
    correctIndex: 2,
    explanation: "Graciliano escreveu 'Memórias do Cárcere' expondo os abusos do Estado Novo varguista. Dostoiévski escreveu 'Recordações da Casa dos Mortos' retratando a vida de detentos siberianos, obra recomendada pelo próprio Tolstói."
  },
  {
    id: 3,
    question: "Enquanto Dostoiévski é famoso por sua prolixidade polifônica e diálogos tormentosos, Graciliano Ramos prefere a 'estética da secura'. Como essa divergência técnica se manifesta na psicologia dos personagens?",
    options: [
      "Os personagens russos não pensam, agem puramente; os de Graciliano deliberam infinitamente em preces.",
      "Os russos verbalizam seus abismos em longas confissões febris; os sertanejos de Graciliano sofrem em silêncio rústico, bloqueados pela falta de linguagem.",
      "Ambos usam o mesmo fluxo rápido e alegre de pensamentos parnasianos.",
      "Os russos só revelam seus sentimentos nas cartas; os brasileiros usam metáforas rituais."
    ],
    correctIndex: 1,
    explanation: "É o contraste definitivo: o sofrimento dostoiévskiano é barulhento, transborda em discursos convulsivos. O sofrimento graciliano se asfixia na mudez e incompreensão expressiva dos retirantes e sertanejos."
  },
  {
    id: 4,
    question: "No clímax perturbador de 'Angústia', Luís da Silva assassina Julião Tavares de forma impulsiva. Qual é a reação imediata do protagonista que estabelece um laço umbilical com o romance 'Crime e Castigo'?",
    options: [
      "Ele foge para a Europa enriquecido com os segredos do rival.",
      "Ele se entrega rindo ao delegado, orgulhoso e destemido de sua audácia.",
      "Ele é acometido por uma febre delirante, onde seus pesadelos confundem o crime com fantasmas do passado e culpas irracionais.",
      "Ele decide se purificar no rio São Francisco, tornando-se um pregador místico."
    ],
    correctIndex: 2,
    explanation: "Assim como Raskólnikov cai em estado febril delirante, Luís da Silva desmorona mentalmente numa asfixiante ruminata mental, tendo visões monstruosas de Julião Tavares e de si mesmo corda ao pescoço."
  },
  {
    id: 5,
    question: "Em 'Vidas Secas', a cadela Baleia sonha com preás gordos ao morrer. Em 'Os Irmãos Karamazov', uma criança morre injustamente, o que faz Ivan Karamazov 'devolver seu bilhete de entrada' a Deus. O que essas passagens revelam sobre os autores?",
    options: [
      "Uma aversão completa ao naturalismo científico do século XIX.",
      "Uma recusa ética em fechar os olhos diante do escândalo da dor e do sofrimento dos inocentes.",
      "Que ambos eram ávidos defensores da caça recreativa e da exploração animal.",
      "Um desejo otimista e romântico de superação mágica através do realismo fantástico."
    ],
    correctIndex: 2,
    explanation: "Nenhum deles tolera o sofrimento gratuito. A morte dolorosa da dócil Baleia e as tragédias infantis descritas por Ivan Karamazov são denúncias pungentes contra a crueldade da nossa existência material e metafísica."
  },
  {
    id: 6,
    question: "Se Dostoiévski encontra a luz no fim do túnel por meio do auto-sacrifício e do amor divino místico, onde Graciliano apóia sua ténue esperança de emancipação do homem?",
    options: [
      "Na conversão religiosa em massa das elites latifundiárias nordestinas.",
      "No materialismo secular, na tomada de consciência social e na união política contra as forças feudais reais.",
      "No conformismo de que o sertão é predestinado astronomicamente a ser eterno e imutável.",
      "No retorno das oligarquias coloniais benevolentes de Palmeira dos Índios."
    ],
    correctIndex: 1,
    explanation: "Graciliano é um escritor do materialismo dialético e engajamento secular. Para ele, a dor do homem sertanejo não é provação divina ou misticismo eslavo, mas fruto das estruturas políticas e sociais que dependem da ação humana para mudar."
  }
];

