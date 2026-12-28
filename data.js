/**
 * Configuração e dados da árvore genealógica (enriquecida com FamilySearch).
 *
 * Links prontos para enviar para cada família (sem misturar perguntas):
 * - Árvore do Vitor (expansível):       index.html
 * - Bahia (Lado Paterno):               index.html?ramo=bahia-paterno
 * - Bahia (Cordeiro & Martins):         index.html?ramo=bahia-cordeiro
 * - Minas Gerais & Açores:              index.html?ramo=minas-acores
 * - Bahia (Lyrio & Cardoso):            index.html?ramo=bahia-lyrio
 * - Painel de links (só para o Vitor):  index.html?admin=1
 */
window.FAMILY_TREE_CONFIG = {
  coordinatorName: "Vitor",
  whatsappNumber: "", // Opcional: só números com DDI+DDD, ex.: "5575999999999"
  googleFormUrl: "",
  lastUpdated: "28/12/2026"
};

window.FAMILY_TREE_DATA = {
  families: {
    "vitor": {
      id: "vitor",
      title: "Árvore da Família do Vitor",
      subtitle: "Toque em expandir para subir gerações, ou toque em qualquer pessoa para adicionar pais, irmãos ou datas.",
      places: "Bahia, Minas Gerais, Rio de Janeiro e Açores",
      rootId: "vitor",
      initialExpanded: ["vitor"],
      showMissionsOnRoot: false,
      missions: []
    },
    "bahia-paterno": {
      id: "bahia-paterno",
      title: "Bahia · Carneiro da Silva & Cordeiro",
      subtitle: "Explore a partir de Antonio e toque em expandir para subir gerações. Complete pais, irmãos ou datas que lembrar.",
      places: "Teofilândia e Candeal, BA",
      rootId: "antonio",
      initialExpanded: ["antonio"],
      showMissionsOnRoot: true,
      missions: [
        {
          id: "m-carneiro",
          title: "Quem eram os pais e irmãos de José Carneiro da Silva?",
          description: "Sabemos da ligação com Teofilândia (BA), mas ainda faltam os nomes dos pais, irmãos e as datas dele.",
          subject: "José Carneiro da Silva (Teofilândia, BA)",
          direction: "Pais / Irmãos",
          hint: "Qualquer nome de pai, mãe, irmão, fazenda ou data aproximada ajuda a destravar esse ramo."
        },
        {
          id: "m-izabel-pai",
          title: "Quem era o pai e os irmãos de Izabel Cordeiro da Silva?",
          description: "Sabemos que a mãe dela era Cecília Cordeiro da Silva (Candeal, BA) e que ela nasceu em 08/09/1939.",
          subject: "Izabel Cordeiro da Silva e Cecília Cordeiro da Silva",
          direction: "Pais / Irmãos",
          hint: "Você lembra o nome do pai da Izabel, os irmãos dela ou se Cecília era irmã de José dos Santos Cordeiro?"
        }
      ]
    },
    "bahia-cordeiro": {
      id: "bahia-cordeiro",
      title: "Bahia · Cordeiro & Alves Martins",
      subtitle: "Explore a partir de Vivaldo e toque em expandir para subir gerações em Candeal e Tanquinho.",
      places: "Candeal e Tanquinho, BA",
      rootId: "vivaldo",
      initialExpanded: ["vivaldo"],
      showMissionsOnRoot: true,
      missions: [
        {
          id: "m-cordeiro-irmaos",
          title: "José dos Santos Cordeiro e Cecília Cordeiro da Silva eram irmãos?",
          description: "Na família conta-se que Vivaldo e Izabel eram primos carnais. Buscamos confirmar se José e Cecília eram filhos dos mesmos pais, e se havia um irmão chamado João dos Santos Cordeiro.",
          subject: "Irmãos de José dos Santos Cordeiro (Candeal, BA)",
          direction: "Pros lados (irmãos)",
          hint: "Você lembra os nomes dos irmãos do José ou da Cecília em Candeal?"
        },
        {
          id: "m-cordeiro-idade",
          title: "Em que ano nasceu José dos Santos Cordeiro?",
          description: "Na certidão de casamento de 1923 (Candeal) consta 33 anos (nasc. ~1890), mas em outra anotação aparece 05/09/1900.",
          subject: "José dos Santos Cordeiro (data de nascimento)",
          direction: "Completar dados",
          hint: "Alguém tem foto de documento, carteira de trabalho, título ou certidão de óbito dele?"
        }
      ]
    },
    "minas-acores": {
      id: "minas-acores",
      title: "Minas Gerais & Açores",
      subtitle: "Explore a partir de Zilda e suba geração por geração até Miraí, Resende e a Ilha do Pico (Portugal).",
      places: "Inhapim, Dom Cavati, Miraí (MG), Resende (RJ) e Açores",
      rootId: "zilda",
      initialExpanded: ["zilda"],
      showMissionsOnRoot: true,
      missions: [
        {
          id: "m-delfina-joaquina",
          title: "Onde e quando faleceram Joaquina Honória e José Leite?",
          description: "Para fechar 100% a ligação entre Dom Cavati/Inhapim e Miraí, procuramos o falecimento da Joaquina e os nomes dos irmãos da Delfina Leite da Silva.",
          subject: "Joaquina Honória, José Leite da Silva e irmãos da Delfina",
          direction: "Completar dados",
          hint: "Você lembra de tios ou tias da Delfina, de alguma parente chamada Fortunata, ou onde Joaquina foi sepultada?"
        },
        {
          id: "m-mariano",
          title: "Mais dados sobre Francisco José Mariano e a família Soares",
          description: "Sabemos que os pais dele eram Joviano Soares e Jovina Maria Soares e que um dos filhos foi Joércio, mas faltam datas, cidades e outros irmãos.",
          subject: "Francisco José Mariano (pais Joviano e Jovina Soares)",
          direction: "Pros lados / Pra cima",
          hint: "Em qual cidade ele nasceu? Quem eram os irmãos dele e os filhos além do Joércio?"
        }
      ]
    },
    "bahia-lyrio": {
      id: "bahia-lyrio",
      title: "Bahia · Lyrio, Almeida & Cardoso",
      subtitle: "Toque em expandir para subir gerações nos ramos Lyrio, Almeida Sampaio, Souza Lemos e Cardoso (com retratos históricos do FamilySearch).",
      places: "Salvador, Castro Alves e Conceição do Almeida, BA",
      rootId: "milena",
      initialExpanded: ["milena"],
      showMissionsOnRoot: true,
      missions: [
        {
          id: "m-xavier",
          title: "Origem de Bibiano Xavier e avós de Joel Cardoso dos Santos",
          description: "Joel nasceu em 29/05/1945 em Castro Alves (BA). A família comenta que o pessoal de Bibiano Xavier não seria do Brasil, mas achamos uma pista de 1933 em Conceição do Almeida.",
          subject: "Joel Cardoso dos Santos / Bibiano Xavier e Izabel Cardoso",
          direction: "Pra cima (pais/avós)",
          hint: "Alguém tem a certidão de nascimento ou casamento do Joel (com os nomes dos avós) ou lembra de onde veio o sobrenome Xavier?"
        },
        {
          id: "m-lyrio",
          title: "Irmãos, histórias ou fotos de Humberto Lyrio e Alzira",
          description: "Subimos várias gerações dos ramos Lyrio, Almeida Sampaio e Souza Lemos. Nomes de irmãos, histórias ou fotos novas são muito bem-vindos.",
          subject: "Humberto de Almeida Lyrio e Alzira de Souza Lemos",
          direction: "Pros lados (irmãos/histórias)",
          hint: "Nomes de irmãos, apelidos ou fotos antigas desse casal ajudam a completar a árvore."
        }
      ]
    }
  },

  people: {
    "vitor": {
      id: "vitor",
      name: "Vitor",
      relation: "Raiz desta árvore",
      living: true,
      status: "confirmed",
      dates: "",
      place: "Bahia / Minas Gerais",
      parents: ["antonio", "lado-materno"],
      siblings: [],
      facts: [
        { label: "Como navegar", value: "Toque em Expandir acima para abrir o lado paterno e o lado materno." }
      ],
      missing: "",
      note: "Pessoas vivas aparecem apenas com o primeiro nome por privacidade."
    },

    "antonio": {
      id: "antonio",
      name: "Antonio",
      relation: "Pai de Vitor (Lado Paterno)",
      living: true,
      status: "confirmed",
      dates: "",
      place: "Candeal e Teofilândia, BA",
      parents: ["jose-carneiro", "izabel-cordeiro"],
      siblings: [],
      facts: [
        { label: "Origem da família", value: "Candeal e Teofilândia, BA" }
      ],
      missing: "",
      note: "Pessoa viva: apenas primeiro nome por privacidade."
    },

    "lado-materno": {
      id: "lado-materno",
      name: "Lado Materno",
      relation: "Conexão com os avós Vivaldo e Zilda",
      living: true,
      status: "confirmed",
      dates: "",
      place: "Candeal (BA) & Inhapim/Miraí (MG)",
      parents: ["vivaldo", "zilda"],
      siblings: [],
      facts: [
        { label: "Ramos acima", value: "Cordeiro & Martins (BA) e Leite da Silva / Mariano / Açores" }
      ],
      missing: "",
      note: "Toque em Expandir acima para ver os ramos de Vivaldo e Zilda."
    },

    "jose-carneiro": {
      id: "jose-carneiro",
      name: "José Carneiro da Silva",
      relation: "Avô paterno",
      status: "missing",
      dates: "Datas a descobrir",
      place: "Teofilândia, BA",
      parents: [],
      siblings: [],
      facts: [
        { label: "Região", value: "Teofilândia, BA" },
        { label: "Casamento", value: "Com Izabel Cordeiro da Silva" }
      ],
      missing: "Faltam nomes dos pais, avós, irmãos e datas de nascimento/falecimento.",
      note: ""
    },

    "izabel-cordeiro": {
      id: "izabel-cordeiro",
      name: "Izabel Cordeiro da Silva",
      relation: "Avó paterna",
      status: "confirmed",
      dates: "08/09/1939 – 08/07/2020",
      place: "Candeal, BA",
      parents: ["pai-izabel", "cecilia-cordeiro"],
      siblings: [],
      facts: [
        { label: "Nascimento", value: "08/09/1939, Candeal, BA" },
        { label: "Falecimento", value: "08/07/2020" },
        { label: "Mãe", value: "Cecília Cordeiro da Silva" }
      ],
      missing: "Falta confirmar o nome do pai e os irmãos da Izabel.",
      note: "Na família diz-se que Izabel e Vivaldo eram primos carnais."
    },

    "pai-izabel": {
      id: "pai-izabel",
      name: "Pai de Izabel (a descobrir)",
      relation: "Bisavô paterno",
      status: "missing",
      dates: "",
      place: "Candeal, BA",
      parents: [],
      siblings: [],
      facts: [],
      missing: "Ainda não temos o nome nem os dados do pai de Izabel Cordeiro da Silva.",
      note: ""
    },

    "cecilia-cordeiro": {
      id: "cecilia-cordeiro",
      name: "Cecília Cordeiro da Silva",
      relation: "Bisavó paterna (mãe de Izabel)",
      status: "clue",
      dates: "Datas a descobrir",
      place: "Candeal, BA",
      parents: [],
      siblings: [
        { name: "José dos Santos Cordeiro?", note: "Possível irmão (pista)" }
      ],
      facts: [
        { label: "Região", value: "Candeal, BA" },
        { label: "Filha conhecida", value: "Izabel Cordeiro da Silva (1939–2020)" }
      ],
      missing: "Confirmar se era irmã de José dos Santos Cordeiro e quem eram seus pais e irmãos.",
      note: "Se era irmã de José dos Santos Cordeiro, os pais dela seriam José Bernardino Cordeiro e Victorina Cordeiro das Mercês."
    },

    "vivaldo": {
      id: "vivaldo",
      name: "Vivaldo",
      relation: "Avô materno",
      living: true,
      status: "confirmed",
      dates: "",
      place: "Candeal / Feira de Santana, BA",
      parents: ["jose-santos-cordeiro", "antonia-alves-martins"],
      siblings: [],
      facts: [
        { label: "Casamento", value: "Com Zilda (ramo Minas & Açores)" }
      ],
      missing: "",
      note: "Apenas primeiro nome por privacidade. Na família diz-se que Vivaldo e Izabel eram primos carnais."
    },

    "jose-santos-cordeiro": {
      id: "jose-santos-cordeiro",
      name: "José dos Santos Cordeiro",
      relation: "Bisavô (pai de Vivaldo)",
      status: "confirmed",
      dates: "Cas. 24/01/1923",
      place: "Candeal, BA",
      parents: ["jose-bernardino", "victorina-merces"],
      siblings: [
        { name: "Cecília Cordeiro?", note: "Possível irmã" },
        { name: "João dos Santos Cordeiro?", note: "Possível irmão (pai de Aldete, 1917)" }
      ],
      facts: [
        { label: "Casamento civil", value: "24/01/1923, Candeal, BA (livro 05, fl. 184)" },
        { label: "Profissão", value: "Lavrador, natural de Candeal" }
      ],
      missing: "Divergência na idade: certidão de 1923 diz ~33 anos (nasc. ~1890), outra anotação diz 05/09/1900. Faltam irmãos confirmados.",
      note: ""
    },

    "antonia-alves-martins": {
      id: "antonia-alves-martins",
      name: "Antonia Alves Martins",
      relation: "Bisavó (mãe de Vivaldo)",
      status: "confirmed",
      dates: "Bat. 06/07/1901",
      place: "Tanquinho & Candeal, BA",
      parents: ["joao-jose-martins", "martiniana-martins"],
      siblings: [],
      facts: [
        { label: "Batismo", value: "06/07/1901, Tanquinho, BA" },
        { label: "Casamento civil", value: "24/01/1923, Candeal, BA (23 anos)" },
        { label: "Profissão", value: "Costureira" }
      ],
      missing: "Faltam data de falecimento e os nomes dos irmãos dela.",
      note: ""
    },

    "jose-bernardino": {
      id: "jose-bernardino",
      name: "José Bernardino Cordeiro",
      relation: "Trisavô (pai de José dos Santos)",
      status: "confirmed",
      dates: "Século XIX",
      place: "Candeal, BA",
      parents: [],
      siblings: [],
      facts: [
        { label: "Fonte", value: "Certidão de casamento do filho (1923)" }
      ],
      missing: "Faltam datas, outros filhos e os nomes dos pais dele.",
      note: ""
    },

    "victorina-merces": {
      id: "victorina-merces",
      name: "Victorina Cordeiro das Mercês",
      relation: "Trisavó (mãe de José dos Santos)",
      status: "confirmed",
      dates: "Século XIX",
      place: "Candeal, BA",
      parents: [],
      siblings: [],
      facts: [
        { label: "Fonte", value: "Certidão de casamento do filho (1923)" }
      ],
      missing: "Faltam datas, outros filhos e os nomes dos pais dela.",
      note: ""
    },

    "joao-jose-martins": {
      id: "joao-jose-martins",
      name: "João José Martins",
      relation: "Trisavô (pai de Antonia)",
      status: "confirmed",
      dates: "Século XIX",
      place: "Tanquinho / Candeal, BA",
      parents: [],
      siblings: [],
      facts: [
        { label: "Fonte", value: "Batismo de Antonia (1901) e casamento (1923)" }
      ],
      missing: "Faltam datas, outros filhos e os nomes dos pais.",
      note: ""
    },

    "martiniana-martins": {
      id: "martiniana-martins",
      name: "Martiniana Alves Martins",
      relation: "Trisavó (mãe de Antonia)",
      status: "confirmed",
      dates: "Século XIX",
      place: "Tanquinho / Candeal, BA",
      parents: [],
      siblings: [],
      facts: [
        { label: "Fonte", value: "Batismo de Antonia (1901) e casamento (1923)" }
      ],
      missing: "Faltam datas, outros filhos e os nomes dos pais.",
      note: ""
    },

    // --- Minas Gerais, Rio & Açores ---
    "zilda": {
      id: "zilda",
      name: "Zilda",
      relation: "Avó materna",
      living: true,
      status: "confirmed",
      dates: "",
      place: "Minas Gerais / Bahia",
      parents: ["francisco-mariano", "delfina-leite"],
      siblings: [
        { name: "Joércio", note: "Irmão confirmado" }
      ],
      facts: [
        { label: "Casamento", value: "Com Vivaldo (ramo Cordeiro & Martins)" }
      ],
      missing: "",
      note: "Pessoa viva: apenas primeiro nome. Lembra de uma parente chamada \"Fortunata\" na família."
    },

    "francisco-mariano": {
      id: "francisco-mariano",
      name: "Francisco José Mariano",
      relation: "Bisavô materno",
      status: "confirmed",
      dates: "Datas a descobrir",
      place: "Minas Gerais",
      parents: ["joviano-soares", "jovina-soares"],
      siblings: [],
      facts: [
        { label: "Casamento", value: "Com Delfina Leite da Silva" },
        { label: "Filhos conhecidos", value: "Zilda, Joércio (e outros a completar)" }
      ],
      missing: "Faltam cidade/datas de nascimento e falecimento e os nomes dos irmãos dele.",
      note: ""
    },

    "joviano-soares": {
      id: "joviano-soares",
      name: "Joviano Soares",
      relation: "Trisavô (pai de Francisco Mariano)",
      status: "confirmed",
      dates: "",
      place: "Minas Gerais",
      parents: [],
      siblings: [],
      facts: [],
      missing: "Faltam datas, cidade, irmãos e pais de Joviano Soares.",
      note: ""
    },

    "jovina-soares": {
      id: "jovina-soares",
      name: "Jovina Maria Soares",
      relation: "Trisavó (mãe de Francisco Mariano)",
      status: "confirmed",
      dates: "",
      place: "Minas Gerais",
      parents: [],
      siblings: [],
      facts: [],
      missing: "Faltam datas, cidade, irmãos e pais de Jovina Maria Soares.",
      note: ""
    },

    "delfina-leite": {
      id: "delfina-leite",
      name: "Delfina Leite da Silva",
      relation: "Bisavó materna",
      status: "confirmed",
      dates: "Nasc. 12/06/1914",
      place: "Inhapim / Dom Cavati, MG",
      parents: ["jose-leite", "joaquina-honoria"],
      siblings: [],
      facts: [
        { label: "Nascimento", value: "12/06/1914, região de Inhapim, MG (reg. tardio 1954, Dom Cavati)" },
        { label: "Casamento", value: "Com Francisco José Mariano" }
      ],
      missing: "Faltam os nomes dos irmãos da Delfina, o batismo (1914–1916) e data/local de falecimento.",
      note: "Na certidão de 1954 os avós foram copiados por engano da família do marido."
    },

    "jose-leite": {
      id: "jose-leite",
      name: "José Leite da Silva",
      relation: "Trisavô (pai de Delfina)",
      status: "confirmed",
      dates: "Cas. 08/04/1893 (pista)",
      place: "Miraí / Inhapim, MG",
      parents: ["antonio-leite", "maria-cecilia"],
      siblings: [],
      facts: [
        { label: "Casamento (pista Miraí)", value: "08/04/1893 em Miraí, MG, com Joaquina Honória de Jesus" },
        { label: "Documento", value: "Escritura de 27/09/1907 em Dores da Vitória (Miraí)" }
      ],
      missing: "Faltam datas de nascimento e falecimento e os irmãos dele.",
      note: ""
    },

    "antonio-leite": {
      id: "antonio-leite",
      name: "Antônio Leite da Silva",
      relation: "Tetravô (pai de José Leite)",
      status: "confirmed",
      dates: "Século XIX",
      place: "Minas Gerais",
      parents: [],
      siblings: [],
      facts: [],
      missing: "Faltam datas, cidade e outros filhos.",
      note: ""
    },

    "maria-cecilia": {
      id: "maria-cecilia",
      name: "Maria Cecília de Jesus",
      relation: "Tetravó (mãe de José Leite)",
      status: "confirmed",
      dates: "Século XIX",
      place: "Minas Gerais",
      parents: [],
      siblings: [],
      facts: [],
      missing: "Faltam datas, cidade e outros filhos.",
      note: ""
    },

    "joaquina-honoria": {
      id: "joaquina-honoria",
      name: "Joaquina Honória da Silva (ou de Jesus)",
      relation: "Trisavó (mãe de Delfina)",
      status: "clue",
      dates: "c. 1875",
      place: "Miraí / Dom Cavati, MG",
      parents: ["francisco-simoes", "maria-neves"],
      siblings: [
        { name: "Maria Fortunata da Conceição", note: "Irmã (c. 1874, cas. 1894 Miraí)" }
      ],
      facts: [
        { label: "Pista de família", value: "Lembrança de uma parente chamada \"Fortunata\"" }
      ],
      missing: "Falta a data e o local de falecimento/sepultamento (possivelmente Dom Cavati) para provar 100% o elo com Miraí.",
      note: ""
    },

    "francisco-simoes": {
      id: "francisco-simoes",
      name: "Francisco Antônio Simões",
      relation: "Tetravô (pista Miraí)",
      status: "clue",
      dates: "Século XIX",
      place: "Portugal → Resende (RJ) / Miraí (MG)",
      parents: ["antonio-simoes", "anna-peixoto"],
      siblings: [],
      facts: [
        { label: "Origem", value: "Portugal (região exata a descobrir)" },
        { label: "Documentos", value: "Testamento do Capitão (1887) e escritura em Miraí (1907)" }
      ],
      missing: "Falta a cidade exata em Portugal e o registro do casamento em Resende (c. 1869).",
      note: ""
    },

    "antonio-simoes": {
      id: "antonio-simoes",
      name: "Antônio Simões",
      relation: "Pentavô (FamilySearch)",
      status: "clue",
      dates: "Século XIX",
      place: "Portugal",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "Árvore FamilySearch (pai de Francisco Antônio Simões)" }],
      missing: "Faltam datas e freguesia em Portugal.",
      note: ""
    },

    "anna-peixoto": {
      id: "anna-peixoto",
      name: "Anna Peixoto",
      relation: "Pentavó (FamilySearch)",
      status: "clue",
      dates: "Século XIX",
      place: "Portugal",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "Árvore FamilySearch (mãe de Francisco Antônio Simões)" }],
      missing: "Faltam datas e freguesia em Portugal.",
      note: ""
    },

    "maria-neves": {
      id: "maria-neves",
      name: "Maria Antonia / Pereira das Neves",
      relation: "Tetravó (pista Miraí & Resende)",
      status: "clue",
      dates: "Século XIX",
      place: "Resende (RJ) / Miraí (MG)",
      parents: ["capitao-neves", "joaquina-honoria-neves"],
      siblings: [],
      facts: [
        { label: "Origem", value: "Resende, RJ" },
        { label: "Documentos", value: "Citada no testamento do pai (1887) e na escritura de 1907" }
      ],
      missing: "Confirmar os registros de batismo e casamento em Resende.",
      note: ""
    },

    "capitao-neves": {
      id: "capitao-neves",
      name: "Cap. Manoel Francisco das Neves",
      relation: "Pentavô (Ilha do Pico, Açores)",
      status: "confirmed",
      dates: "Bat. 06/02/1822",
      place: "Prainha, São Roque do Pico (Açores) → Resende, RJ",
      parents: ["jose-francisco-neves", "francisca-rosa"],
      siblings: [
        { name: "João Pereira Neves", note: "1819–1891 (irmão)" }
      ],
      facts: [
        { label: "Batismo", value: "06/02/1822, igreja N. Sra. da Ajuda, Prainha (Açores)" },
        { label: "No Brasil", value: "Fazenda dos Neves; testamento em 07/01/1887" },
        { label: "2ª esposa (FamilySearch)", value: "D. Esmeria Teixeira da Conceição Neves (com retrato histórico no FamilySearch)" }
      ],
      missing: "",
      note: "Batismo localizado pelo Arquivo da Horta em dez/2026."
    },

    "joaquina-honoria-neves": {
      id: "joaquina-honoria-neves",
      name: "D. Joaquina Honória de Jesus",
      relation: "Pentavó (1ª esposa do Cap. Manoel)",
      status: "clue",
      dates: "Século XIX",
      place: "Resende, RJ / Minas Gerais",
      parents: ["francisco-silveira", "fortunata-maria"],
      siblings: [],
      facts: [
        { label: "Fonte", value: "Árvore FamilySearch (esposa do Cap. Manoel Francisco das Neves)" }
      ],
      missing: "Confirmar datas de nascimento, casamento e falecimento.",
      note: "O nome da mãe dela (Fortunata) pode explicar a tradição do nome Fortunata na família."
    },

    "francisco-silveira": {
      id: "francisco-silveira",
      name: "Francisco da Silveira",
      relation: "Hexavô (pai de D. Joaquina)",
      status: "clue",
      dates: "Século XVIII–XIX",
      place: "Brasil / Portugal",
      parents: ["francisco-silveira-pai", "maria-rosa-silveira"],
      siblings: [],
      facts: [{ label: "Fonte", value: "Árvore FamilySearch" }],
      missing: "",
      note: ""
    },

    "francisco-silveira-pai": {
      id: "francisco-silveira-pai",
      name: "Francisco da Silveira",
      relation: "Heptavô",
      status: "clue",
      dates: "Século XVIII",
      place: "",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "Árvore FamilySearch" }],
      missing: "",
      note: ""
    },

    "maria-rosa-silveira": {
      id: "maria-rosa-silveira",
      name: "Maria Rosa",
      relation: "Heptavó",
      status: "clue",
      dates: "Século XVIII",
      place: "",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "Árvore FamilySearch" }],
      missing: "",
      note: ""
    },

    "fortunata-maria": {
      id: "fortunata-maria",
      name: "Fortunata Maria da Conceição",
      relation: "Hexavó (mãe de D. Joaquina)",
      status: "clue",
      dates: "Século XVIII–XIX",
      place: "",
      parents: ["thome-ferreira", "maria-quiteria"],
      siblings: [],
      facts: [{ label: "Fonte", value: "Árvore FamilySearch" }],
      missing: "",
      note: ""
    },

    "thome-ferreira": {
      id: "thome-ferreira",
      name: "Thomé Ferreira",
      relation: "Heptavô",
      status: "clue",
      dates: "Século XVIII",
      place: "",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "Árvore FamilySearch" }],
      missing: "",
      note: ""
    },

    "maria-quiteria": {
      id: "maria-quiteria",
      name: "Maria Quitéria",
      relation: "Heptavó",
      status: "clue",
      dates: "Século XVIII",
      place: "",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "Árvore FamilySearch" }],
      missing: "",
      note: ""
    },

    "jose-francisco-neves": {
      id: "jose-francisco-neves",
      name: "José Francisco Neves",
      relation: "Hexavô (Açores)",
      status: "confirmed",
      dates: "1795 – 1878",
      place: "Ilha do Pico, Açores",
      parents: ["manuel-neves-1753", "maria-josefa-1763"],
      siblings: [],
      facts: [
        { label: "Casamento", value: "24/08/1818 com Francisca Rosa Santo António" }
      ],
      missing: "",
      note: "Linha documentada na base Porgener até o século XVII."
    },

    "francisca-rosa": {
      id: "francisca-rosa",
      name: "Francisca Rosa Santo António",
      relation: "Hexavó (Açores)",
      status: "confirmed",
      dates: "1784 – 1851",
      place: "Ilha do Pico, Açores",
      parents: ["manuel-silveira-rosa", "maria-santo-antonio"],
      siblings: [],
      facts: [
        { label: "Casamento", value: "24/08/1818 com José Francisco Neves" }
      ],
      missing: "",
      note: ""
    },

    "manuel-neves-1753": {
      id: "manuel-neves-1753",
      name: "Manuel Neves",
      relation: "Heptavô (Açores)",
      status: "confirmed",
      dates: "1753 – 1796",
      place: "Ilha do Pico, Açores",
      parents: [],
      siblings: [],
      facts: [{ label: "Base", value: "Porgener (9 gerações até os anos 1600)" }],
      missing: "",
      note: ""
    },

    "maria-josefa-1763": {
      id: "maria-josefa-1763",
      name: "Maria Josefa",
      relation: "Heptavó (Açores)",
      status: "confirmed",
      dates: "1763 – 1829",
      place: "Ilha do Pico, Açores",
      parents: [],
      siblings: [],
      facts: [],
      missing: "",
      note: ""
    },

    "manuel-silveira-rosa": {
      id: "manuel-silveira-rosa",
      name: "Manuel Silveira Rosa",
      relation: "Heptavô (Açores)",
      status: "confirmed",
      dates: "1748 – 1797",
      place: "Ilha do Pico, Açores",
      parents: [],
      siblings: [],
      facts: [],
      missing: "",
      note: ""
    },

    "maria-santo-antonio": {
      id: "maria-santo-antonio",
      name: "Maria Santo António",
      relation: "Heptavó (Açores)",
      status: "confirmed",
      dates: "1752 – 1810",
      place: "Ilha do Pico, Açores",
      parents: [],
      siblings: [],
      facts: [],
      missing: "",
      note: ""
    },

    // --- Família Lyrio, Almeida Sampaio, Souza Lemos & Cardoso (Milena) ---
    "milena": {
      id: "milena",
      name: "Milena",
      relation: "Raiz do ramo Lyrio & Cardoso",
      living: true,
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["joel-cardoso", "lea"],
      siblings: [],
      facts: [
        { label: "Como navegar", value: "Toque em Expandir para subir nos ramos Cardoso/Xavier, Lyrio/Almeida e Souza Lemos." }
      ],
      missing: "",
      note: "Pessoas vivas aparecem apenas com o primeiro nome por privacidade."
    },

    "lea": {
      id: "lea",
      name: "Lea",
      relation: "Ramo Lyrio & Souza Lemos",
      living: true,
      status: "confirmed",
      dates: "",
      place: "Salvador, BA",
      parents: ["humberto-lyrio", "alzira-lemos"],
      siblings: [],
      facts: [],
      missing: "",
      note: "Pessoa viva: apenas primeiro nome por privacidade."
    },

    "humberto-lyrio": {
      id: "humberto-lyrio",
      name: "Humberto de Almeida Lyrio",
      relation: "Pai de Lea (ramo Lyrio)",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["ignacio-lyrio", "mathilde-lyrio"],
      siblings: [],
      facts: [
        { label: "Parentesco histórico", value: "Landulfo Alves era primo em 2º grau de Mathilde (mãe de Humberto), via Silvério Hipólito de Araújo e Almeida" }
      ],
      missing: "Irmãos, datas e histórias antigas de Humberto são bem-vindos.",
      note: ""
    },

    "ignacio-lyrio": {
      id: "ignacio-lyrio",
      name: "Ignácio Francisco de Almeida Lyrio",
      relation: "Pai de Humberto",
      photo: "https://tree-portraits-pgp.familysearchcdn.org/uucgi/thumb200s.jpg",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["reinaldo-lyrio", "maria-manoela-lyrio"],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch (com retrato histórico)" }],
      missing: "",
      note: ""
    },

    "reinaldo-lyrio": {
      id: "reinaldo-lyrio",
      name: "Reinaldo Francisco de Almeida Lyrio",
      relation: "Pai de Ignácio",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["andre-lyrio", "maria-alexandrina"],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "",
      note: ""
    },

    "maria-manoela-lyrio": {
      id: "maria-manoela-lyrio",
      name: "Maria Manoela de Almeida Lyrio",
      relation: "Mãe de Ignácio",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "Faltam os pais e datas de Maria Manoela.",
      note: ""
    },

    "mathilde-lyrio": {
      id: "mathilde-lyrio",
      name: "Mathilde Almeida Sampaio Lyrio",
      relation: "Mãe de Humberto",
      photo: "https://tree-portraits-pgp.familysearchcdn.org/w94fk/thumb200s.jpg",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["francisco-antonio-lyrio", "isabel-sampaio"],
      siblings: [],
      facts: [
        { label: "Parentesco histórico", value: "Prima em 2º grau de Landulfo Alves (via Silvério Hipólito de Araújo e Almeida)" }
      ],
      missing: "",
      note: ""
    },

    "francisco-antonio-lyrio": {
      id: "francisco-antonio-lyrio",
      name: "Francisco Antônio de Almeida Lyrio",
      relation: "Pai de Mathilde",
      photo: "https://tree-portraits-pgp.familysearchcdn.org/0b46l/thumb200s.jpg",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["andre-lyrio", "maria-alexandrina"],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch (com retrato histórico)" }],
      missing: "",
      note: ""
    },

    "andre-lyrio": {
      id: "andre-lyrio",
      name: "André Fernandes Cardoso Lyrio",
      relation: "Patriarca do ramo Lyrio",
      photo: "https://tree-portraits-pgp.familysearchcdn.org/lb46l/thumb200s.jpg",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["jose-fernandes-cardoso", "francisca-maria-souza"],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch (com retrato histórico)" }],
      missing: "",
      note: ""
    },

    "jose-fernandes-cardoso": {
      id: "jose-fernandes-cardoso",
      name: "José Fernandes da Silva Cardoso",
      relation: "Pai de André Fernandes Cardoso Lyrio",
      photo: "https://tree-portraits-pgp.familysearchcdn.org/g664o/thumb200s.jpg",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch (com retrato histórico)" }],
      missing: "",
      note: ""
    },

    "francisca-maria-souza": {
      id: "francisca-maria-souza",
      name: "Francisca Maria de Souza",
      relation: "Mãe de André Fernandes Cardoso Lyrio",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "",
      note: ""
    },

    "maria-alexandrina": {
      id: "maria-alexandrina",
      name: "Maria Alexandrina do Amor Divino",
      relation: "Esposa de André Fernandes Cardoso Lyrio",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["reinaldo-almeida", "luiza-maria-jesus"],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "",
      note: ""
    },

    "isabel-sampaio": {
      id: "isabel-sampaio",
      name: "Isabel de Almeida Sampaio",
      relation: "Mãe de Mathilde",
      photo: "https://tree-portraits-pgp.familysearchcdn.org/wprys/thumb200s.jpg",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["antonio-porphyrio", "isabel-maria-sampaio"],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch (com retrato histórico)" }],
      missing: "",
      note: ""
    },

    "antonio-porphyrio": {
      id: "antonio-porphyrio",
      name: "Antonio Porphyrio de Almeida",
      relation: "Pai de Isabel de Almeida Sampaio",
      photo: "https://tree-portraits-pgp.familysearchcdn.org/fc46l/thumb200s.jpg",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["reinaldo-almeida", "luiza-maria-jesus"],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch (com retrato histórico)" }],
      missing: "",
      note: ""
    },

    "reinaldo-almeida": {
      id: "reinaldo-almeida",
      name: "Reinaldo Francisco de Almeida",
      relation: "Antepassado do ramo Almeida",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "",
      note: ""
    },

    "luiza-maria-jesus": {
      id: "luiza-maria-jesus",
      name: "Luiza Maria de Jesus",
      relation: "Antepassada do ramo Almeida",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "",
      note: ""
    },

    "isabel-maria-sampaio": {
      id: "isabel-maria-sampaio",
      name: "Isabel Maria de Almeida Sampaio",
      relation: "Mãe de Isabel de Almeida Sampaio",
      photo: "https://tree-portraits-pgp.familysearchcdn.org/mdzgl/thumb200s.jpg",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["silverio-hipolito", "maria-rosa-sampaio"],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch (com retrato histórico)" }],
      missing: "",
      note: ""
    },

    "silverio-hipolito": {
      id: "silverio-hipolito",
      name: "Silvério Hipólito de Araújo e Almeida",
      relation: "Patriarca do ramo Araújo e Almeida",
      photo: "https://tree-portraits-pgp.familysearchcdn.org/dse0g/thumb200s.jpg",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: [],
      siblings: [],
      facts: [
        { label: "Conexão histórica", value: "Ancestral comum com Landulfo Alves" }
      ],
      missing: "",
      note: ""
    },

    "maria-rosa-sampaio": {
      id: "maria-rosa-sampaio",
      name: "Maria Rosa da Assumpção Sampaio",
      relation: "Esposa de Silvério Hipólito",
      photo: "https://tree-portraits-pgp.familysearchcdn.org/pc46l/thumb200s.jpg",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch (com retrato histórico)" }],
      missing: "",
      note: ""
    },

    "alzira-lemos": {
      id: "alzira-lemos",
      name: "Alzira de Souza Lemos",
      relation: "Mãe de Lea",
      status: "confirmed",
      dates: "28/09/1924 – 30/07/2011",
      place: "Salvador, BA",
      parents: ["altino-lemos", "eliza-lemos"],
      siblings: [],
      facts: [
        { label: "Nascimento", value: "28/09/1924" },
        { label: "Falecimento", value: "30/07/2011, Salvador, BA" }
      ],
      missing: "Faltam os nomes dos irmãos de Alzira.",
      note: ""
    },

    "altino-lemos": {
      id: "altino-lemos",
      name: "Altino de Souza Lemos",
      relation: "Pai de Alzira",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["joaquim-ignacio-lemos", "maria-francisca-jesus"],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "Faltam datas e irmãos de Altino.",
      note: ""
    },

    "eliza-lemos": {
      id: "eliza-lemos",
      name: "Eliza de Oliveira Lemos",
      relation: "Mãe de Alzira",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "Faltam os pais, irmãos e datas de Eliza.",
      note: ""
    },

    "joaquim-ignacio-lemos": {
      id: "joaquim-ignacio-lemos",
      name: "Joaquim Ignácio de Souza Lemos",
      relation: "Avô de Alzira",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["jose-souza-bittencourt", "emerenciana-espirito-santo"],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "",
      note: ""
    },

    "maria-francisca-jesus": {
      id: "maria-francisca-jesus",
      name: "Maria Francisca de Jesus",
      relation: "Avó de Alzira",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "",
      note: ""
    },

    "jose-souza-bittencourt": {
      id: "jose-souza-bittencourt",
      name: "José de Souza Bittencourt",
      relation: "Bisavô de Alzira",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "",
      note: ""
    },

    "emerenciana-espirito-santo": {
      id: "emerenciana-espirito-santo",
      name: "Emerenciana Maria do Espírito Santo",
      relation: "Bisavó de Alzira",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: ["francisco-jose-lemos", "vicencia-maria-jesus"],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "",
      note: ""
    },

    "francisco-jose-lemos": {
      id: "francisco-jose-lemos",
      name: "Francisco José de Souza Lemos",
      relation: "Trisavô de Alzira",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "",
      note: ""
    },

    "vicencia-maria-jesus": {
      id: "vicencia-maria-jesus",
      name: "Vicência Maria de Jesus",
      relation: "Trisavó de Alzira",
      status: "confirmed",
      dates: "",
      place: "Bahia",
      parents: [],
      siblings: [],
      facts: [{ label: "Fonte", value: "FamilySearch" }],
      missing: "",
      note: ""
    },

    "joel-cardoso": {
      id: "joel-cardoso",
      name: "Joel Cardoso dos Santos",
      relation: "Ramo Castro Alves",
      status: "confirmed",
      dates: "Nasc. 29/05/1945",
      place: "Castro Alves, BA",
      parents: ["bibiano-xavier", "izabel-cardoso"],
      siblings: [],
      facts: [
        { label: "Nascimento", value: "29/05/1945, Castro Alves, BA" }
      ],
      missing: "Precisamos da certidão de nascimento ou casamento do Joel para confirmar os nomes dos avós.",
      note: ""
    },

    "bibiano-xavier": {
      id: "bibiano-xavier",
      name: "Bibiano Xavier",
      relation: "Pai de Joel Cardoso dos Santos",
      status: "clue",
      dates: "Pista: n. 10/12/1911?",
      place: "Castro Alves / Conceição do Almeida, BA",
      parents: [],
      siblings: [],
      facts: [
        { label: "Pista 1933", value: "Casamento em 24/04/1933 em Rio da Dona (Conceição do Almeida): Bibiano José dos Santos x Isabel da Cunha Cardoso" }
      ],
      missing: "Confirmar se é o mesmo Bibiano de 1933 e de onde veio o sobrenome Xavier (família comenta origem fora do Brasil).",
      note: ""
    },

    "izabel-cardoso": {
      id: "izabel-cardoso",
      name: "Izabel Cardoso",
      relation: "Mãe de Joel Cardoso dos Santos",
      status: "clue",
      dates: "",
      place: "Castro Alves / Conceição do Almeida, BA",
      parents: [],
      siblings: [],
      facts: [],
      missing: "Confirmar nome completo (pista: Isabel da Cunha Cardoso), pais e irmãos.",
      note: ""
    }
  }
};
