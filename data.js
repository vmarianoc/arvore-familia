/**
 * Configuração e dados da árvore genealógica.
 * Para direcionar os envios direto ao seu WhatsApp ou Google Forms,
 * preencha whatsappNumber (ex.: "5571999999999") e/ou googleFormUrl abaixo.
 */
window.FAMILY_TREE_CONFIG = {
  coordinatorName: "Vitor",
  whatsappNumber: "", // Opcional: só números com DDI+DDD, ex.: "5575999999999". Vazio = escolhe o contato no WhatsApp.
  googleFormUrl: "",  // Opcional: link de um Google Forms se quiser oferecer envio por formulário também.
  lastUpdated: "27/12/2026"
};

window.FAMILY_TREE_DATA = {
  missions: [
    {
      id: "m-carneiro",
      branchId: "bahia-paterno",
      branchLabel: "Bahia (Lado Paterno)",
      title: "Quem eram os pais e irmãos de José Carneiro da Silva?",
      description: "Sabemos da ligação com Teofilândia (BA), mas ainda não encontramos os pais, os avós nem as datas exatas desse ramo.",
      subject: "José Carneiro da Silva (Teofilândia, BA)",
      hint: "Qualquer nome de pai, mãe, irmão, fazenda ou data aproximada ajuda a destravar esse ramo."
    },
    {
      id: "m-cordeiro-irmaos",
      branchId: "bahia-cordeiro",
      branchLabel: "Bahia (Cordeiro & Martins)",
      title: "José dos Santos Cordeiro e Cecília Cordeiro da Silva eram irmãos?",
      description: "Na família conta-se que Vivaldo e Izabel eram primos carnais. Precisamos confirmar se José e Cecília eram filhos dos mesmos pais, e se havia um irmão chamado João dos Santos Cordeiro.",
      subject: "Parentesco entre José dos Santos Cordeiro e Cecília Cordeiro da Silva",
      hint: "Você lembra os nomes dos irmãos do José ou da Cecília em Candeal? E quem era o pai da Izabel?"
    },
    {
      id: "m-cordeiro-idade",
      branchId: "bahia-cordeiro",
      branchLabel: "Bahia (Cordeiro & Martins)",
      title: "Em que ano nasceu José dos Santos Cordeiro?",
      description: "Na certidão de casamento de 1923 (Candeal) consta 33 anos (nasc. ~1890), mas em outra anotação aparece 05/09/1900.",
      subject: "José dos Santos Cordeiro (data de nascimento)",
      hint: "Alguém tem foto de documento, carteira de trabalho, título ou certidão de óbito dele?"
    },
    {
      id: "m-delfina-joaquina",
      branchId: "minas-acores",
      branchLabel: "Minas & Açores",
      title: "Onde e quando faleceram Joaquina Honória e José Leite?",
      description: "Para provar 100% a ligação entre Dom Cavati/Inhapim e Miraí, procuramos o falecimento da Joaquina e os nomes dos irmãos da Delfina Leite da Silva.",
      subject: "Joaquina Honória, José Leite da Silva e irmãos da Delfina",
      hint: "Você lembra de tios ou tias da Delfina, de alguma parente chamada Fortunata, ou onde Joaquina foi sepultada?"
    },
    {
      id: "m-mariano",
      branchId: "minas-acores",
      branchLabel: "Minas & Açores",
      title: "Mais dados sobre Francisco José Mariano e a família Soares",
      description: "Sabemos que os pais dele eram Joviano Soares e Jovina Soares e que um dos filhos foi Joércio, mas faltam datas, cidades e outros irmãos.",
      subject: "Francisco José Mariano (pais Joviano e Jovina Soares)",
      hint: "Qual cidade ele nasceu, quem eram os irmãos dele e os filhos além do Joércio?"
    },
    {
      id: "m-xavier",
      branchId: "bahia-lyrio",
      branchLabel: "Bahia (Lyrio & Cardoso)",
      title: "Origem de Bibiano Xavier e avós de Joel Cardoso dos Santos",
      description: "Joel nasceu em 29/05/1945 em Castro Alves (BA). A família comenta que o pessoal de Bibiano Xavier não seria do Brasil, mas achamos uma pista de 1933 em Conceição do Almeida.",
      subject: "Joel Cardoso dos Santos / Bibiano Xavier e Izabel Cardoso",
      hint: "Alguém tem a certidão de nascimento ou casamento do Joel (com os nomes dos avós) ou lembra de onde veio o sobrenome Xavier?"
    }
  ],

  branches: [
    {
      id: "bahia-paterno",
      name: "Bahia: Carneiro da Silva & Cordeiro (Lado Paterno)",
      shortName: "Bahia (Paterno)",
      places: "Teofilândia e Candeal, BA",
      summary: "Ramo dos avós paternos. Já temos os dados da avó Izabel, mas ainda faltam os pais de José Carneiro da Silva e a confirmação do vínculo Cordeiro em Candeal.",
      generations: [
        {
          label: "Referência da geração atual (apenas primeiro nome)",
          people: [
            {
              id: "p-antonio",
              name: "Antonio",
              relation: "Pai de Vitor (filho de José Carneiro e Izabel)",
              status: "confirmed",
              facts: [
                { label: "Origem da família", value: "Candeal e Teofilândia, BA" }
              ],
              missing: "",
              note: "Pessoa viva: exibido apenas o primeiro nome por privacidade."
            }
          ]
        },
        {
          label: "Avós paternos",
          people: [
            {
              id: "p-jose-carneiro",
              name: "José Carneiro da Silva",
              relation: "Avô paterno",
              status: "missing",
              facts: [
                { label: "Região", value: "Teofilândia, BA" },
                { label: "Casamento", value: "Com Izabel Cordeiro da Silva" }
              ],
              missing: "Faltam datas de nascimento e falecimento, nomes dos pais, avós e irmãos.",
              note: ""
            },
            {
              id: "p-izabel-cordeiro",
              name: "Izabel Cordeiro da Silva",
              relation: "Avó paterna",
              status: "confirmed",
              facts: [
                { label: "Nascimento", value: "08/09/1939, Candeal, BA" },
                { label: "Falecimento", value: "08/07/2020" },
                { label: "Mãe", value: "Cecília Cordeiro da Silva" }
              ],
              missing: "Falta confirmar o nome do pai da Izabel e os irmãos dela.",
              note: "História da família: Izabel e Vivaldo eram primos carnais."
            }
          ]
        },
        {
          label: "Bisavós paternos",
          people: [
            {
              id: "p-cecilia-cordeiro",
              name: "Cecília Cordeiro da Silva",
              relation: "Mãe de Izabel Cordeiro da Silva",
              status: "clue",
              facts: [
                { label: "Região", value: "Candeal, BA" },
                { label: "Filha conhecida", value: "Izabel Cordeiro da Silva (1939–2020)" }
              ],
              missing: "Faltam datas, marido/companheiro, nomes dos pais e confirmar se era irmã de José dos Santos Cordeiro.",
              note: "Pista: se era irmã de José dos Santos Cordeiro, os pais dela também seriam José Bernardino Cordeiro e Victorina Cordeiro das Mercês."
            }
          ]
        }
      ]
    },
    {
      id: "bahia-cordeiro",
      name: "Bahia: Cordeiro & Alves Martins",
      shortName: "Cordeiro & Martins",
      places: "Candeal e Tanquinho, BA",
      summary: "A certidão de casamento de 1923 abriu uma nova geração em Candeal. Agora buscamos confirmar a idade certa de José e descobrir os irmãos desse casal.",
      generations: [
        {
          label: "Avós maternos (apenas primeiro nome)",
          people: [
            {
              id: "p-vivaldo",
              name: "Vivaldo",
              relation: "Avô materno (filho de José dos Santos Cordeiro e Antonia)",
              status: "confirmed",
              facts: [
                { label: "Conexão", value: "Casado com Zilda (ramo Minas & Açores)" }
              ],
              missing: "",
              note: "Exibido apenas o primeiro nome por privacidade. Na família diz-se que Vivaldo e Izabel eram primos carnais."
            }
          ]
        },
        {
          label: "Bisavós (Candeal & Tanquinho)",
          people: [
            {
              id: "p-jose-santos-cordeiro",
              name: "José dos Santos Cordeiro",
              relation: "Pai de Vivaldo",
              status: "confirmed",
              facts: [
                { label: "Casamento civil", value: "24/01/1923, Candeal, BA (livro 05, fl. 184)" },
                { label: "Profissão", value: "Lavrador, natural e morador de Candeal" },
                { label: "Pais", value: "José Bernardino Cordeiro e Victorina Cordeiro das Mercês" }
              ],
              missing: "Divergência na idade: certidão de 1923 diz ~33 anos (nasc. ~1890), mas outra anotação diz 05/09/1900. Faltam também os nomes dos irmãos.",
              note: "Pistas de possíveis irmãos: Cecília Cordeiro da Silva e João dos Santos Cordeiro (pai de Aldete de Oliveira Cordeiro, nascida em 19/11/1917 em Candeal)."
            },
            {
              id: "p-antonia-alves-martins",
              name: "Antonia Alves Martins",
              relation: "Mãe de Vivaldo",
              status: "confirmed",
              facts: [
                { label: "Batismo", value: "06/07/1901, Tanquinho, BA" },
                { label: "Casamento civil", value: "24/01/1923, Candeal, BA (com 23 anos)" },
                { label: "Profissão", value: "Costureira" },
                { label: "Pais", value: "João José Martins e Martiniana Alves Martins" }
              ],
              missing: "Faltam data de falecimento e os nomes dos irmãos dela.",
              note: ""
            }
          ]
        },
        {
          label: "Trisavós (Candeal & Tanquinho)",
          people: [
            {
              id: "p-jose-bernardino",
              name: "José Bernardino Cordeiro & Victorina Cordeiro das Mercês",
              relation: "Pais de José dos Santos Cordeiro",
              status: "confirmed",
              facts: [
                { label: "Região", value: "Candeal, BA" },
                { label: "Fonte", value: "Certidão de casamento do filho (1923)" }
              ],
              missing: "Faltam datas de nascimento/casamento/falecimento, outros filhos e os pais deles.",
              note: ""
            },
            {
              id: "p-joao-jose-martins",
              name: "João José Martins & Martiniana Alves Martins",
              relation: "Pais de Antonia Alves Martins",
              status: "confirmed",
              facts: [
                { label: "Região", value: "Tanquinho e Candeal, BA" },
                { label: "Fonte", value: "Batismo de Antonia (1901) e casamento (1923)" }
              ],
              missing: "Faltam datas, outros filhos e os pais do casal.",
              note: ""
            }
          ]
        }
      ]
    },
    {
      id: "minas-acores",
      name: "Minas Gerais, Rio & Açores: Leite da Silva, Mariano, Simões & Neves",
      shortName: "Minas & Açores",
      places: "Inhapim, Dom Cavati, Miraí (MG), Resende (RJ) e Ilha do Pico (Açores)",
      summary: "Nosso ramo mais antigo já documentado, chegando aos anos 1700 na Ilha do Pico (Portugal). Falta apenas a certidão que fecha 100% o elo entre Joaquina de Dom Cavati e Miraí.",
      generations: [
        {
          label: "Avós maternos (apenas primeiro nome)",
          people: [
            {
              id: "p-zilda",
              name: "Zilda",
              relation: "Avó materna (filha de Delfina Leite da Silva e Francisco José Mariano)",
              status: "confirmed",
              facts: [
                { label: "Conexão", value: "Casada com Vivaldo (ramo Cordeiro & Martins)" }
              ],
              missing: "",
              note: "Pessoa viva: exibido apenas o primeiro nome por privacidade. Lembra de uma parente chamada \"Fortunata\" na família."
            }
          ]
        },
        {
          label: "Bisavós (Minas Gerais)",
          people: [
            {
              id: "p-delfina-leite",
              name: "Delfina Leite da Silva",
              relation: "Bisavó materna",
              status: "confirmed",
              facts: [
                { label: "Nascimento", value: "12/06/1914, região de Inhapim, MG (registro tardio em 1954, Dom Cavati)" },
                { label: "Casamento", value: "Com Francisco José Mariano" },
                { label: "Pais", value: "José Leite da Silva e Joaquina Honória" }
              ],
              missing: "Faltam nomes dos irmãos da Delfina, batismo dela (1914–1916) e data/local de falecimento.",
              note: "Atenção: os avós anotados na certidão de 1954 (Joviano e Jovina Soares) foram copiados por engano da família do marido."
            },
            {
              id: "p-francisco-mariano",
              name: "Francisco José Mariano",
              relation: "Bisavô materno",
              status: "confirmed",
              facts: [
                { label: "Casamento", value: "Com Delfina Leite da Silva" },
                { label: "Pais", value: "Joviano Soares e Jovina Soares" },
                { label: "Filho conhecido", value: "Joércio (entre outros filhos)" }
              ],
              missing: "Faltam datas e cidades de nascimento/falecimento, irmãos dele e dados dos pais Joviano e Jovina.",
              note: ""
            }
          ]
        },
        {
          label: "Trisavós (Inhapim, Dom Cavati & Miraí)",
          people: [
            {
              id: "p-jose-leite",
              name: "José Leite da Silva",
              relation: "Pai de Delfina Leite da Silva",
              status: "confirmed",
              facts: [
                { label: "Casamento (pista Miraí)", value: "08/04/1893 em Miraí, MG, com Joaquina Honória de Jesus" },
                { label: "Pais", value: "Antônio Leite da Silva e Maria Cecília de Jesus" }
              ],
              missing: "Faltam datas de nascimento e falecimento, irmãos e mais informações sobre Antônio Leite e Maria Cecília.",
              note: "Aparece na escritura de 27/09/1907 em Dores da Vitória (Miraí/Muriaé) vendendo herança do Cap. Manoel F. das Neves."
            },
            {
              id: "p-joaquina-honoria",
              name: "Joaquina Honória de Jesus (ou da Silva)",
              relation: "Mãe de Delfina Leite da Silva",
              status: "clue",
              facts: [
                { label: "Nascimento estimado", value: "Por volta de 1875 (região de Miraí, MG)" },
                { label: "Irmã (pista Miraí)", value: "Maria Fortunata da Conceição (c. 1874, casada em 1894 em Miraí)" }
              ],
              missing: "Precisamos da data e local de sepultamento/óbito (possivelmente Dom Cavati) para confirmar oficialmente o vínculo com os pais de Miraí.",
              note: "Pista forte: na família há lembrança de uma parente chamada \"Fortunata\", o que reforça a ligação com Miraí."
            }
          ]
        },
        {
          label: "Tetravós (pista Miraí & Resende)",
          people: [
            {
              id: "p-francisco-simoes",
              name: "Francisco Antônio Simões & Maria Pereira (ou Joaquina) das Neves",
              relation: "Possíveis pais de Joaquina Honória",
              status: "clue",
              facts: [
                { label: "Origens", value: "Francisco (Portugal) e Maria (Resende, RJ)" },
                { label: "Documentos", value: "Citados no testamento do Capitão (1887) e na escritura de herança em Miraí (1907)" }
              ],
              missing: "Falta saber a região exata de Portugal onde Francisco nasceu e confirmar o casamento em Resende (c. 1869).",
              note: "Aguardando retorno de pesquisa enviada à Paróquia de Resende e à Diocese de Leopoldina."
            }
          ]
        },
        {
          label: "Pentavós e Raízes nos Açores (Portugal)",
          people: [
            {
              id: "p-capitao-neves",
              name: "Cap. Manoel Francisco das Neves",
              relation: "Pai de Maria Pereira das Neves",
              status: "confirmed",
              facts: [
                { label: "Nascimento e batismo", value: "06/02/1822, Prainha, São Roque do Pico (Açores, Portugal), igreja N. Sra. da Ajuda" },
                { label: "No Brasil", value: "Fazenda dos Neves; testamento feito em 07/01/1887 (Resende, RJ)" },
                { label: "Pais", value: "José Francisco Neves (1795–1878) e Francisca Rosa Santo António (1784–1851)" },
                { label: "Irmão conhecido", value: "João Pereira Neves (1819–1891)" }
              ],
              missing: "Falta confirmar os dados da primeira esposa no Brasil (mãe da Maria).",
              note: "Batismo localizado pelo Arquivo da Horta em dezembro de 2026."
            },
            {
              id: "p-avos-acores",
              name: "Raízes na Ilha do Pico (século XVIII)",
              relation: "Pais e avós do Cap. Manoel nos Açores",
              status: "confirmed",
              facts: [
                { label: "Pais do Capitão", value: "José Francisco Neves (1795–1878) x Francisca Rosa Santo António (1784–1851), casados em 24/08/1818" },
                { label: "Avós paternos", value: "Manuel Neves (1753–1796) x Maria Josefa (1763–1829)" },
                { label: "Avós maternos", value: "Manuel Silveira Rosa (1748–1797) x Maria Santo António (1752–1810)" }
              ],
              missing: "",
              note: "Linha documentada na base portuguesa Porgener até o século XVII (9 gerações)."
            }
          ]
        }
      ]
    },
    {
      id: "bahia-lyrio",
      name: "Bahia: Lyrio, Almeida & Cardoso dos Santos",
      shortName: "Lyrio & Cardoso",
      places: "Salvador, Castro Alves e Conceição do Almeida, BA",
      summary: "Lado materno e paterno da família da esposa. O ramo Lyrio/Almeida já conecta com árvores antigas da Bahia; o ramo Cardoso/Xavier precisa de uma certidão do Joel.",
      generations: [
        {
          label: "Geração atual (apenas primeiro nome)",
          people: [
            {
              id: "p-milena-lea",
              name: "Milena & Lea",
              relation: "Ramo da família de Milena (Lea é filha de Humberto e Alzira)",
              status: "confirmed",
              facts: [
                { label: "Região", value: "Bahia" }
              ],
              missing: "",
              note: "Pessoas vivas: exibidos apenas os primeiros nomes por privacidade."
            }
          ]
        },
        {
          label: "Ramo Lyrio & Souza Lemos",
          people: [
            {
              id: "p-humberto-alzira",
              name: "Humberto de Almeida Lyrio & Alzira de Souza Lemos",
              relation: "Antepassados do ramo Lyrio",
              status: "confirmed",
              facts: [
                { label: "Alzira", value: "Nasc. 28/09/1924, falec. 30/07/2011 em Salvador, BA" },
                { label: "Pais de Alzira", value: "Altino e Eliza" },
                { label: "Parentesco histórico", value: "Landulfo Alves era primo em 2º grau de Mathilde (mãe de Humberto), via Silvério Hipólito de Araújo e Almeida" }
              ],
              missing: "Histórias, fotos antigas ou irmãos de Humberto e Alzira são muito bem-vindos.",
              note: ""
            }
          ]
        },
        {
          label: "Ramo Cardoso dos Santos / Xavier",
          people: [
            {
              id: "p-joel-cardoso",
              name: "Joel Cardoso dos Santos",
              relation: "Ramo Castro Alves",
              status: "confirmed",
              facts: [
                { label: "Nascimento", value: "29/05/1945, Castro Alves, BA" },
                { label: "Pais informados pela família", value: "Bibiano Xavier e Izabel Cardoso" }
              ],
              missing: "Precisamos da certidão de nascimento ou casamento do Joel (para ver os nomes dos avós) e de qualquer lembrança sobre a origem da família de Bibiano Xavier.",
              note: "Pista ainda não provada: em 24/04/1933 casaram em Rio da Dona (Conceição do Almeida, BA) Bibiano José dos Santos (n. 10/12/1911) e Isabel da Cunha Cardoso."
            }
          ]
        }
      ]
    }
  ]
};