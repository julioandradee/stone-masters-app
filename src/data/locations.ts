import { Location } from '../types';

export const LOCATIONS_DATA: Location[] = [
  {
    id: 'cidade-fazenda',
    name: 'Cidade-Fazenda',
    region: 'Região de Joia',
    type: 'cidade',
    description: 'Um centro rural tranquilo e ensolarado, marcado por pomares férteis, colinas verdes e celeiros de treinamento para jovens domadores.',
    history: 'Fundada pelos primeiros domadores que domesticaram monstros de trabalho como Fangh e Biko, a Cidade-Fazenda é o coração da harmonia entre humanos e monstros na Região de Joia.',
    landmarks: [
      { id: 'moinhos', name: 'Praça dos Moinhos de Vento', description: 'O ponto de encontro central de comerciantes e novos treinadores.', icon: 'Wind' },
      { id: 'celeiro', name: 'Celeiro dos Filhotes', description: 'Local onde novos espécimes recebem cuidados e alimentação balanceada.', icon: 'Home' },
      { id: 'lago', name: 'Lago das Ninféias', description: 'Águas calmas onde Biko e pequenos anfíbios se reúnem ao nascer do sol.', icon: 'Droplets' }
    ],
    characters: [
      {
        id: 'silas',
        name: 'Mestre Silas',
        role: 'Veterano Domador de Fangh',
        avatar: 'award',
        dialogue: 'O segredo para forjar um vínculo com um monstro não é a força bruta, mas sim a paciência em entender sua natureza.',
        description: 'Primeiro instrutor da maioria dos novos aventureiros de Joia. Possui um Fangh de nível lendário que o acompanha há mais de 40 anos.'
      },
      {
        id: 'elora',
        name: 'Elora',
        role: 'Botânica & Cuidadora de Filhotes',
        avatar: 'sprout',
        dialogue: 'Fangh e Biko costumam brincar perto do lago ao entardecer. Fique atento às folhas aromáticas caídas na grama!',
        description: 'Especialista nas ervas medicinais da Região de Joia. Fornece remédios naturais para revigorar equipes cansadas.'
      }
    ],
    catchableMonsters: [
      { monsterId: '001', encounterChance: 35, levelRange: [3, 7] },
      { monsterId: '003', encounterChance: 40, levelRange: [2, 6] },
      { monsterId: '004', encounterChance: 25, levelRange: [3, 5] },
    ]
  },
  {
    id: 'floresta-sombria',
    name: 'Floresta Sombria',
    region: 'Região de Joia',
    type: 'floresta',
    description: 'Um bosque denso e enigmático de árvores colossais, onde a copa bloqueia quase toda luz solar e apenas fungos luminosos guiam os passos dos viajantes.',
    history: 'Diz a lenda que as próprias raízes da floresta canalizam mana primordial. Nela habitam espécies únicas de insetos encantados e guardiões de folhas.',
    landmarks: [
      { id: 'arvore-casulos', name: 'Árvore Ancestral dos Casulos', description: 'Tronco gigante onde dezenas de Caska entram em metamorfose mágica.', icon: 'Trees' },
      { id: 'bosque-fadas', name: 'Bosque das Fadas Luminosas', description: 'Clareira encantada onde Sylvion espalha pólen regenerativo.', icon: 'Sparkles' },
      { id: 'poco-cogumelos', name: 'Círculo de Cogumelos Azuis', description: 'Fungos luminescentes que brilham forte na presença de monstros Noturnos.', icon: 'Moon' }
    ],
    characters: [
      {
        id: 'nyx',
        name: 'Nyx, a Guardiã das Folhas',
        role: 'Vigilante Feérica',
        avatar: 'sparkles',
        dialogue: 'Não acenda tochas ardentes sob estas copas antigas. Deixe que os casulos luminosos mostrem o caminho correto.',
        description: 'Guardiã mística que protege os ninhos de Larveta e Sylvion contra caçadores inescrupulosos.'
      },
      {
        id: 'thorne',
        name: 'Thorne',
        role: 'Rastreador Eremita',
        avatar: 'trees',
        dialogue: 'Toxico e Larveta travam duelos silenciosos nas cascas das árvores altas. Fique sempre atento ao que rasteja acima de você.',
        description: 'Sobrevive há anos na Floresta Sombria conhecendo cada trilha secreta e cada planta venenosa do bosque.'
      }
    ],
    catchableMonsters: [
      { monsterId: '001', encounterChance: 25, levelRange: [5, 12] },
      { monsterId: '004', encounterChance: 35, levelRange: [4, 9] },
      { monsterId: '005', encounterChance: 20, levelRange: [7, 14] },
      { monsterId: '011', encounterChance: 20, levelRange: [8, 15] },
    ]
  },
  {
    id: 'ilha-caldeira',
    name: 'Ilha Caldeira',
    region: 'Região de Joia',
    type: 'ilha',
    description: 'Formada por sucessivas erupções vulcânicas, a ilha abriga piscinas naturais borbulhantes, rochas de basalto escuro e fissuras de lava ativa.',
    history: 'Utilizada durante séculos por guerreiros para testar a resistência ao calor extremo, a Ilha Caldeira é o habitat natural de Coggu e criaturas de carapaça ígnea.',
    landmarks: [
      { id: 'forja-magma', name: 'A Grande Forja Vulcânica', description: 'Oficina cravada na encosta do vulcão onde se moldam pedras de poder.', icon: 'Flame' },
      { id: 'termas-basalto', name: 'Termas de Rocha Negra', description: 'Águas termais ricas em enxofre onde Coggu recupera sua energia de combate.', icon: 'Waves' },
      { id: 'fenda-fogo', name: 'Fenda Incandescente', description: 'Caverna profunda de onde emana o calor que alimenta monstros de Fogo e Terra.', icon: 'Mountain' }
    ],
    characters: [
      {
        id: 'vulcan',
        name: 'Mestre Vulcan',
        role: 'Ferreiro do Magma',
        avatar: 'hammer',
        dialogue: 'Se as orelhas do seu Coggu não estiverem faiscando, ele ainda não atingiu seu verdadeiro potencial marcial!',
        description: 'Ferreiro lendário que forja armaduras e braceletes com pedras vulcânicas purificadas nas lavas da ilha.'
      },
      {
        id: 'kira',
        name: 'Kira da Caldeira',
        role: 'Pesquisadora Geotérmica',
        avatar: 'flame',
        dialogue: 'Cuidado onde pisa: muitas vezes o que parece uma pedra comum de basalto é um Kragno dormindo!',
        description: 'Cientista apaixonada pela fisiologia dos monstros que vivem em temperaturas extremas.'
      }
    ],
    catchableMonsters: [
      { monsterId: '002', encounterChance: 40, levelRange: [6, 13] },
      { monsterId: '007', encounterChance: 30, levelRange: [8, 15] },
      { monsterId: '013', encounterChance: 30, levelRange: [10, 18] },
    ]
  },
  {
    id: 'costa-congelada',
    name: 'Costa Congelada',
    region: 'Região de Joia',
    type: 'costa',
    description: 'Costão rochoso com gigantescos blocos de gelo flutuantes e ventos cortantes que chegam do polo austral.',
    history: 'Apesar do clima inóspito, suas águas ricas em minerais atraem monstros de extrema vitalidade e carapaças polares resistentes a qualquer impacto.',
    landmarks: [
      { id: 'farol-gelo', name: 'Farol da Geleira Eterna', description: 'Torre de pedra que guia navegantes através das neblinas árticas.', icon: 'Compass' },
      { id: 'cavernas-gelo', name: 'Grutas de Cristal Azul', description: 'Salões subterrâneos de gelo perene onde Glacio hiberna.', icon: 'Layers' },
      { id: 'enseada-focas', name: 'Enseada dos Golfinhos-Lontra', description: 'Águas costeiras onde cardumes de Aqualis saltam sobre as geleiras.', icon: 'Waves' }
    ],
    characters: [
      {
        id: 'barents',
        name: 'Capitão Barents',
        role: 'Lobo do Mar Polar',
        avatar: 'anchor',
        dialogue: 'O canto de Aqualis é a única canção capaz de serenar as tempestades assassinas deste estreito marinho.',
        description: 'Comandante naval experiente que mapeou todas as rotas marítimas seguras ao redor da Costa Congelada.'
      },
      {
        id: 'freya',
        name: 'Freya',
        role: 'Escultora das Neves',
        avatar: 'snowflake',
        dialogue: 'A casca de Glacio nunca se funde com o calor comum. É a rocha moldada pela geada ancestral.',
        description: 'Artesã que cria relíquias de gelo eterno em honra aos espíritos guardiões do mar frio.'
      }
    ],
    catchableMonsters: [
      { monsterId: '003', encounterChance: 30, levelRange: [8, 14] },
      { monsterId: '009', encounterChance: 40, levelRange: [9, 16] },
      { monsterId: '017', encounterChance: 30, levelRange: [12, 19] },
    ]
  },
  {
    id: 'vale-dos-dragoes',
    name: 'Vale dos Dragões',
    region: 'Região de Joia',
    type: 'vale',
    description: 'Um desfiladeiro monumental recortado por ventanias constantes, onde descargas elétricas naturais cortam o horizonte rochoso.',
    history: 'Monstros de grande porte e predadores aéreos disputam o topo dos penhascos. Apenas treinadores experientes se arriscam pelas fendas do vale.',
    landmarks: [
      { id: 'desfiladeiro-trovao', name: 'Desfiladeiro dos Relâmpagos', description: 'Canyon estreito onde Fulgur acumula energia elétrica em saltos vertiginosos.', icon: 'Zap' },
      { id: 'ninho-bravata', name: 'Pico dos Predadores Alados', description: 'O ponto mais alto do vale, onde Bravata e Solari fazem seus ninhos.', icon: 'Wind' },
      { id: 'colosso-pedra', name: 'Fenda de Titanor', description: 'Uma ravina esculpida pela cauda colossal de monstros de pedra milenares.', icon: 'Mountain' }
    ],
    characters: [
      {
        id: 'valerius',
        name: 'Comandante Valerius',
        role: 'Líder dos Domadores do Céu',
        avatar: 'wind',
        dialogue: 'Apenas aqueles que enfrentam o vento de peito aberto conseguem acompanhar a velocidade de Bravata e Zephyros!',
        description: 'Maior estrategista aéreo da Região de Joia. Treinou os batedores que defendem as fronteiras do vale.'
      },
      {
        id: 'zoran',
        name: 'Zoran, o Caçador de Raios',
        role: 'Especialista em Descargas Elétricas',
        avatar: 'zap',
        dialogue: 'Quando o céu escurece no vale, não corra para as cavernas. É quando Fulgur e Terragon se revelam!',
        description: 'Aventureiro intrépido que estuda o impacto de tempestades nos limites de poder das feras da região.'
      }
    ],
    catchableMonsters: [
      { monsterId: '006', encounterChance: 35, levelRange: [12, 20] },
      { monsterId: '008', encounterChance: 25, levelRange: [15, 22] },
      { monsterId: '010', encounterChance: 25, levelRange: [13, 21] },
      { monsterId: '014', encounterChance: 15, levelRange: [16, 25] },
    ]
  },
  {
    id: 'vilarejo-das-almas',
    name: 'Vilarejo das Almas',
    region: 'Região de Joia',
    type: 'cidade',
    description: 'Um vilarejo com construções em pedras antigas, envolto em névoas e santuários silenciosos dedicados aos espíritos protetores.',
    history: 'Local de descanso espiritual e estudos arcanos. Monstros do tipo Noturno e Fada coexistem em harmonia com os sábios que preservam os pergaminhos da região.',
    landmarks: [
      { id: 'santuario-brumas', name: 'Santuário da Névoa Eterna', description: 'Templo sagrado onde Umbrax repousa sobre os pórticos sem fazer barulho.', icon: 'Moon' },
      { id: 'biblioteca-eons', name: 'Arquivo dos Eons Perdidos', description: 'Pergaminhos antigos que narram a profecia da chegada de Chronis.', icon: 'Book' },
      { id: 'circulo-runas', name: 'Monólitos do Tempo', description: 'Círculo de pedras rúnicas que ressoam com energias extra-dimensionais.', icon: 'Compass' }
    ],
    characters: [
      {
        id: 'morwen',
        name: 'Lady Morwen',
        role: 'Sacerdotisa dos Registros Antigos',
        avatar: 'book',
        dialogue: 'O tempo aqui não obedece às regras do homem. O que você viveu ontem, Chronis já testemunhou há milênios.',
        description: 'Guardiã dos códices que explicam o nascimento das pedras elementais dos Stone Masters.'
      },
      {
        id: 'kaelen',
        name: 'Kaelen',
        role: 'Místico da Meia-Noite',
        avatar: 'moon',
        dialogue: 'A sombra não é ausência de virtude, mas sim o refúgio dos que vigiam quando o resto do mundo dorme.',
        description: 'Treinador sábio que tem profunda conexão mental com Umbrax e monstros do tipo Noturno.'
      }
    ],
    catchableMonsters: [
      { monsterId: '005', encounterChance: 25, levelRange: [10, 17] },
      { monsterId: '006', encounterChance: 35, levelRange: [12, 19] },
      { monsterId: '012', encounterChance: 25, levelRange: [14, 22] },
      { monsterId: '020', encounterChance: 15, levelRange: [18, 26] },
    ]
  }
];
