import { Monster } from '../types';

export const MONSTERS_DATA: Monster[] = [
  {
    "id": "001",
    "number": 1,
    "name": "Fangh",
    "types": [
      "Planta",
      "Fada"
    ],
    "stats": {
      "hp": 45,
      "atk": 50,
      "def": 43,
      "spAtk": 40,
      "spDef": 35,
      "spd": 50
    },
    "firstAppearance": "O primeiro estágio da espécie, Fanghis, são conhecidos por terem mais energia do que os fomanh e por serem animais extremamente sociáveis e extrovertidos.",
    "lore": {
      "title": "Espírito Verdejante",
      "description": "Fangh possui folhagens fofas e aromáticas ao redor do pescoço que purificam o ar ao seu redor. Adora brincar em campos ensolarados e cria fortes laços com seu treinador.",
      "curiosities": [
        "Consegue absorver luz solar para regenerar pequenos ferimentos.",
        "Seu espirro espalha pólen doce que atrai insetos inofensivos.",
        "Costuma dormir enrolado na grama alta como uma bola felpuda."
      ]
    },
    "artwork": "./artworks/001.png",
    "evolution": {
      "nextFormId": "002",
      "nextFormName": "Fanghor (Nvl 16)",
      "level": 16
    },
    "habitats": [
      "cidade-fazenda",
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "002",
    "number": 2,
    "name": "Coggu",
    "types": [
      "Fogo",
      "Lutador"
    ],
    "stats": {
      "hp": 47,
      "atk": 55,
      "def": 35,
      "spAtk": 35,
      "spDef": 30,
      "spd": 45
    },
    "firstAppearance": "Possui uma chama interior vibrante que aquece suas pequenas garras e faz suas orelhas faiscarem quando está empolgado para lutar.",
    "lore": {
      "title": "Bebê Marcial",
      "description": "O primeiro estágio da espécie, Coggu, possui força e energia capazes de pegar qualquer humano adulto desprevenido. Costuma treinar socos contra troncos de árvores e rochas vulcânicas.",
      "curiosities": [
        "Tem grande afinidade com o elemento Fogo e braseiros.",
        "É extremamente territorial, mas leal até o fim à sua matilha.",
        "Costuma viver em grupos de 3 a 5 indivíduos em encostas de calor."
      ]
    },
    "artwork": "./artworks/002.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Brasa Veloz",
        "type": "Fogo",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara fagulhas incandescentes que podem queimar o oponente."
      },
      {
        "name": "Lança-Chamas",
        "type": "Fogo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Uma torrente intensa de fogo ardente contra o alvo."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "003",
    "number": 3,
    "name": "Biko",
    "types": [
      "Água",
      "Gelo"
    ],
    "stats": {
      "hp": 55,
      "atk": 40,
      "def": 40,
      "spAtk": 50,
      "spDef": 50,
      "spd": 45
    },
    "firstAppearance": "Pequena criatura dócil de pelagem azulada e olhos curiosos. É o companheiro favorito de crianças que sonham em desbravar a Região de Joia.",
    "lore": {
      "title": "Amigo das Colinas",
      "description": "Biko tem uma capacidade auditiva impressionante, captando vibrações no solo a quilômetros de distância. É conhecido por alertar vilarejos sobre tremores de terra antes de qualquer instrumento.",
      "curiosities": [
        "Consegue imitar sons simples de pássaros e ventos.",
        "Sua cauda emite um brilho sutil quando se sente seguro e feliz.",
        "Nunca abandona um companheiro ferido na floresta."
      ]
    },
    "artwork": "./artworks/003.png",
    "habitats": [
      "cidade-fazenda",
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Pistola d'Água",
        "type": "Água",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara um jato pressurizado e cristalino."
      },
      {
        "name": "Hidrobomba",
        "type": "Água",
        "category": "Especial",
        "power": 110,
        "accuracy": 80,
        "pp": 5,
        "description": "Um canhão torrencial de água sob extrema pressão."
      },
      {
        "name": "Nevasca Ártica",
        "type": "Gelo",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 5,
        "description": "Uma tempestade de neve implacável que castiga todo o cenário."
      },
      {
        "name": "Soco Gélido",
        "type": "Gelo",
        "category": "Físico",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Impacto carregado com a frieza das geleiras ancestrais."
      }
    ]
  },
  {
    "id": "004",
    "number": 4,
    "name": "Larveta",
    "types": [
      "Inseto",
      "Fada"
    ],
    "stats": {
      "hp": 40,
      "atk": 35,
      "def": 55,
      "spAtk": 45,
      "spDef": 50,
      "spd": 30
    },
    "firstAppearance": "Uma lagarta encantada que tece fios translúcidos com pó brilhante de fada pelas copas da Floresta Sombria.",
    "lore": {
      "title": "Tecelã Luminosa",
      "description": "A seda produzida por Larveta é usada na confecção de mantos resistentes a feitiços e tempestades. Quando ameaçada, libera uma nuvem de brilho dourado que cega predadores temporariamente.",
      "curiosities": [
        "Alimenta-se de néctar floral e seiva lunar.",
        "Sua casca externa reluz em tons de verde e rosa sob luar pleno.",
        "Evolui em poucos dias ao acumular energia férica suficiente."
      ]
    },
    "artwork": "./artworks/004.png",
    "evolution": {
      "nextFormId": "005",
      "nextFormName": "Caska (Nvl 7)",
      "level": 7
    },
    "habitats": [
      "cidade-fazenda",
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Fio de Seda",
        "type": "Inseto",
        "category": "Suporte",
        "accuracy": 95,
        "pp": 40,
        "description": "Lança teia viscosa que reduz bastante a velocidade inimiga."
      },
      {
        "name": "Tesoura X",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Cruza garras e foices afiadas cortando em padrão cruzado."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "005",
    "number": 5,
    "name": "Caska",
    "types": [
      "Inseto",
      "Aço"
    ],
    "stats": {
      "hp": 50,
      "atk": 40,
      "def": 75,
      "spAtk": 40,
      "spDef": 65,
      "spd": 25
    },
    "firstAppearance": "O estágio de crisálida mística. Sua couraça cristalizada é quase impenetrável por ataques físicos.",
    "lore": {
      "title": "Casulo Astral",
      "description": "Dentro de sua carapaça sólida, Caska passa semanas em transe meditativo acumulando energia elementar. Embora imóvel, emite ondas psíquicas suaves que acalmam quem está por perto.",
      "curiosities": [
        "Sua concha reflete a luz como um prisma de cristal.",
        "Monstros carnívoros evitam mastigá-lo por causa do gosto metálico de sua casca.",
        "Prepara-se para emergir como uma criatura alada suprema."
      ]
    },
    "artwork": "./artworks/005.png",
    "habitats": [
      "floresta-sombria",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Fio de Seda",
        "type": "Inseto",
        "category": "Suporte",
        "accuracy": 95,
        "pp": 40,
        "description": "Lança teia viscosa que reduz bastante a velocidade inimiga."
      },
      {
        "name": "Tesoura X",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Cruza garras e foices afiadas cortando em padrão cruzado."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "006",
    "number": 6,
    "name": "Bravata",
    "types": [
      "Noturno",
      "Voador"
    ],
    "stats": {
      "hp": 58,
      "atk": 68,
      "def": 48,
      "spAtk": 52,
      "spDef": 45,
      "spd": 72
    },
    "firstAppearance": "Predador noturno veloz com asas afiadas como lâminas escuras. Corta os ventos do Vale dos Dragões em voos rasantes.",
    "lore": {
      "title": "Sombra Alada",
      "description": "Bravata desliza em silêncio absoluto através da escuridão. Seus olhos conseguem detectar o calor de pequenos alvos a centenas de metros de altitude.",
      "curiosities": [
        "Tem o hábito de colecionar pedras brilhantes em seu ninho.",
        "Gera um ruído ultra-sônico que desestabiliza o equilíbrio de oponentes.",
        "Pode voar sem bater asas por horas aproveitando correntes térmicas."
      ]
    },
    "artwork": "./artworks/006.png",
    "habitats": [
      "vale-dos-dragoes",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Mordida Sombria",
        "type": "Noturno",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "Presas imbuídas de trevas que podem intimidar o oponente."
      },
      {
        "name": "Pulso Sombrio",
        "type": "Noturno",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Libera uma onda de pensamentos terríveis e energia obscura."
      },
      {
        "name": "Furacão Celeste",
        "type": "Voador",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Um vendaval impetuoso capaz de arremessar o oponente aos ares."
      },
      {
        "name": "Pássaro Bravo",
        "type": "Voador",
        "category": "Físico",
        "power": 120,
        "accuracy": 100,
        "pp": 15,
        "description": "Investida aérea suicida com as asas dobradas a extrema velocidade."
      }
    ]
  },
  {
    "id": "007",
    "number": 7,
    "name": "Flamis",
    "types": [
      "Fogo",
      "Terra"
    ],
    "stats": {
      "hp": 52,
      "atk": 64,
      "def": 60,
      "spAtk": 48,
      "spDef": 46,
      "spd": 38
    },
    "firstAppearance": "Monstro com crosta de rocha incandescente nas costas. Seus passos deixam pegadas de terra queimada.",
    "lore": {
      "title": "Broto Vulcânico",
      "description": "Flamis dorme enterrado em cinzas quentes na base da Ilha Caldeira, absorvendo o calor geotérmico do núcleo da ilha.",
      "curiosities": [
        "Expele fumaça sulfurosa quando irritado.",
        "Consegue escavar túneis através de rochas sólidas em minutos.",
        "Sua couraça endurece ainda mais em contato com lava fresca."
      ]
    },
    "artwork": "./artworks/007.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Brasa Veloz",
        "type": "Fogo",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara fagulhas incandescentes que podem queimar o oponente."
      },
      {
        "name": "Lança-Chamas",
        "type": "Fogo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Uma torrente intensa de fogo ardente contra o alvo."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "008",
    "number": 8,
    "name": "Terragon",
    "types": [
      "Terra",
      "Dragão"
    ],
    "stats": {
      "hp": 70,
      "atk": 75,
      "def": 70,
      "spAtk": 55,
      "spDef": 60,
      "spd": 35
    },
    "firstAppearance": "Criatura colossal com mandíbulas reforçadas e escamas de quartzo bruto.",
    "lore": {
      "title": "Guardador das Profundezas",
      "description": "Habitante antigo dos desfiladeiros rochosos. As lendas contam que Terragon moldou os cânions do Vale dos Dragões usando sua cauda maciça.",
      "curiosities": [
        "Alimenta-se de minérios raros para fortalecer sua couraça.",
        "Pode provocar pequenos tremores locais ao bater suas patas no chão.",
        "Imune a ataques elétricos e tempestades."
      ]
    },
    "artwork": "./artworks/008.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Tiro de Lama",
        "type": "Terra",
        "category": "Especial",
        "power": 55,
        "accuracy": 95,
        "pp": 15,
        "description": "Dispara lama espessa que reduz a mobilidade do rival."
      },
      {
        "name": "Terremoto",
        "type": "Terra",
        "category": "Físico",
        "power": 100,
        "accuracy": 100,
        "pp": 10,
        "description": "Provoca uma fratura sísmica devastadora que abala todo o terreno."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "009",
    "number": 9,
    "name": "Aqualis",
    "types": [
      "Água",
      "Gelo"
    ],
    "stats": {
      "hp": 60,
      "atk": 45,
      "def": 50,
      "spAtk": 65,
      "spDef": 60,
      "spd": 55
    },
    "firstAppearance": "Golfinho-lontra gracioso com barbatanas fluídas que parecem véus de cristal azul.",
    "lore": {
      "title": "Guardião das Ondas",
      "description": "Aqualis viaja pelas correntes frias da Costa Congelada. Sua voz melódica ressoa pelas profundezas, acalmando tempestades marítimas.",
      "curiosities": [
        "Nada a mais de 80 km/h sem demonstrar cansaço.",
        "Cria bolhas d’água pressurizadas capazes de deter projéteis.",
        "Gosta de saltar em sincronia com navios de viajantes."
      ]
    },
    "artwork": "./artworks/009.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Pistola d'Água",
        "type": "Água",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara um jato pressurizado e cristalino."
      },
      {
        "name": "Hidrobomba",
        "type": "Água",
        "category": "Especial",
        "power": 110,
        "accuracy": 80,
        "pp": 5,
        "description": "Um canhão torrencial de água sob extrema pressão."
      },
      {
        "name": "Nevasca Ártica",
        "type": "Gelo",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 5,
        "description": "Uma tempestade de neve implacável que castiga todo o cenário."
      },
      {
        "name": "Soco Gélido",
        "type": "Gelo",
        "category": "Físico",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Impacto carregado com a frieza das geleiras ancestrais."
      }
    ]
  },
  {
    "id": "010",
    "number": 10,
    "name": "Fulgur",
    "types": [
      "Elétrico",
      "Voador"
    ],
    "stats": {
      "hp": 45,
      "atk": 58,
      "def": 40,
      "spAtk": 72,
      "spDef": 45,
      "spd": 85
    },
    "firstAppearance": "Ágil como uma centelha, Fulgur corre pelas arestas do Vale dos Dragões deixando rastros de eletricidade estática.",
    "lore": {
      "title": "Centelha Veloz",
      "description": "Sua pelagem acumula cargas estáticas do ar tempestuoso. Ao atingir velocidade máxima, parece se desmaterializar em um feixe de relâmpago amarelo.",
      "curiosities": [
        "Descarrega energia em excesso brincando com para-raios naturais.",
        "Seus bigodes detectam variações no campo magnético da Terra.",
        "Dorme empoleirado nas pontas mais altas das pedras para receber raios."
      ]
    },
    "artwork": "./artworks/010.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Choque do Trovão",
        "type": "Elétrico",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Descarrega eletricidade estática que pode paralisar o adversário."
      },
      {
        "name": "Raio Relâmpago",
        "type": "Elétrico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Um relâmpago de alta voltagem atinge diretamente o oponente."
      },
      {
        "name": "Furacão Celeste",
        "type": "Voador",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Um vendaval impetuoso capaz de arremessar o oponente aos ares."
      },
      {
        "name": "Pássaro Bravo",
        "type": "Voador",
        "category": "Físico",
        "power": 120,
        "accuracy": 100,
        "pp": 15,
        "description": "Investida aérea suicida com as asas dobradas a extrema velocidade."
      }
    ]
  },
  {
    "id": "011",
    "number": 11,
    "name": "Sylvion",
    "types": [
      "Planta",
      "Fada"
    ],
    "stats": {
      "hp": 62,
      "atk": 42,
      "def": 58,
      "spAtk": 75,
      "spDef": 70,
      "spd": 58
    },
    "firstAppearance": "Ser floral feérico que flutua delicadamente sobre as flores da Floresta Sombria.",
    "lore": {
      "title": "Espírito da Primavera",
      "description": "Onde Sylvion pisa, flores silvestres brotam instantaneamente na terra. Seus pós aromáticos curam cansaço e aliviam tristezas.",
      "curiosities": [
        "Libera essência de orvalho ao amanhecer.",
        "Protege ninhos de monstros menores contra predadores.",
        "Sua presença limpa riachos contaminados."
      ]
    },
    "artwork": "./artworks/011.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "012",
    "number": 12,
    "name": "Umbrax",
    "types": [
      "Noturno",
      "Fantasma"
    ],
    "stats": {
      "hp": 55,
      "atk": 70,
      "def": 50,
      "spAtk": 60,
      "spDef": 50,
      "spd": 65
    },
    "firstAppearance": "Uma silhueta felina envolta em névoa negra e olhos escarlates que observam das sombras do Vilarejo das Almas.",
    "lore": {
      "title": "Vulto da Meia-Noite",
      "description": "Capaz de se fundir completamente com as sombras de construções e árvores. Não ataca viajantes a menos que seu território sagrado seja violado.",
      "curiosities": [
        "Não projeta sombra própria no chão.",
        "Seus miados soam como o sussurro do vento entre os portais de pedra.",
        "Guardião das memórias esquecidas dos antigos sábios."
      ]
    },
    "artwork": "./artworks/012.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Mordida Sombria",
        "type": "Noturno",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "Presas imbuídas de trevas que podem intimidar o oponente."
      },
      {
        "name": "Pulso Sombrio",
        "type": "Noturno",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Libera uma onda de pensamentos terríveis e energia obscura."
      },
      {
        "name": "Garra Sombria",
        "type": "Fantasma",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Arranca a energia vital do adversário com garras espectrais."
      },
      {
        "name": "Fogo Fátuo",
        "type": "Fantasma",
        "category": "Suporte",
        "accuracy": 85,
        "pp": 15,
        "description": "Lança chamas azuladas sobrenaturais que queimam o alvo."
      }
    ]
  },
  {
    "id": "013",
    "number": 13,
    "name": "Kragno",
    "types": [
      "Pedra",
      "Fogo"
    ],
    "stats": {
      "hp": 68,
      "atk": 72,
      "def": 80,
      "spAtk": 45,
      "spDef": 55,
      "spd": 28
    },
    "firstAppearance": "Tartaruga blindada com placas de granito vulcânico e veias incandescentes no casco.",
    "lore": {
      "title": "Carapaça de Magma",
      "description": "Quando se fecha no casco, transforma-se em uma fornalha impenetrável capaz de derreter flechas e espadas antes que o atinjam.",
      "curiosities": [
        "Pode permanecer imóvel por meses fingindo ser um rochedo vulcânico.",
        "Sua temperatura corporal ultrapassa 400 graus Celsius.",
        "Gosta de se banhar nas crateras ativas da Ilha Caldeira."
      ]
    },
    "artwork": "./artworks/013.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Lança-Rochas",
        "type": "Pedra",
        "category": "Físico",
        "power": 50,
        "accuracy": 90,
        "pp": 15,
        "description": "Arremessa fragmentos afiados de rocha contra o alvo."
      },
      {
        "name": "Deslizamento de Pedras",
        "type": "Pedra",
        "category": "Físico",
        "power": 75,
        "accuracy": 90,
        "pp": 10,
        "description": "Faz rochedos caírem sobre o oponente, podendo fazê-lo hesitar."
      },
      {
        "name": "Roda de Fogo",
        "type": "Fogo",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "O usuário se envolve em chamas e investe em rotação."
      },
      {
        "name": "Explosão de Fogo",
        "type": "Fogo",
        "category": "Especial",
        "power": 110,
        "accuracy": 85,
        "pp": 5,
        "description": "Uma explosão colossal em formato de kanji incandescente."
      }
    ]
  },
  {
    "id": "014",
    "number": 14,
    "name": "Zephyros",
    "types": [
      "Voador",
      "Água"
    ],
    "stats": {
      "hp": 65,
      "atk": 55,
      "def": 55,
      "spAtk": 78,
      "spDef": 68,
      "spd": 82
    },
    "firstAppearance": "Pássaro mítico com plumagem azul-celeste e cauda tripla ondulante como gotas de chuva suspensas no ar.",
    "lore": {
      "title": "Mensageiro das Nuvens",
      "description": "Voa nas altas camadas da atmosfera conduzindo nuvens de chuva para os vales secos. Sua aparição é celebrada como sinal de colheitas abundantes.",
      "curiosities": [
        "Suas penas nunca se molham, repelindo água naturalmente.",
        "Pode invocar brisas revigorantes com um simples bater de asas.",
        "Costuma planar acima dos arco-íris sobre o Vale dos Dragões."
      ]
    },
    "artwork": "./artworks/014.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Ataque de Asa",
        "type": "Voador",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 35,
        "description": "Golpeia o rival com asas robustas abertas."
      },
      {
        "name": "Talho Aéreo",
        "type": "Voador",
        "category": "Especial",
        "power": 75,
        "accuracy": 95,
        "pp": 15,
        "description": "Lâminas de ar comprimido que podem atordoar o rival."
      },
      {
        "name": "Cascata Cortante",
        "type": "Água",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe violentamente com força capaz de subir cachoeiras."
      },
      {
        "name": "Jato de Bolhas",
        "type": "Água",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Lança esferas d'água que diminuem a velocidade inimiga."
      }
    ]
  },
  {
    "id": "015",
    "number": 15,
    "name": "Toxico",
    "types": [
      "Inseto",
      "Venenoso"
    ],
    "stats": {
      "hp": 50,
      "atk": 62,
      "def": 55,
      "spAtk": 65,
      "spDef": 52,
      "spd": 60
    },
    "firstAppearance": "Louva-a-deus com lâminas roxas bioluminescentes e mandíbulas venenosas.",
    "lore": {
      "title": "Lâmina Venenosa",
      "description": "Especialista em emboscadas nos troncos da Floresta Sombria. Seus reflexos são tão rápidos que intercepta insetos em pleno voo no escuro.",
      "curiosities": [
        "Seu veneno tem propriedades paralisantes de curta duração.",
        "Brilha com luz neon arroxeada quando se prepara para atacar.",
        "Comunica-se esfregando suas garras em frequências inaudíveis."
      ]
    },
    "artwork": "./artworks/015.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Fio de Seda",
        "type": "Inseto",
        "category": "Suporte",
        "accuracy": 95,
        "pp": 40,
        "description": "Lança teia viscosa que reduz bastante a velocidade inimiga."
      },
      {
        "name": "Tesoura X",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Cruza garras e foices afiadas cortando em padrão cruzado."
      },
      {
        "name": "Cauda Venenosa",
        "type": "Venenoso",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Golpe de cauda com alta probabilidade de envenenamento e crítico."
      },
      {
        "name": "Tóxico Mortal",
        "type": "Venenoso",
        "category": "Suporte",
        "accuracy": 90,
        "pp": 10,
        "description": "Inocula um veneno agravante cujo dano dobra a cada turno."
      }
    ]
  },
  {
    "id": "016",
    "number": 16,
    "name": "Lumina",
    "types": [
      "Fada",
      "Elétrico"
    ],
    "stats": {
      "hp": 58,
      "atk": 45,
      "def": 48,
      "spAtk": 80,
      "spDef": 72,
      "spd": 78
    },
    "firstAppearance": "Pequena raposa dourada com caudas luminosas que piscam como estrelas cadentes.",
    "lore": {
      "title": "Estrela Guia",
      "description": "Lumina aparece para viajantes perdidos em noites sem lua, guiando-os com o brilho suave de sua cauda de fada.",
      "curiosities": [
        "Cria pequenas esferas de luz quente que flutuam ao seu redor.",
        "Alimenta-se de poeira cósmica e orvalho matinal.",
        "Reage com euforia a cristais de quartzo polidos."
      ]
    },
    "artwork": "./artworks/016.png",
    "habitats": [
      "cidade-fazenda",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Vento de Fadas",
        "type": "Fada",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Sopra uma brisa mágica repleta de faíscas cintilantes."
      },
      {
        "name": "Clarão Mágico",
        "type": "Fada",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Irradia um clarão potente e deslumbrante de energia feérica."
      },
      {
        "name": "Trovoada Ancestral",
        "type": "Elétrico",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Descarga celestial estrondosa que cai dos céus."
      },
      {
        "name": "Faísca Veloz",
        "type": "Elétrico",
        "category": "Físico",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Investida eletrizada em altíssima velocidade."
      }
    ]
  },
  {
    "id": "017",
    "number": 17,
    "name": "Glacio",
    "types": [
      "Gelo",
      "Pedra"
    ],
    "stats": {
      "hp": 75,
      "atk": 65,
      "def": 85,
      "spAtk": 50,
      "spDef": 65,
      "spd": 32
    },
    "firstAppearance": "Urso blindado com placas de gelo perene e espinhos de rocha ártica.",
    "lore": {
      "title": "Sentinela do Gelo",
      "description": "Guardião territorial das cavernas de gelo da Costa Congelada. Seu fôlego pode congelar instantaneamente poças d’água.",
      "curiosities": [
        "Seu corpo se regenera quando deitado sobre neve compacta.",
        "Resiste a temperaturas de até 50 graus abaixo de zero.",
        "Seus passos pesados quebram o gelo marinho para pescar presas."
      ]
    },
    "artwork": "./artworks/017.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Caco de Gelo",
        "type": "Gelo",
        "category": "Físico",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Lança fragmentos afiados de gelo com prioridade máxima."
      },
      {
        "name": "Raio Congelante",
        "type": "Gelo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Um feixe térmico sub-zero capaz de congelar o oponente."
      },
      {
        "name": "Borda de Pedra",
        "type": "Pedra",
        "category": "Físico",
        "power": 100,
        "accuracy": 80,
        "pp": 5,
        "description": "Espeta o rival com estacas pontiagudas de granito."
      },
      {
        "name": "Gema do Poder",
        "type": "Pedra",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Dispara feixes de luz mística refletidos por gemas de Joia."
      }
    ]
  },
  {
    "id": "018",
    "number": 18,
    "name": "Solari",
    "types": [
      "Fogo",
      "Voador"
    ],
    "stats": {
      "hp": 65,
      "atk": 68,
      "def": 55,
      "spAtk": 82,
      "spDef": 60,
      "spd": 78
    },
    "firstAppearance": "Falcão solar cujas pontas das penas parecem labaredas incandescentes.",
    "lore": {
      "title": "Fênix do Solstício",
      "description": "Ave majestosa venerada pelos povos antigos da Região de Joia como símbolo de coragem, recomeço e vitalidade.",
      "curiosities": [
        "Pode mergulhar em chamas sem sofrer qualquer dano térmico.",
        "Seu canto ao nascer do sol desperta todos os monstros vizinhos.",
        "Seus ninhos são feitos em rochas aquecidas do Vale dos Dragões."
      ]
    },
    "artwork": "./artworks/018.png",
    "habitats": [
      "ilha-caldeira",
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Brasa Veloz",
        "type": "Fogo",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara fagulhas incandescentes que podem queimar o oponente."
      },
      {
        "name": "Lança-Chamas",
        "type": "Fogo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Uma torrente intensa de fogo ardente contra o alvo."
      },
      {
        "name": "Furacão Celeste",
        "type": "Voador",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Um vendaval impetuoso capaz de arremessar o oponente aos ares."
      },
      {
        "name": "Pássaro Bravo",
        "type": "Voador",
        "category": "Físico",
        "power": 120,
        "accuracy": 100,
        "pp": 15,
        "description": "Investida aérea suicida com as asas dobradas a extrema velocidade."
      }
    ]
  },
  {
    "id": "019",
    "number": 19,
    "name": "Titanor",
    "types": [
      "Pedra",
      "Terra"
    ],
    "stats": {
      "hp": 85,
      "atk": 88,
      "def": 95,
      "spAtk": 40,
      "spDef": 70,
      "spd": 25
    },
    "firstAppearance": "Golem quadrúpede esculpido em rochas arcanas com runas cravadas em seus flancos.",
    "lore": {
      "title": "Muralha Viva",
      "description": "Diz-se que Titanor existe desde a era da criação das montanhas de Joia. Seu corpo é tão resistente que flechas e magias comuns ricocheteiam sem causar arranhões.",
      "curiosities": [
        "Pode carregar toneladas de rocha sem diminuir a velocidade de marcha.",
        "Entra em hibernação profunda sob montanhas por décadas.",
        "Desperta apenas quando terremotos ameaçam o equilíbrio da terra."
      ]
    },
    "artwork": "./artworks/019.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Lança-Rochas",
        "type": "Pedra",
        "category": "Físico",
        "power": 50,
        "accuracy": 90,
        "pp": 15,
        "description": "Arremessa fragmentos afiados de rocha contra o alvo."
      },
      {
        "name": "Deslizamento de Pedras",
        "type": "Pedra",
        "category": "Físico",
        "power": 75,
        "accuracy": 90,
        "pp": 10,
        "description": "Faz rochedos caírem sobre o oponente, podendo fazê-lo hesitar."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "020",
    "number": 20,
    "name": "Chronis",
    "types": [
      "Psíquico",
      "Fantasma"
    ],
    "stats": {
      "hp": 70,
      "atk": 60,
      "def": 65,
      "spAtk": 85,
      "spDef": 80,
      "spd": 65
    },
    "firstAppearance": "Ser enigmático com auréola de ponteiros espectrais e corpo translúcido de poeira estelar.",
    "lore": {
      "title": "Guardião dos Eons",
      "description": "Uma entidade raríssima avistada apenas nas noites de eclipse no Vilarejo das Almas. Dizem que pode desacelerar o tempo para evitar desastres iminentes.",
      "curiosities": [
        "Seus movimentos parecem ocorrer em quadros desacelerados.",
        "Capaz de reverter ferimentos recentes voltando instantes no tempo.",
        "Poucos domadores em toda a história conseguiram conquistar sua confiança."
      ]
    },
    "artwork": "./artworks/020.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Mental",
        "type": "Psíquico",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Projeta ondas de força psíquica focalizadas na mente adversária."
      },
      {
        "name": "Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Manipula o oponente com telecinese violenta e arremesso sísmico."
      },
      {
        "name": "Garra Sombria",
        "type": "Fantasma",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Arranca a energia vital do adversário com garras espectrais."
      },
      {
        "name": "Fogo Fátuo",
        "type": "Fantasma",
        "category": "Suporte",
        "accuracy": 85,
        "pp": 15,
        "description": "Lança chamas azuladas sobrenaturais que queimam o alvo."
      }
    ]
  },
  {
    "id": "021",
    "number": 21,
    "name": "Sylvicórnio",
    "types": [
      "Planta",
      "Psíquico"
    ],
    "stats": {
      "hp": 71,
      "atk": 58,
      "def": 95,
      "spAtk": 82,
      "spDef": 76,
      "spd": 73
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Psíquico.",
    "lore": {
      "title": "Guardião da Seiva Mística",
      "description": "Sylvicórnio é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/021.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Choque Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Materializa ondas psíquicas que causam dano físico à vítima."
      },
      {
        "name": "Barreira de Luz",
        "type": "Psíquico",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 30,
        "description": "Ergue um escudo prismático que amortece ataques especiais por turnos."
      }
    ]
  },
  {
    "id": "022",
    "number": 22,
    "name": "Pyroraptor",
    "types": [
      "Fogo",
      "Lutador"
    ],
    "stats": {
      "hp": 72,
      "atk": 61,
      "def": 45,
      "spAtk": 89,
      "spDef": 87,
      "spd": 86
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fogo/Lutador.",
    "lore": {
      "title": "Caçador das Brasas",
      "description": "Pyroraptor é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fogo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/022.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Brasa Veloz",
        "type": "Fogo",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara fagulhas incandescentes que podem queimar o oponente."
      },
      {
        "name": "Lança-Chamas",
        "type": "Fogo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Uma torrente intensa de fogo ardente contra o alvo."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "023",
    "number": 23,
    "name": "Thalassor",
    "types": [
      "Água",
      "Dragão"
    ],
    "stats": {
      "hp": 73,
      "atk": 64,
      "def": 50,
      "spAtk": 96,
      "spDef": 48,
      "spd": 99
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Água/Dragão.",
    "lore": {
      "title": "Soberano das Profundezas",
      "description": "Thalassor é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Água.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/023.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Pistola d'Água",
        "type": "Água",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara um jato pressurizado e cristalino."
      },
      {
        "name": "Hidrobomba",
        "type": "Água",
        "category": "Especial",
        "power": 110,
        "accuracy": 80,
        "pp": 5,
        "description": "Um canhão torrencial de água sob extrema pressão."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "024",
    "number": 24,
    "name": "Voltnik",
    "types": [
      "Elétrico",
      "Aço"
    ],
    "stats": {
      "hp": 74,
      "atk": 67,
      "def": 55,
      "spAtk": 48,
      "spDef": 59,
      "spd": 52
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Elétrico/Aço.",
    "lore": {
      "title": "Dínamo Eletrizado",
      "description": "Voltnik é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Elétrico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/024.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Choque do Trovão",
        "type": "Elétrico",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Descarrega eletricidade estática que pode paralisar o adversário."
      },
      {
        "name": "Raio Relâmpago",
        "type": "Elétrico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Um relâmpago de alta voltagem atinge diretamente o oponente."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "025",
    "number": 25,
    "name": "Geocan",
    "types": [
      "Terra",
      "Fogo"
    ],
    "stats": {
      "hp": 75,
      "atk": 70,
      "def": 60,
      "spAtk": 55,
      "spDef": 70,
      "spd": 65
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Terra/Fogo.",
    "lore": {
      "title": "Erupção Viva",
      "description": "Geocan é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Terra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/025.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Tiro de Lama",
        "type": "Terra",
        "category": "Especial",
        "power": 55,
        "accuracy": 95,
        "pp": 15,
        "description": "Dispara lama espessa que reduz a mobilidade do rival."
      },
      {
        "name": "Terremoto",
        "type": "Terra",
        "category": "Físico",
        "power": 100,
        "accuracy": 100,
        "pp": 10,
        "description": "Provoca uma fratura sísmica devastadora que abala todo o terreno."
      },
      {
        "name": "Roda de Fogo",
        "type": "Fogo",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "O usuário se envolve em chamas e investe em rotação."
      },
      {
        "name": "Explosão de Fogo",
        "type": "Fogo",
        "category": "Especial",
        "power": 110,
        "accuracy": 85,
        "pp": 5,
        "description": "Uma explosão colossal em formato de kanji incandescente."
      }
    ]
  },
  {
    "id": "026",
    "number": 26,
    "name": "Cragorn",
    "types": [
      "Pedra",
      "Lutador"
    ],
    "stats": {
      "hp": 76,
      "atk": 73,
      "def": 65,
      "spAtk": 62,
      "spDef": 81,
      "spd": 78
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Pedra/Lutador.",
    "lore": {
      "title": "Golias dos Desfiladeiros",
      "description": "Cragorn é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Pedra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/026.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Lança-Rochas",
        "type": "Pedra",
        "category": "Físico",
        "power": 50,
        "accuracy": 90,
        "pp": 15,
        "description": "Arremessa fragmentos afiados de rocha contra o alvo."
      },
      {
        "name": "Deslizamento de Pedras",
        "type": "Pedra",
        "category": "Físico",
        "power": 75,
        "accuracy": 90,
        "pp": 10,
        "description": "Faz rochedos caírem sobre o oponente, podendo fazê-lo hesitar."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "027",
    "number": 27,
    "name": "Aerowing",
    "types": [
      "Voador",
      "Fada"
    ],
    "stats": {
      "hp": 77,
      "atk": 76,
      "def": 70,
      "spAtk": 69,
      "spDef": 92,
      "spd": 91
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Voador/Fada.",
    "lore": {
      "title": "Falcão da Aurora",
      "description": "Aerowing é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Voador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/027.png",
    "habitats": [
      "cidade-fazenda",
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Ataque de Asa",
        "type": "Voador",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 35,
        "description": "Golpeia o rival com asas robustas abertas."
      },
      {
        "name": "Talho Aéreo",
        "type": "Voador",
        "category": "Especial",
        "power": 75,
        "accuracy": 95,
        "pp": 15,
        "description": "Lâminas de ar comprimido que podem atordoar o rival."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "028",
    "number": 28,
    "name": "Dracoryx",
    "types": [
      "Dragão",
      "Voador"
    ],
    "stats": {
      "hp": 78,
      "atk": 79,
      "def": 75,
      "spAtk": 76,
      "spDef": 53,
      "spd": 44
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Dragão/Voador.",
    "lore": {
      "title": "Wyvern das Tormentas",
      "description": "Dracoryx é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Dragão.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/028.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Fôlego do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 60,
        "accuracy": 100,
        "pp": 20,
        "description": "Expele um bafo místico ardente que pode paralisar o oponente."
      },
      {
        "name": "Garra de Dragão",
        "type": "Dragão",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Rasga o adversário com garras afiadas como diamantes dracônicos."
      },
      {
        "name": "Furacão Celeste",
        "type": "Voador",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Um vendaval impetuoso capaz de arremessar o oponente aos ares."
      },
      {
        "name": "Pássaro Bravo",
        "type": "Voador",
        "category": "Físico",
        "power": 120,
        "accuracy": 100,
        "pp": 15,
        "description": "Investida aérea suicida com as asas dobradas a extrema velocidade."
      }
    ]
  },
  {
    "id": "028f",
    "number": 28,
    "name": "Dracoryx (Fêmea)",
    "types": [
      "Dragão",
      "Fada"
    ],
    "stats": {
      "hp": 78,
      "atk": 79,
      "def": 75,
      "spAtk": 76,
      "spDef": 53,
      "spd": 44
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Dragão/Fada.",
    "lore": {
      "title": "Matriarca dos Céus",
      "description": "Dracoryx (Fêmea) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Dragão.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/028f.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Fôlego do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 60,
        "accuracy": 100,
        "pp": 20,
        "description": "Expele um bafo místico ardente que pode paralisar o oponente."
      },
      {
        "name": "Garra de Dragão",
        "type": "Dragão",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Rasga o adversário com garras afiadas como diamantes dracônicos."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "029",
    "number": 29,
    "name": "Venomantis",
    "types": [
      "Inseto",
      "Venenoso"
    ],
    "stats": {
      "hp": 79,
      "atk": 82,
      "def": 80,
      "spAtk": 83,
      "spDef": 64,
      "spd": 57
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Inseto/Venenoso.",
    "lore": {
      "title": "Ceifador Púrpura",
      "description": "Venomantis é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Inseto.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/029.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Fio de Seda",
        "type": "Inseto",
        "category": "Suporte",
        "accuracy": 95,
        "pp": 40,
        "description": "Lança teia viscosa que reduz bastante a velocidade inimiga."
      },
      {
        "name": "Tesoura X",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Cruza garras e foices afiadas cortando em padrão cruzado."
      },
      {
        "name": "Cauda Venenosa",
        "type": "Venenoso",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Golpe de cauda com alta probabilidade de envenenamento e crítico."
      },
      {
        "name": "Tóxico Mortal",
        "type": "Venenoso",
        "category": "Suporte",
        "accuracy": 90,
        "pp": 10,
        "description": "Inocula um veneno agravante cujo dano dobra a cada turno."
      }
    ]
  },
  {
    "id": "030",
    "number": 30,
    "name": "Pixiedust",
    "types": [
      "Fada",
      "Psíquico"
    ],
    "stats": {
      "hp": 80,
      "atk": 85,
      "def": 85,
      "spAtk": 90,
      "spDef": 75,
      "spd": 70
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fada/Psíquico.",
    "lore": {
      "title": "Centelha dos Sonhos",
      "description": "Pixiedust é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fada.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/030.png",
    "habitats": [
      "cidade-fazenda",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Vento de Fadas",
        "type": "Fada",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Sopra uma brisa mágica repleta de faíscas cintilantes."
      },
      {
        "name": "Clarão Mágico",
        "type": "Fada",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Irradia um clarão potente e deslumbrante de energia feérica."
      },
      {
        "name": "Choque Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Materializa ondas psíquicas que causam dano físico à vítima."
      },
      {
        "name": "Barreira de Luz",
        "type": "Psíquico",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 30,
        "description": "Ergue um escudo prismático que amortece ataques especiais por turnos."
      }
    ]
  },
  {
    "id": "031",
    "number": 31,
    "name": "Nimbo",
    "types": [
      "Voador",
      "Elétrico"
    ],
    "stats": {
      "hp": 81,
      "atk": 88,
      "def": 90,
      "spAtk": 97,
      "spDef": 86,
      "spd": 83
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Voador/Elétrico.",
    "lore": {
      "title": "Espírito dos Relâmpagos",
      "description": "Nimbo é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Voador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/031.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Ataque de Asa",
        "type": "Voador",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 35,
        "description": "Golpeia o rival com asas robustas abertas."
      },
      {
        "name": "Talho Aéreo",
        "type": "Voador",
        "category": "Especial",
        "power": 75,
        "accuracy": 95,
        "pp": 15,
        "description": "Lâminas de ar comprimido que podem atordoar o rival."
      },
      {
        "name": "Trovoada Ancestral",
        "type": "Elétrico",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Descarga celestial estrondosa que cai dos céus."
      },
      {
        "name": "Faísca Veloz",
        "type": "Elétrico",
        "category": "Físico",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Investida eletrizada em altíssima velocidade."
      }
    ]
  },
  {
    "id": "031f",
    "number": 31,
    "name": "Nimbo (Fêmea)",
    "types": [
      "Voador",
      "Água"
    ],
    "stats": {
      "hp": 81,
      "atk": 88,
      "def": 90,
      "spAtk": 97,
      "spDef": 86,
      "spd": 83
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Voador/Água.",
    "lore": {
      "title": "Dona das Nuvens Pluviais",
      "description": "Nimbo (Fêmea) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Voador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/031f.png",
    "habitats": [
      "vale-dos-dragoes",
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Ataque de Asa",
        "type": "Voador",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 35,
        "description": "Golpeia o rival com asas robustas abertas."
      },
      {
        "name": "Talho Aéreo",
        "type": "Voador",
        "category": "Especial",
        "power": 75,
        "accuracy": 95,
        "pp": 15,
        "description": "Lâminas de ar comprimido que podem atordoar o rival."
      },
      {
        "name": "Cascata Cortante",
        "type": "Água",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe violentamente com força capaz de subir cachoeiras."
      },
      {
        "name": "Jato de Bolhas",
        "type": "Água",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Lança esferas d'água que diminuem a velocidade inimiga."
      }
    ]
  },
  {
    "id": "032",
    "number": 32,
    "name": "Umbradon",
    "types": [
      "Noturno",
      "Terra"
    ],
    "stats": {
      "hp": 82,
      "atk": 91,
      "def": 95,
      "spAtk": 49,
      "spDef": 47,
      "spd": 96
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Noturno/Terra.",
    "lore": {
      "title": "Tirano dos Abismos",
      "description": "Umbradon é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Noturno.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/032.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Mordida Sombria",
        "type": "Noturno",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "Presas imbuídas de trevas que podem intimidar o oponente."
      },
      {
        "name": "Pulso Sombrio",
        "type": "Noturno",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Libera uma onda de pensamentos terríveis e energia obscura."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "033",
    "number": 33,
    "name": "Dracolich",
    "types": [
      "Fantasma",
      "Dragão"
    ],
    "stats": {
      "hp": 83,
      "atk": 94,
      "def": 45,
      "spAtk": 56,
      "spDef": 58,
      "spd": 49
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fantasma/Dragão.",
    "lore": {
      "title": "Ossada Ancestral",
      "description": "Dracolich é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fantasma.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/033.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Espectral",
        "type": "Fantasma",
        "category": "Especial",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Dispara uma emanação de almas e espectros antigos de Joia."
      },
      {
        "name": "Bola Sombria",
        "type": "Fantasma",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Arremessa uma massa de matéria ectoplasmática no adversário."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "034",
    "number": 34,
    "name": "Pugnator",
    "types": [
      "Lutador",
      "Pedra"
    ],
    "stats": {
      "hp": 84,
      "atk": 97,
      "def": 50,
      "spAtk": 63,
      "spDef": 69,
      "spd": 62
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Lutador/Pedra.",
    "lore": {
      "title": "Campeão dos Ringues",
      "description": "Pugnator é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Lutador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/034.png",
    "habitats": [
      "ilha-caldeira",
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Golpe de Karatê",
        "type": "Lutador",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Desfere um corte marcial rápido com a lâmina da mão."
      },
      {
        "name": "Soco Focado",
        "type": "Lutador",
        "category": "Físico",
        "power": 150,
        "accuracy": 100,
        "pp": 20,
        "description": "Concentra todo o foco mental para um impacto devastador."
      },
      {
        "name": "Borda de Pedra",
        "type": "Pedra",
        "category": "Físico",
        "power": 100,
        "accuracy": 80,
        "pp": 5,
        "description": "Espeta o rival com estacas pontiagudas de granito."
      },
      {
        "name": "Gema do Poder",
        "type": "Pedra",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Dispara feixes de luz mística refletidos por gemas de Joia."
      }
    ]
  },
  {
    "id": "035",
    "number": 35,
    "name": "Polargeist",
    "types": [
      "Gelo",
      "Fantasma"
    ],
    "stats": {
      "hp": 85,
      "atk": 100,
      "def": 55,
      "spAtk": 70,
      "spDef": 80,
      "spd": 75
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Gelo/Fantasma.",
    "lore": {
      "title": "Sombra da Nevasca",
      "description": "Polargeist é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Gelo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/035.png",
    "habitats": [
      "costa-congelada",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Caco de Gelo",
        "type": "Gelo",
        "category": "Físico",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Lança fragmentos afiados de gelo com prioridade máxima."
      },
      {
        "name": "Raio Congelante",
        "type": "Gelo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Um feixe térmico sub-zero capaz de congelar o oponente."
      },
      {
        "name": "Garra Sombria",
        "type": "Fantasma",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Arranca a energia vital do adversário com garras espectrais."
      },
      {
        "name": "Fogo Fátuo",
        "type": "Fantasma",
        "category": "Suporte",
        "accuracy": 85,
        "pp": 15,
        "description": "Lança chamas azuladas sobrenaturais que queimam o alvo."
      }
    ]
  },
  {
    "id": "036A",
    "number": 36,
    "name": "Lupocryst (Forma Alfa)",
    "types": [
      "Gelo",
      "Aço"
    ],
    "stats": {
      "hp": 86,
      "atk": 103,
      "def": 60,
      "spAtk": 77,
      "spDef": 91,
      "spd": 88
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Gelo/Aço.",
    "lore": {
      "title": "Lobo Glacial Férreo",
      "description": "Lupocryst (Forma Alfa) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Gelo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/036A.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Caco de Gelo",
        "type": "Gelo",
        "category": "Físico",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Lança fragmentos afiados de gelo com prioridade máxima."
      },
      {
        "name": "Raio Congelante",
        "type": "Gelo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Um feixe térmico sub-zero capaz de congelar o oponente."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "036B",
    "number": 36,
    "name": "Lupocryst (Forma Beta)",
    "types": [
      "Gelo",
      "Noturno"
    ],
    "stats": {
      "hp": 86,
      "atk": 103,
      "def": 60,
      "spAtk": 77,
      "spDef": 91,
      "spd": 88
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Gelo/Noturno.",
    "lore": {
      "title": "Lobo Glacial Noturno",
      "description": "Lupocryst (Forma Beta) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Gelo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/036B.png",
    "habitats": [
      "costa-congelada",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Caco de Gelo",
        "type": "Gelo",
        "category": "Físico",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Lança fragmentos afiados de gelo com prioridade máxima."
      },
      {
        "name": "Raio Congelante",
        "type": "Gelo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Um feixe térmico sub-zero capaz de congelar o oponente."
      },
      {
        "name": "Garra Noturna",
        "type": "Noturno",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Desfere um arranhão sorrateiro de grande chance crítica."
      },
      {
        "name": "Emboscada Fatal",
        "type": "Noturno",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 5,
        "description": "Ataca pelas costas se o rival estiver preparando um movimento."
      }
    ]
  },
  {
    "id": "037",
    "number": 37,
    "name": "Ferrostryke",
    "types": [
      "Aço",
      "Lutador"
    ],
    "stats": {
      "hp": 87,
      "atk": 51,
      "def": 65,
      "spAtk": 84,
      "spDef": 52,
      "spd": 41
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Aço/Lutador.",
    "lore": {
      "title": "Cavaleiro Blindado",
      "description": "Ferrostryke é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Aço.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/037.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Garra de Metal",
        "type": "Aço",
        "category": "Físico",
        "power": 50,
        "accuracy": 95,
        "pp": 35,
        "description": "Ataca com garras duras como tungstênio, podendo aumentar seu ataque."
      },
      {
        "name": "Cabeçada Férrea",
        "type": "Aço",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe com crânio blindado de aço, desestabilizando o oponente."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "038",
    "number": 38,
    "name": "Verdantor",
    "types": [
      "Planta",
      "Terra"
    ],
    "stats": {
      "hp": 88,
      "atk": 54,
      "def": 70,
      "spAtk": 91,
      "spDef": 63,
      "spd": 54
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Terra.",
    "lore": {
      "title": "Raiz Milenar",
      "description": "Verdantor é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/038.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "039",
    "number": 39,
    "name": "Infernodon",
    "types": [
      "Fogo",
      "Pedra"
    ],
    "stats": {
      "hp": 89,
      "atk": 57,
      "def": 75,
      "spAtk": 98,
      "spDef": 74,
      "spd": 67
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fogo/Pedra.",
    "lore": {
      "title": "Monólito de Chamas",
      "description": "Infernodon é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fogo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/039.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Brasa Veloz",
        "type": "Fogo",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara fagulhas incandescentes que podem queimar o oponente."
      },
      {
        "name": "Lança-Chamas",
        "type": "Fogo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Uma torrente intensa de fogo ardente contra o alvo."
      },
      {
        "name": "Borda de Pedra",
        "type": "Pedra",
        "category": "Físico",
        "power": 100,
        "accuracy": 80,
        "pp": 5,
        "description": "Espeta o rival com estacas pontiagudas de granito."
      },
      {
        "name": "Gema do Poder",
        "type": "Pedra",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Dispara feixes de luz mística refletidos por gemas de Joia."
      }
    ]
  },
  {
    "id": "040",
    "number": 40,
    "name": "Corallion",
    "types": [
      "Água",
      "Pedra"
    ],
    "stats": {
      "hp": 90,
      "atk": 60,
      "def": 80,
      "spAtk": 50,
      "spDef": 85,
      "spd": 80
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Água/Pedra.",
    "lore": {
      "title": "Arrecife Flutuante",
      "description": "Corallion é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Água.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/040.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Pistola d'Água",
        "type": "Água",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara um jato pressurizado e cristalino."
      },
      {
        "name": "Hidrobomba",
        "type": "Água",
        "category": "Especial",
        "power": 110,
        "accuracy": 80,
        "pp": 5,
        "description": "Um canhão torrencial de água sob extrema pressão."
      },
      {
        "name": "Borda de Pedra",
        "type": "Pedra",
        "category": "Físico",
        "power": 100,
        "accuracy": 80,
        "pp": 5,
        "description": "Espeta o rival com estacas pontiagudas de granito."
      },
      {
        "name": "Gema do Poder",
        "type": "Pedra",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Dispara feixes de luz mística refletidos por gemas de Joia."
      }
    ]
  },
  {
    "id": "041",
    "number": 41,
    "name": "Electrowolf",
    "types": [
      "Elétrico",
      "Noturno"
    ],
    "stats": {
      "hp": 91,
      "atk": 63,
      "def": 85,
      "spAtk": 57,
      "spDef": 46,
      "spd": 93
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Elétrico/Noturno.",
    "lore": {
      "title": "Predador Estático",
      "description": "Electrowolf é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Elétrico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/041.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Choque do Trovão",
        "type": "Elétrico",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Descarrega eletricidade estática que pode paralisar o adversário."
      },
      {
        "name": "Raio Relâmpago",
        "type": "Elétrico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Um relâmpago de alta voltagem atinge diretamente o oponente."
      },
      {
        "name": "Garra Noturna",
        "type": "Noturno",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Desfere um arranhão sorrateiro de grande chance crítica."
      },
      {
        "name": "Emboscada Fatal",
        "type": "Noturno",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 5,
        "description": "Ataca pelas costas se o rival estiver preparando um movimento."
      }
    ]
  },
  {
    "id": "042",
    "number": 42,
    "name": "Terramite",
    "types": [
      "Inseto",
      "Terra"
    ],
    "stats": {
      "hp": 92,
      "atk": 66,
      "def": 90,
      "spAtk": 64,
      "spDef": 57,
      "spd": 46
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Inseto/Terra.",
    "lore": {
      "title": "Perfurador das Galerias",
      "description": "Terramite é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Inseto.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/042.png",
    "habitats": [
      "floresta-sombria",
      "cidade-fazenda"
    ],
    "moves": [
      {
        "name": "Fio de Seda",
        "type": "Inseto",
        "category": "Suporte",
        "accuracy": 95,
        "pp": 40,
        "description": "Lança teia viscosa que reduz bastante a velocidade inimiga."
      },
      {
        "name": "Tesoura X",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Cruza garras e foices afiadas cortando em padrão cruzado."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "043",
    "number": 43,
    "name": "Basaltor",
    "types": [
      "Pedra",
      "Fogo"
    ],
    "stats": {
      "hp": 93,
      "atk": 69,
      "def": 95,
      "spAtk": 71,
      "spDef": 68,
      "spd": 59
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Pedra/Fogo.",
    "lore": {
      "title": "Escudo Vulcânico",
      "description": "Basaltor é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Pedra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/043.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Lança-Rochas",
        "type": "Pedra",
        "category": "Físico",
        "power": 50,
        "accuracy": 90,
        "pp": 15,
        "description": "Arremessa fragmentos afiados de rocha contra o alvo."
      },
      {
        "name": "Deslizamento de Pedras",
        "type": "Pedra",
        "category": "Físico",
        "power": 75,
        "accuracy": 90,
        "pp": 10,
        "description": "Faz rochedos caírem sobre o oponente, podendo fazê-lo hesitar."
      },
      {
        "name": "Roda de Fogo",
        "type": "Fogo",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "O usuário se envolve em chamas e investe em rotação."
      },
      {
        "name": "Explosão de Fogo",
        "type": "Fogo",
        "category": "Especial",
        "power": 110,
        "accuracy": 85,
        "pp": 5,
        "description": "Uma explosão colossal em formato de kanji incandescente."
      }
    ]
  },
  {
    "id": "044",
    "number": 44,
    "name": "Stormbeak",
    "types": [
      "Voador",
      "Elétrico"
    ],
    "stats": {
      "hp": 94,
      "atk": 72,
      "def": 45,
      "spAtk": 78,
      "spDef": 79,
      "spd": 72
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Voador/Elétrico.",
    "lore": {
      "title": "Gavião dos Trovões",
      "description": "Stormbeak é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Voador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/044.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Ataque de Asa",
        "type": "Voador",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 35,
        "description": "Golpeia o rival com asas robustas abertas."
      },
      {
        "name": "Talho Aéreo",
        "type": "Voador",
        "category": "Especial",
        "power": 75,
        "accuracy": 95,
        "pp": 15,
        "description": "Lâminas de ar comprimido que podem atordoar o rival."
      },
      {
        "name": "Trovoada Ancestral",
        "type": "Elétrico",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Descarga celestial estrondosa que cai dos céus."
      },
      {
        "name": "Faísca Veloz",
        "type": "Elétrico",
        "category": "Físico",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Investida eletrizada em altíssima velocidade."
      }
    ]
  },
  {
    "id": "045",
    "number": 45,
    "name": "Insectron",
    "types": [
      "Inseto",
      "Aço"
    ],
    "stats": {
      "hp": 50,
      "atk": 75,
      "def": 50,
      "spAtk": 85,
      "spDef": 90,
      "spd": 85
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Inseto/Aço.",
    "lore": {
      "title": "Besouro Couraçado",
      "description": "Insectron é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Inseto.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/045.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Fio de Seda",
        "type": "Inseto",
        "category": "Suporte",
        "accuracy": 95,
        "pp": 40,
        "description": "Lança teia viscosa que reduz bastante a velocidade inimiga."
      },
      {
        "name": "Tesoura X",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Cruza garras e foices afiadas cortando em padrão cruzado."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "046",
    "number": 46,
    "name": "Faebound",
    "types": [
      "Fada",
      "Planta"
    ],
    "stats": {
      "hp": 51,
      "atk": 78,
      "def": 55,
      "spAtk": 92,
      "spDef": 51,
      "spd": 98
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fada/Planta.",
    "lore": {
      "title": "Brotinho Encantado",
      "description": "Faebound é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fada.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/046.png",
    "habitats": [
      "cidade-fazenda",
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Vento de Fadas",
        "type": "Fada",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Sopra uma brisa mágica repleta de faíscas cintilantes."
      },
      {
        "name": "Clarão Mágico",
        "type": "Fada",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Irradia um clarão potente e deslumbrante de energia feérica."
      },
      {
        "name": "Raio Solar",
        "type": "Planta",
        "category": "Especial",
        "power": 120,
        "accuracy": 100,
        "pp": 10,
        "description": "Acumula luz solar em um feixe devastador de energia vegetal."
      },
      {
        "name": "Pó de Sono",
        "type": "Planta",
        "category": "Suporte",
        "accuracy": 75,
        "pp": 15,
        "description": "Espalha esporos soníferos que adormecem o alvo."
      }
    ]
  },
  {
    "id": "047",
    "number": 47,
    "name": "Duskwalker",
    "types": [
      "Noturno",
      "Fantasma"
    ],
    "stats": {
      "hp": 52,
      "atk": 81,
      "def": 60,
      "spAtk": 99,
      "spDef": 62,
      "spd": 51
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Noturno/Fantasma.",
    "lore": {
      "title": "Andarilho do Crepúsculo",
      "description": "Duskwalker é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Noturno.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/047.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Mordida Sombria",
        "type": "Noturno",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "Presas imbuídas de trevas que podem intimidar o oponente."
      },
      {
        "name": "Pulso Sombrio",
        "type": "Noturno",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Libera uma onda de pensamentos terríveis e energia obscura."
      },
      {
        "name": "Garra Sombria",
        "type": "Fantasma",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Arranca a energia vital do adversário com garras espectrais."
      },
      {
        "name": "Fogo Fátuo",
        "type": "Fantasma",
        "category": "Suporte",
        "accuracy": 85,
        "pp": 15,
        "description": "Lança chamas azuladas sobrenaturais que queimam o alvo."
      }
    ]
  },
  {
    "id": "048",
    "number": 48,
    "name": "Wyrmling",
    "types": [
      "Dragão",
      "Terra"
    ],
    "stats": {
      "hp": 53,
      "atk": 84,
      "def": 65,
      "spAtk": 51,
      "spDef": 73,
      "spd": 64
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Dragão/Terra.",
    "lore": {
      "title": "Serpente da Rocha",
      "description": "Wyrmling é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Dragão.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/048.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Fôlego do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 60,
        "accuracy": 100,
        "pp": 20,
        "description": "Expele um bafo místico ardente que pode paralisar o oponente."
      },
      {
        "name": "Garra de Dragão",
        "type": "Dragão",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Rasga o adversário com garras afiadas como diamantes dracônicos."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "049",
    "number": 49,
    "name": "Strikeron",
    "types": [
      "Lutador",
      "Elétrico"
    ],
    "stats": {
      "hp": 54,
      "atk": 87,
      "def": 70,
      "spAtk": 58,
      "spDef": 84,
      "spd": 77
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Lutador/Elétrico.",
    "lore": {
      "title": "Punho do Relâmpago",
      "description": "Strikeron é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Lutador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/049.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Golpe de Karatê",
        "type": "Lutador",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Desfere um corte marcial rápido com a lâmina da mão."
      },
      {
        "name": "Soco Focado",
        "type": "Lutador",
        "category": "Físico",
        "power": 150,
        "accuracy": 100,
        "pp": 20,
        "description": "Concentra todo o foco mental para um impacto devastador."
      },
      {
        "name": "Trovoada Ancestral",
        "type": "Elétrico",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Descarga celestial estrondosa que cai dos céus."
      },
      {
        "name": "Faísca Veloz",
        "type": "Elétrico",
        "category": "Físico",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Investida eletrizada em altíssima velocidade."
      }
    ]
  },
  {
    "id": "050",
    "number": 50,
    "name": "Hauntling",
    "types": [
      "Fantasma",
      "Venenoso"
    ],
    "stats": {
      "hp": 55,
      "atk": 90,
      "def": 75,
      "spAtk": 65,
      "spDef": 45,
      "spd": 90
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fantasma/Venenoso.",
    "lore": {
      "title": "Fumaça Sinistra",
      "description": "Hauntling é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fantasma.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/050.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Espectral",
        "type": "Fantasma",
        "category": "Especial",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Dispara uma emanação de almas e espectros antigos de Joia."
      },
      {
        "name": "Bola Sombria",
        "type": "Fantasma",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Arremessa uma massa de matéria ectoplasmática no adversário."
      },
      {
        "name": "Cauda Venenosa",
        "type": "Venenoso",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Golpe de cauda com alta probabilidade de envenenamento e crítico."
      },
      {
        "name": "Tóxico Mortal",
        "type": "Venenoso",
        "category": "Suporte",
        "accuracy": 90,
        "pp": 10,
        "description": "Inocula um veneno agravante cujo dano dobra a cada turno."
      }
    ]
  },
  {
    "id": "051",
    "number": 51,
    "name": "Frostfang",
    "types": [
      "Gelo",
      "Lutador"
    ],
    "stats": {
      "hp": 56,
      "atk": 93,
      "def": 80,
      "spAtk": 72,
      "spDef": 56,
      "spd": 43
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Gelo/Lutador.",
    "lore": {
      "title": "Presa das Neves",
      "description": "Frostfang é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Gelo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/051.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Caco de Gelo",
        "type": "Gelo",
        "category": "Físico",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Lança fragmentos afiados de gelo com prioridade máxima."
      },
      {
        "name": "Raio Congelante",
        "type": "Gelo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Um feixe térmico sub-zero capaz de congelar o oponente."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "052",
    "number": 52,
    "name": "Venomclaw",
    "types": [
      "Venenoso",
      "Noturno"
    ],
    "stats": {
      "hp": 57,
      "atk": 96,
      "def": 85,
      "spAtk": 79,
      "spDef": 67,
      "spd": 56
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Venenoso/Noturno.",
    "lore": {
      "title": "Garra Toxigênica",
      "description": "Venomclaw é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Venenoso.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/052.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Ferrão Tóxico",
        "type": "Venenoso",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Espeta o alvo injetando toxinas paralisantes imediatas."
      },
      {
        "name": "Bomba de Lodo",
        "type": "Venenoso",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Arremessa lodo púrpura cáustico que intoxica o rival."
      },
      {
        "name": "Garra Noturna",
        "type": "Noturno",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Desfere um arranhão sorrateiro de grande chance crítica."
      },
      {
        "name": "Emboscada Fatal",
        "type": "Noturno",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 5,
        "description": "Ataca pelas costas se o rival estiver preparando um movimento."
      }
    ]
  },
  {
    "id": "053",
    "number": 53,
    "name": "Mindweaver",
    "types": [
      "Psíquico",
      "Inseto"
    ],
    "stats": {
      "hp": 58,
      "atk": 99,
      "def": 90,
      "spAtk": 86,
      "spDef": 78,
      "spd": 69
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Psíquico/Inseto.",
    "lore": {
      "title": "Aracnídeo Telepata",
      "description": "Mindweaver é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Psíquico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/053.png",
    "habitats": [
      "floresta-sombria",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Mental",
        "type": "Psíquico",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Projeta ondas de força psíquica focalizadas na mente adversária."
      },
      {
        "name": "Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Manipula o oponente com telecinese violenta e arremesso sísmico."
      },
      {
        "name": "Zumbido de Inseto",
        "type": "Inseto",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Vibrações ultra-sônicas ensurdecedoras que penetram defesas."
      },
      {
        "name": "Ataque Sanguessuga",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Drena a vitalidade do alvo recuperando metade do dano infligido."
      }
    ]
  },
  {
    "id": "054",
    "number": 54,
    "name": "Steelscale",
    "types": [
      "Aço",
      "Dragão"
    ],
    "stats": {
      "hp": 59,
      "atk": 102,
      "def": 95,
      "spAtk": 93,
      "spDef": 89,
      "spd": 82
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Aço/Dragão.",
    "lore": {
      "title": "Serpe Encouraçada",
      "description": "Steelscale é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Aço.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/054.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Garra de Metal",
        "type": "Aço",
        "category": "Físico",
        "power": 50,
        "accuracy": 95,
        "pp": 35,
        "description": "Ataca com garras duras como tungstênio, podendo aumentar seu ataque."
      },
      {
        "name": "Cabeçada Férrea",
        "type": "Aço",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe com crânio blindado de aço, desestabilizando o oponente."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "055",
    "number": 55,
    "name": "Mossback",
    "types": [
      "Planta",
      "Pedra"
    ],
    "stats": {
      "hp": 60,
      "atk": 50,
      "def": 45,
      "spAtk": 45,
      "spDef": 50,
      "spd": 95
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Pedra.",
    "lore": {
      "title": "Casco Musgoso",
      "description": "Mossback é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/055.png",
    "habitats": [
      "floresta-sombria",
      "cidade-fazenda"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Borda de Pedra",
        "type": "Pedra",
        "category": "Físico",
        "power": 100,
        "accuracy": 80,
        "pp": 5,
        "description": "Espeta o rival com estacas pontiagudas de granito."
      },
      {
        "name": "Gema do Poder",
        "type": "Pedra",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Dispara feixes de luz mística refletidos por gemas de Joia."
      }
    ]
  },
  {
    "id": "056",
    "number": 56,
    "name": "Blazewing",
    "types": [
      "Fogo",
      "Voador"
    ],
    "stats": {
      "hp": 61,
      "atk": 53,
      "def": 50,
      "spAtk": 52,
      "spDef": 61,
      "spd": 48
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fogo/Voador.",
    "lore": {
      "title": "Asas da Aurora",
      "description": "Blazewing é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fogo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/056.png",
    "habitats": [
      "ilha-caldeira",
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Brasa Veloz",
        "type": "Fogo",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara fagulhas incandescentes que podem queimar o oponente."
      },
      {
        "name": "Lança-Chamas",
        "type": "Fogo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Uma torrente intensa de fogo ardente contra o alvo."
      },
      {
        "name": "Furacão Celeste",
        "type": "Voador",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Um vendaval impetuoso capaz de arremessar o oponente aos ares."
      },
      {
        "name": "Pássaro Bravo",
        "type": "Voador",
        "category": "Físico",
        "power": 120,
        "accuracy": 100,
        "pp": 15,
        "description": "Investida aérea suicida com as asas dobradas a extrema velocidade."
      }
    ]
  },
  {
    "id": "057",
    "number": 57,
    "name": "Tidecaller",
    "types": [
      "Água",
      "Psíquico"
    ],
    "stats": {
      "hp": 62,
      "atk": 56,
      "def": 55,
      "spAtk": 59,
      "spDef": 72,
      "spd": 61
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Água/Psíquico.",
    "lore": {
      "title": "Oráculo das Marés",
      "description": "Tidecaller é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Água.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/057.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Pistola d'Água",
        "type": "Água",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara um jato pressurizado e cristalino."
      },
      {
        "name": "Hidrobomba",
        "type": "Água",
        "category": "Especial",
        "power": 110,
        "accuracy": 80,
        "pp": 5,
        "description": "Um canhão torrencial de água sob extrema pressão."
      },
      {
        "name": "Choque Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Materializa ondas psíquicas que causam dano físico à vítima."
      },
      {
        "name": "Barreira de Luz",
        "type": "Psíquico",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 30,
        "description": "Ergue um escudo prismático que amortece ataques especiais por turnos."
      }
    ]
  },
  {
    "id": "058",
    "number": 58,
    "name": "Sparklynx",
    "types": [
      "Elétrico",
      "Fada"
    ],
    "stats": {
      "hp": 63,
      "atk": 59,
      "def": 60,
      "spAtk": 66,
      "spDef": 83,
      "spd": 74
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Elétrico/Fada.",
    "lore": {
      "title": "Lince Estrelar",
      "description": "Sparklynx é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Elétrico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/058.png",
    "habitats": [
      "cidade-fazenda",
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Choque do Trovão",
        "type": "Elétrico",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Descarrega eletricidade estática que pode paralisar o adversário."
      },
      {
        "name": "Raio Relâmpago",
        "type": "Elétrico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Um relâmpago de alta voltagem atinge diretamente o oponente."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "059",
    "number": 59,
    "name": "Duneveil",
    "types": [
      "Terra",
      "Fantasma"
    ],
    "stats": {
      "hp": 64,
      "atk": 62,
      "def": 65,
      "spAtk": 73,
      "spDef": 94,
      "spd": 87
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Terra/Fantasma.",
    "lore": {
      "title": "Espírito das Dunas",
      "description": "Duneveil é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Terra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/059.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Tiro de Lama",
        "type": "Terra",
        "category": "Especial",
        "power": 55,
        "accuracy": 95,
        "pp": 15,
        "description": "Dispara lama espessa que reduz a mobilidade do rival."
      },
      {
        "name": "Terremoto",
        "type": "Terra",
        "category": "Físico",
        "power": 100,
        "accuracy": 100,
        "pp": 10,
        "description": "Provoca uma fratura sísmica devastadora que abala todo o terreno."
      },
      {
        "name": "Garra Sombria",
        "type": "Fantasma",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Arranca a energia vital do adversário com garras espectrais."
      },
      {
        "name": "Fogo Fátuo",
        "type": "Fantasma",
        "category": "Suporte",
        "accuracy": 85,
        "pp": 15,
        "description": "Lança chamas azuladas sobrenaturais que queimam o alvo."
      }
    ]
  },
  {
    "id": "060",
    "number": 60,
    "name": "Lithosaur",
    "types": [
      "Pedra",
      "Dragão"
    ],
    "stats": {
      "hp": 65,
      "atk": 65,
      "def": 70,
      "spAtk": 80,
      "spDef": 55,
      "spd": 40
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Pedra/Dragão.",
    "lore": {
      "title": "Réptil Pré-Histórico",
      "description": "Lithosaur é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Pedra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/060.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Lança-Rochas",
        "type": "Pedra",
        "category": "Físico",
        "power": 50,
        "accuracy": 90,
        "pp": 15,
        "description": "Arremessa fragmentos afiados de rocha contra o alvo."
      },
      {
        "name": "Deslizamento de Pedras",
        "type": "Pedra",
        "category": "Físico",
        "power": 75,
        "accuracy": 90,
        "pp": 10,
        "description": "Faz rochedos caírem sobre o oponente, podendo fazê-lo hesitar."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "061",
    "number": 61,
    "name": "Sylphid",
    "types": [
      "Voador",
      "Fada"
    ],
    "stats": {
      "hp": 66,
      "atk": 68,
      "def": 75,
      "spAtk": 87,
      "spDef": 66,
      "spd": 53
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Voador/Fada.",
    "lore": {
      "title": "Ninfa das Brisas",
      "description": "Sylphid é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Voador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/061.png",
    "habitats": [
      "cidade-fazenda"
    ],
    "moves": [
      {
        "name": "Ataque de Asa",
        "type": "Voador",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 35,
        "description": "Golpeia o rival com asas robustas abertas."
      },
      {
        "name": "Talho Aéreo",
        "type": "Voador",
        "category": "Especial",
        "power": 75,
        "accuracy": 95,
        "pp": 15,
        "description": "Lâminas de ar comprimido que podem atordoar o rival."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "062",
    "number": 62,
    "name": "Scarabast",
    "types": [
      "Inseto",
      "Fogo"
    ],
    "stats": {
      "hp": 67,
      "atk": 71,
      "def": 80,
      "spAtk": 94,
      "spDef": 77,
      "spd": 66
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Inseto/Fogo.",
    "lore": {
      "title": "Escaravelho Solar",
      "description": "Scarabast é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Inseto.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/062.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Fio de Seda",
        "type": "Inseto",
        "category": "Suporte",
        "accuracy": 95,
        "pp": 40,
        "description": "Lança teia viscosa que reduz bastante a velocidade inimiga."
      },
      {
        "name": "Tesoura X",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Cruza garras e foices afiadas cortando em padrão cruzado."
      },
      {
        "name": "Roda de Fogo",
        "type": "Fogo",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "O usuário se envolve em chamas e investe em rotação."
      },
      {
        "name": "Explosão de Fogo",
        "type": "Fogo",
        "category": "Especial",
        "power": 110,
        "accuracy": 85,
        "pp": 5,
        "description": "Uma explosão colossal em formato de kanji incandescente."
      }
    ]
  },
  {
    "id": "063",
    "number": 63,
    "name": "Moonveil",
    "types": [
      "Fada",
      "Noturno"
    ],
    "stats": {
      "hp": 68,
      "atk": 74,
      "def": 85,
      "spAtk": 46,
      "spDef": 88,
      "spd": 79
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fada/Noturno.",
    "lore": {
      "title": "Manto do Luar",
      "description": "Moonveil é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fada.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/063.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Vento de Fadas",
        "type": "Fada",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Sopra uma brisa mágica repleta de faíscas cintilantes."
      },
      {
        "name": "Clarão Mágico",
        "type": "Fada",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Irradia um clarão potente e deslumbrante de energia feérica."
      },
      {
        "name": "Garra Noturna",
        "type": "Noturno",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Desfere um arranhão sorrateiro de grande chance crítica."
      },
      {
        "name": "Emboscada Fatal",
        "type": "Noturno",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 5,
        "description": "Ataca pelas costas se o rival estiver preparando um movimento."
      }
    ]
  },
  {
    "id": "064",
    "number": 64,
    "name": "Shadowstalker",
    "types": [
      "Noturno",
      "Lutador"
    ],
    "stats": {
      "hp": 69,
      "atk": 77,
      "def": 90,
      "spAtk": 53,
      "spDef": 49,
      "spd": 92
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Noturno/Lutador.",
    "lore": {
      "title": "Ninja das Brumas",
      "description": "Shadowstalker é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Noturno.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/064.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Mordida Sombria",
        "type": "Noturno",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "Presas imbuídas de trevas que podem intimidar o oponente."
      },
      {
        "name": "Pulso Sombrio",
        "type": "Noturno",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Libera uma onda de pensamentos terríveis e energia obscura."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "065",
    "number": 65,
    "name": "Leviathus",
    "types": [
      "Dragão",
      "Água"
    ],
    "stats": {
      "hp": 70,
      "atk": 80,
      "def": 95,
      "spAtk": 60,
      "spDef": 60,
      "spd": 45
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Dragão/Água.",
    "lore": {
      "title": "Colosso dos Oceanos",
      "description": "Leviathus é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Dragão.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/065.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Fôlego do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 60,
        "accuracy": 100,
        "pp": 20,
        "description": "Expele um bafo místico ardente que pode paralisar o oponente."
      },
      {
        "name": "Garra de Dragão",
        "type": "Dragão",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Rasga o adversário com garras afiadas como diamantes dracônicos."
      },
      {
        "name": "Cascata Cortante",
        "type": "Água",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe violentamente com força capaz de subir cachoeiras."
      },
      {
        "name": "Jato de Bolhas",
        "type": "Água",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Lança esferas d'água que diminuem a velocidade inimiga."
      }
    ]
  },
  {
    "id": "066",
    "number": 66,
    "name": "Brawlor",
    "types": [
      "Lutador",
      "Terra"
    ],
    "stats": {
      "hp": 71,
      "atk": 83,
      "def": 45,
      "spAtk": 67,
      "spDef": 71,
      "spd": 58
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Lutador/Terra.",
    "lore": {
      "title": "Pugilista da Terra",
      "description": "Brawlor é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Lutador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/066.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Golpe de Karatê",
        "type": "Lutador",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Desfere um corte marcial rápido com a lâmina da mão."
      },
      {
        "name": "Soco Focado",
        "type": "Lutador",
        "category": "Físico",
        "power": 150,
        "accuracy": 100,
        "pp": 20,
        "description": "Concentra todo o foco mental para um impacto devastador."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "067",
    "number": 67,
    "name": "Gargalith",
    "types": [
      "Pedra",
      "Voador"
    ],
    "stats": {
      "hp": 72,
      "atk": 86,
      "def": 50,
      "spAtk": 74,
      "spDef": 82,
      "spd": 71
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Pedra/Voador.",
    "lore": {
      "title": "Gárgula Sentinela",
      "description": "Gargalith é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Pedra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/67.png",
    "habitats": [
      "vale-dos-dragoes",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Lança-Rochas",
        "type": "Pedra",
        "category": "Físico",
        "power": 50,
        "accuracy": 90,
        "pp": 15,
        "description": "Arremessa fragmentos afiados de rocha contra o alvo."
      },
      {
        "name": "Deslizamento de Pedras",
        "type": "Pedra",
        "category": "Físico",
        "power": 75,
        "accuracy": 90,
        "pp": 10,
        "description": "Faz rochedos caírem sobre o oponente, podendo fazê-lo hesitar."
      },
      {
        "name": "Furacão Celeste",
        "type": "Voador",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Um vendaval impetuoso capaz de arremessar o oponente aos ares."
      },
      {
        "name": "Pássaro Bravo",
        "type": "Voador",
        "category": "Físico",
        "power": 120,
        "accuracy": 100,
        "pp": 15,
        "description": "Investida aérea suicida com as asas dobradas a extrema velocidade."
      }
    ]
  },
  {
    "id": "068",
    "number": 68,
    "name": "Glacior",
    "types": [
      "Gelo",
      "Aço"
    ],
    "stats": {
      "hp": 73,
      "atk": 89,
      "def": 55,
      "spAtk": 81,
      "spDef": 93,
      "spd": 84
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Gelo/Aço.",
    "lore": {
      "title": "Titã da Geada",
      "description": "Glacior é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Gelo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/068.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Caco de Gelo",
        "type": "Gelo",
        "category": "Físico",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Lança fragmentos afiados de gelo com prioridade máxima."
      },
      {
        "name": "Raio Congelante",
        "type": "Gelo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Um feixe térmico sub-zero capaz de congelar o oponente."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "069",
    "number": 69,
    "name": "Toxarach",
    "types": [
      "Venenoso",
      "Inseto"
    ],
    "stats": {
      "hp": 74,
      "atk": 92,
      "def": 60,
      "spAtk": 88,
      "spDef": 54,
      "spd": 97
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Venenoso/Inseto.",
    "lore": {
      "title": "Aranha Peçonhenta",
      "description": "Toxarach é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Venenoso.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/069.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Ferrão Tóxico",
        "type": "Venenoso",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Espeta o alvo injetando toxinas paralisantes imediatas."
      },
      {
        "name": "Bomba de Lodo",
        "type": "Venenoso",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Arremessa lodo púrpura cáustico que intoxica o rival."
      },
      {
        "name": "Zumbido de Inseto",
        "type": "Inseto",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Vibrações ultra-sônicas ensurdecedoras que penetram defesas."
      },
      {
        "name": "Ataque Sanguessuga",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Drena a vitalidade do alvo recuperando metade do dano infligido."
      }
    ]
  },
  {
    "id": "070F",
    "number": 70,
    "name": "Floralis (Fêmea)",
    "types": [
      "Planta",
      "Fada"
    ],
    "stats": {
      "hp": 75,
      "atk": 95,
      "def": 65,
      "spAtk": 95,
      "spDef": 65,
      "spd": 50
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Fada.",
    "lore": {
      "title": "Dama da Primavera",
      "description": "Floralis (Fêmea) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/070F.png",
    "habitats": [
      "cidade-fazenda",
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "070M",
    "number": 70,
    "name": "Floralis (Macho)",
    "types": [
      "Planta",
      "Lutador"
    ],
    "stats": {
      "hp": 75,
      "atk": 95,
      "def": 65,
      "spAtk": 95,
      "spDef": 65,
      "spd": 50
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Lutador.",
    "lore": {
      "title": "Guardião do Bosque",
      "description": "Floralis (Macho) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/070M.png",
    "habitats": [
      "cidade-fazenda",
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "071F",
    "number": 71,
    "name": "Sirena (Fêmea)",
    "types": [
      "Água",
      "Fada"
    ],
    "stats": {
      "hp": 76,
      "atk": 98,
      "def": 70,
      "spAtk": 47,
      "spDef": 76,
      "spd": 63
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Água/Fada.",
    "lore": {
      "title": "Canto das Águas Doces",
      "description": "Sirena (Fêmea) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Água.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/071F.png",
    "habitats": [
      "cidade-fazenda",
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Pistola d'Água",
        "type": "Água",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara um jato pressurizado e cristalino."
      },
      {
        "name": "Hidrobomba",
        "type": "Água",
        "category": "Especial",
        "power": 110,
        "accuracy": 80,
        "pp": 5,
        "description": "Um canhão torrencial de água sob extrema pressão."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "071M",
    "number": 71,
    "name": "Sirena (Macho)",
    "types": [
      "Água",
      "Lutador"
    ],
    "stats": {
      "hp": 76,
      "atk": 98,
      "def": 70,
      "spAtk": 47,
      "spDef": 76,
      "spd": 63
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Água/Lutador.",
    "lore": {
      "title": "Tridente Marinho",
      "description": "Sirena (Macho) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Água.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/071M.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Pistola d'Água",
        "type": "Água",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara um jato pressurizado e cristalino."
      },
      {
        "name": "Hidrobomba",
        "type": "Água",
        "category": "Especial",
        "power": 110,
        "accuracy": 80,
        "pp": 5,
        "description": "Um canhão torrencial de água sob extrema pressão."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "072",
    "number": 72,
    "name": "Psymorph",
    "types": [
      "Psíquico",
      "Fantasma"
    ],
    "stats": {
      "hp": 77,
      "atk": 101,
      "def": 75,
      "spAtk": 54,
      "spDef": 87,
      "spd": 76
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Psíquico/Fantasma.",
    "lore": {
      "title": "Entidade Mental",
      "description": "Psymorph é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Psíquico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/072.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Mental",
        "type": "Psíquico",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Projeta ondas de força psíquica focalizadas na mente adversária."
      },
      {
        "name": "Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Manipula o oponente com telecinese violenta e arremesso sísmico."
      },
      {
        "name": "Garra Sombria",
        "type": "Fantasma",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Arranca a energia vital do adversário com garras espectrais."
      },
      {
        "name": "Fogo Fátuo",
        "type": "Fantasma",
        "category": "Suporte",
        "accuracy": 85,
        "pp": 15,
        "description": "Lança chamas azuladas sobrenaturais que queimam o alvo."
      }
    ]
  },
  {
    "id": "073",
    "number": 73,
    "name": "Aegishorn",
    "types": [
      "Aço",
      "Pedra"
    ],
    "stats": {
      "hp": 78,
      "atk": 104,
      "def": 80,
      "spAtk": 61,
      "spDef": 48,
      "spd": 89
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Aço/Pedra.",
    "lore": {
      "title": "Chifre Inquebrável",
      "description": "Aegishorn é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Aço.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/073.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Garra de Metal",
        "type": "Aço",
        "category": "Físico",
        "power": 50,
        "accuracy": 95,
        "pp": 35,
        "description": "Ataca com garras duras como tungstênio, podendo aumentar seu ataque."
      },
      {
        "name": "Cabeçada Férrea",
        "type": "Aço",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe com crânio blindado de aço, desestabilizando o oponente."
      },
      {
        "name": "Borda de Pedra",
        "type": "Pedra",
        "category": "Físico",
        "power": 100,
        "accuracy": 80,
        "pp": 5,
        "description": "Espeta o rival com estacas pontiagudas de granito."
      },
      {
        "name": "Gema do Poder",
        "type": "Pedra",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Dispara feixes de luz mística refletidos por gemas de Joia."
      }
    ]
  },
  {
    "id": "074",
    "number": 74,
    "name": "Thornviper",
    "types": [
      "Planta",
      "Venenoso"
    ],
    "stats": {
      "hp": 79,
      "atk": 52,
      "def": 85,
      "spAtk": 68,
      "spDef": 59,
      "spd": 42
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Venenoso.",
    "lore": {
      "title": "Serpente dos Espinhos",
      "description": "Thornviper é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/074.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Cauda Venenosa",
        "type": "Venenoso",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Golpe de cauda com alta probabilidade de envenenamento e crítico."
      },
      {
        "name": "Tóxico Mortal",
        "type": "Venenoso",
        "category": "Suporte",
        "accuracy": 90,
        "pp": 10,
        "description": "Inocula um veneno agravante cujo dano dobra a cada turno."
      }
    ]
  },
  {
    "id": "075",
    "number": 75,
    "name": "Solarion",
    "types": [
      "Fogo",
      "Psíquico"
    ],
    "stats": {
      "hp": 80,
      "atk": 55,
      "def": 90,
      "spAtk": 75,
      "spDef": 70,
      "spd": 55
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fogo/Psíquico.",
    "lore": {
      "title": "Leão Astrológico",
      "description": "Solarion é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fogo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/075.png",
    "habitats": [
      "ilha-caldeira",
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Brasa Veloz",
        "type": "Fogo",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara fagulhas incandescentes que podem queimar o oponente."
      },
      {
        "name": "Lança-Chamas",
        "type": "Fogo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Uma torrente intensa de fogo ardente contra o alvo."
      },
      {
        "name": "Choque Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Materializa ondas psíquicas que causam dano físico à vítima."
      },
      {
        "name": "Barreira de Luz",
        "type": "Psíquico",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 30,
        "description": "Ergue um escudo prismático que amortece ataques especiais por turnos."
      }
    ]
  },
  {
    "id": "076",
    "number": 76,
    "name": "Abysso",
    "types": [
      "Água",
      "Noturno"
    ],
    "stats": {
      "hp": 81,
      "atk": 58,
      "def": 95,
      "spAtk": 82,
      "spDef": 81,
      "spd": 68
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Água/Noturno.",
    "lore": {
      "title": "Pescador das Trevas",
      "description": "Abysso é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Água.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/076.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Pistola d'Água",
        "type": "Água",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara um jato pressurizado e cristalino."
      },
      {
        "name": "Hidrobomba",
        "type": "Água",
        "category": "Especial",
        "power": 110,
        "accuracy": 80,
        "pp": 5,
        "description": "Um canhão torrencial de água sob extrema pressão."
      },
      {
        "name": "Garra Noturna",
        "type": "Noturno",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Desfere um arranhão sorrateiro de grande chance crítica."
      },
      {
        "name": "Emboscada Fatal",
        "type": "Noturno",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 5,
        "description": "Ataca pelas costas se o rival estiver preparando um movimento."
      }
    ]
  },
  {
    "id": "077",
    "number": 77,
    "name": "Thunderkeg",
    "types": [
      "Elétrico",
      "Pedra"
    ],
    "stats": {
      "hp": 82,
      "atk": 61,
      "def": 45,
      "spAtk": 89,
      "spDef": 92,
      "spd": 81
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Elétrico/Pedra.",
    "lore": {
      "title": "Bateria Mineral",
      "description": "Thunderkeg é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Elétrico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/077.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Choque do Trovão",
        "type": "Elétrico",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Descarrega eletricidade estática que pode paralisar o adversário."
      },
      {
        "name": "Raio Relâmpago",
        "type": "Elétrico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Um relâmpago de alta voltagem atinge diretamente o oponente."
      },
      {
        "name": "Borda de Pedra",
        "type": "Pedra",
        "category": "Físico",
        "power": 100,
        "accuracy": 80,
        "pp": 5,
        "description": "Espeta o rival com estacas pontiagudas de granito."
      },
      {
        "name": "Gema do Poder",
        "type": "Pedra",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Dispara feixes de luz mística refletidos por gemas de Joia."
      }
    ]
  },
  {
    "id": "078",
    "number": 78,
    "name": "Quakeling",
    "types": [
      "Terra",
      "Lutador"
    ],
    "stats": {
      "hp": 83,
      "atk": 64,
      "def": 50,
      "spAtk": 96,
      "spDef": 53,
      "spd": 94
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Terra/Lutador.",
    "lore": {
      "title": "Toupeira de Combate",
      "description": "Quakeling é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Terra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/078.png",
    "habitats": [
      "cidade-fazenda"
    ],
    "moves": [
      {
        "name": "Tiro de Lama",
        "type": "Terra",
        "category": "Especial",
        "power": 55,
        "accuracy": 95,
        "pp": 15,
        "description": "Dispara lama espessa que reduz a mobilidade do rival."
      },
      {
        "name": "Terremoto",
        "type": "Terra",
        "category": "Físico",
        "power": 100,
        "accuracy": 100,
        "pp": 10,
        "description": "Provoca uma fratura sísmica devastadora que abala todo o terreno."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "079",
    "number": 79,
    "name": "Onyxguard",
    "types": [
      "Pedra",
      "Fantasma"
    ],
    "stats": {
      "hp": 84,
      "atk": 67,
      "def": 55,
      "spAtk": 48,
      "spDef": 64,
      "spd": 47
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Pedra/Fantasma.",
    "lore": {
      "title": "Sentinela de Ônix",
      "description": "Onyxguard é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Pedra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/079.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Lança-Rochas",
        "type": "Pedra",
        "category": "Físico",
        "power": 50,
        "accuracy": 90,
        "pp": 15,
        "description": "Arremessa fragmentos afiados de rocha contra o alvo."
      },
      {
        "name": "Deslizamento de Pedras",
        "type": "Pedra",
        "category": "Físico",
        "power": 75,
        "accuracy": 90,
        "pp": 10,
        "description": "Faz rochedos caírem sobre o oponente, podendo fazê-lo hesitar."
      },
      {
        "name": "Garra Sombria",
        "type": "Fantasma",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Arranca a energia vital do adversário com garras espectrais."
      },
      {
        "name": "Fogo Fátuo",
        "type": "Fantasma",
        "category": "Suporte",
        "accuracy": 85,
        "pp": 15,
        "description": "Lança chamas azuladas sobrenaturais que queimam o alvo."
      }
    ]
  },
  {
    "id": "080",
    "number": 80,
    "name": "Zephyrix",
    "types": [
      "Voador",
      "Gelo"
    ],
    "stats": {
      "hp": 85,
      "atk": 70,
      "def": 60,
      "spAtk": 55,
      "spDef": 75,
      "spd": 60
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Voador/Gelo.",
    "lore": {
      "title": "Coruja das Neves",
      "description": "Zephyrix é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Voador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/080.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Ataque de Asa",
        "type": "Voador",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 35,
        "description": "Golpeia o rival com asas robustas abertas."
      },
      {
        "name": "Talho Aéreo",
        "type": "Voador",
        "category": "Especial",
        "power": 75,
        "accuracy": 95,
        "pp": 15,
        "description": "Lâminas de ar comprimido que podem atordoar o rival."
      },
      {
        "name": "Nevasca Ártica",
        "type": "Gelo",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 5,
        "description": "Uma tempestade de neve implacável que castiga todo o cenário."
      },
      {
        "name": "Soco Gélido",
        "type": "Gelo",
        "category": "Físico",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Impacto carregado com a frieza das geleiras ancestrais."
      }
    ]
  },
  {
    "id": "081",
    "number": 81,
    "name": "Myrmidon",
    "types": [
      "Inseto",
      "Lutador"
    ],
    "stats": {
      "hp": 86,
      "atk": 73,
      "def": 65,
      "spAtk": 62,
      "spDef": 86,
      "spd": 73
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Inseto/Lutador.",
    "lore": {
      "title": "Formiga Soldado",
      "description": "Myrmidon é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Inseto.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/081.png",
    "habitats": [
      "cidade-fazenda",
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Fio de Seda",
        "type": "Inseto",
        "category": "Suporte",
        "accuracy": 95,
        "pp": 40,
        "description": "Lança teia viscosa que reduz bastante a velocidade inimiga."
      },
      {
        "name": "Tesoura X",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Cruza garras e foices afiadas cortando em padrão cruzado."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "082",
    "number": 82,
    "name": "Glimmerwing",
    "types": [
      "Fada",
      "Voador"
    ],
    "stats": {
      "hp": 87,
      "atk": 76,
      "def": 70,
      "spAtk": 69,
      "spDef": 47,
      "spd": 86
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fada/Voador.",
    "lore": {
      "title": "Mariposa de Cristal",
      "description": "Glimmerwing é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fada.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/082.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Vento de Fadas",
        "type": "Fada",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Sopra uma brisa mágica repleta de faíscas cintilantes."
      },
      {
        "name": "Clarão Mágico",
        "type": "Fada",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Irradia um clarão potente e deslumbrante de energia feérica."
      },
      {
        "name": "Furacão Celeste",
        "type": "Voador",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Um vendaval impetuoso capaz de arremessar o oponente aos ares."
      },
      {
        "name": "Pássaro Bravo",
        "type": "Voador",
        "category": "Físico",
        "power": 120,
        "accuracy": 100,
        "pp": 15,
        "description": "Investida aérea suicida com as asas dobradas a extrema velocidade."
      }
    ]
  },
  {
    "id": "083",
    "number": 83,
    "name": "Nocturaptor",
    "types": [
      "Noturno",
      "Voador"
    ],
    "stats": {
      "hp": 88,
      "atk": 79,
      "def": 75,
      "spAtk": 76,
      "spDef": 58,
      "spd": 99
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Noturno/Voador.",
    "lore": {
      "title": "Garra da Meia-Noite",
      "description": "Nocturaptor é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Noturno.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/083.png",
    "habitats": [
      "vale-dos-dragoes",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Mordida Sombria",
        "type": "Noturno",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "Presas imbuídas de trevas que podem intimidar o oponente."
      },
      {
        "name": "Pulso Sombrio",
        "type": "Noturno",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Libera uma onda de pensamentos terríveis e energia obscura."
      },
      {
        "name": "Furacão Celeste",
        "type": "Voador",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Um vendaval impetuoso capaz de arremessar o oponente aos ares."
      },
      {
        "name": "Pássaro Bravo",
        "type": "Voador",
        "category": "Físico",
        "power": 120,
        "accuracy": 100,
        "pp": 15,
        "description": "Investida aérea suicida com as asas dobradas a extrema velocidade."
      }
    ]
  },
  {
    "id": "084",
    "number": 84,
    "name": "Ignissaur",
    "types": [
      "Dragão",
      "Fogo"
    ],
    "stats": {
      "hp": 89,
      "atk": 82,
      "def": 80,
      "spAtk": 83,
      "spDef": 69,
      "spd": 52
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Dragão/Fogo.",
    "lore": {
      "title": "Dinossauro de Fogo",
      "description": "Ignissaur é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Dragão.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/084.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Fôlego do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 60,
        "accuracy": 100,
        "pp": 20,
        "description": "Expele um bafo místico ardente que pode paralisar o oponente."
      },
      {
        "name": "Garra de Dragão",
        "type": "Dragão",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Rasga o adversário com garras afiadas como diamantes dracônicos."
      },
      {
        "name": "Roda de Fogo",
        "type": "Fogo",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "O usuário se envolve em chamas e investe em rotação."
      },
      {
        "name": "Explosão de Fogo",
        "type": "Fogo",
        "category": "Especial",
        "power": 110,
        "accuracy": 85,
        "pp": 5,
        "description": "Uma explosão colossal em formato de kanji incandescente."
      }
    ]
  },
  {
    "id": "085",
    "number": 85,
    "name": "Pyroclast",
    "types": [
      "Fogo",
      "Pedra"
    ],
    "stats": {
      "hp": 90,
      "atk": 85,
      "def": 85,
      "spAtk": 90,
      "spDef": 80,
      "spd": 65
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fogo/Pedra.",
    "lore": {
      "title": "Rocha Piroclástica",
      "description": "Pyroclast é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fogo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/85.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Brasa Veloz",
        "type": "Fogo",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara fagulhas incandescentes que podem queimar o oponente."
      },
      {
        "name": "Lança-Chamas",
        "type": "Fogo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Uma torrente intensa de fogo ardente contra o alvo."
      },
      {
        "name": "Borda de Pedra",
        "type": "Pedra",
        "category": "Físico",
        "power": 100,
        "accuracy": 80,
        "pp": 5,
        "description": "Espeta o rival com estacas pontiagudas de granito."
      },
      {
        "name": "Gema do Poder",
        "type": "Pedra",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Dispara feixes de luz mística refletidos por gemas de Joia."
      }
    ]
  },
  {
    "id": "086",
    "number": 86,
    "name": "Drakonir",
    "types": [
      "Dragão",
      "Aço"
    ],
    "stats": {
      "hp": 91,
      "atk": 88,
      "def": 90,
      "spAtk": 97,
      "spDef": 91,
      "spd": 78
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Dragão/Aço.",
    "lore": {
      "title": "Dragão Forjado",
      "description": "Drakonir é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Dragão.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/086.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Fôlego do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 60,
        "accuracy": 100,
        "pp": 20,
        "description": "Expele um bafo místico ardente que pode paralisar o oponente."
      },
      {
        "name": "Garra de Dragão",
        "type": "Dragão",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Rasga o adversário com garras afiadas como diamantes dracônicos."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "087",
    "number": 87,
    "name": "Crystalis",
    "types": [
      "Gelo",
      "Psíquico"
    ],
    "stats": {
      "hp": 92,
      "atk": 91,
      "def": 95,
      "spAtk": 49,
      "spDef": 52,
      "spd": 91
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Gelo/Psíquico.",
    "lore": {
      "title": "Prisma Eterno",
      "description": "Crystalis é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Gelo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/87.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Caco de Gelo",
        "type": "Gelo",
        "category": "Físico",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Lança fragmentos afiados de gelo com prioridade máxima."
      },
      {
        "name": "Raio Congelante",
        "type": "Gelo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Um feixe térmico sub-zero capaz de congelar o oponente."
      },
      {
        "name": "Choque Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Materializa ondas psíquicas que causam dano físico à vítima."
      },
      {
        "name": "Barreira de Luz",
        "type": "Psíquico",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 30,
        "description": "Ergue um escudo prismático que amortece ataques especiais por turnos."
      }
    ]
  },
  {
    "id": "088",
    "number": 88,
    "name": "Champior",
    "types": [
      "Lutador",
      "Aço"
    ],
    "stats": {
      "hp": 93,
      "atk": 94,
      "def": 45,
      "spAtk": 56,
      "spDef": 63,
      "spd": 44
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Lutador/Aço.",
    "lore": {
      "title": "Cinturão de Ouro",
      "description": "Champior é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Lutador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/088.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Golpe de Karatê",
        "type": "Lutador",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Desfere um corte marcial rápido com a lâmina da mão."
      },
      {
        "name": "Soco Focado",
        "type": "Lutador",
        "category": "Físico",
        "power": 150,
        "accuracy": 100,
        "pp": 20,
        "description": "Concentra todo o foco mental para um impacto devastador."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "089",
    "number": 89,
    "name": "Spectravoid",
    "types": [
      "Fantasma",
      "Noturno"
    ],
    "stats": {
      "hp": 94,
      "atk": 97,
      "def": 50,
      "spAtk": 63,
      "spDef": 74,
      "spd": 57
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fantasma/Noturno.",
    "lore": {
      "title": "Vácuo Ilusório",
      "description": "Spectravoid é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fantasma.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/089.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Espectral",
        "type": "Fantasma",
        "category": "Especial",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Dispara uma emanação de almas e espectros antigos de Joia."
      },
      {
        "name": "Bola Sombria",
        "type": "Fantasma",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Arremessa uma massa de matéria ectoplasmática no adversário."
      },
      {
        "name": "Garra Noturna",
        "type": "Noturno",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Desfere um arranhão sorrateiro de grande chance crítica."
      },
      {
        "name": "Emboscada Fatal",
        "type": "Noturno",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 5,
        "description": "Ataca pelas costas se o rival estiver preparando um movimento."
      }
    ]
  },
  {
    "id": "090",
    "number": 90,
    "name": "Cryobeast",
    "types": [
      "Gelo",
      "Terra"
    ],
    "stats": {
      "hp": 50,
      "atk": 100,
      "def": 55,
      "spAtk": 70,
      "spDef": 85,
      "spd": 70
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Gelo/Terra.",
    "lore": {
      "title": "Mastodonte Gelado",
      "description": "Cryobeast é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Gelo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/090.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Caco de Gelo",
        "type": "Gelo",
        "category": "Físico",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Lança fragmentos afiados de gelo com prioridade máxima."
      },
      {
        "name": "Raio Congelante",
        "type": "Gelo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Um feixe térmico sub-zero capaz de congelar o oponente."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "091",
    "number": 91,
    "name": "Corrosor",
    "types": [
      "Venenoso",
      "Aço"
    ],
    "stats": {
      "hp": 51,
      "atk": 103,
      "def": 60,
      "spAtk": 77,
      "spDef": 46,
      "spd": 83
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Venenoso/Aço.",
    "lore": {
      "title": "Ferrugem Tóxica",
      "description": "Corrosor é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Venenoso.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/091.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Ferrão Tóxico",
        "type": "Venenoso",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Espeta o alvo injetando toxinas paralisantes imediatas."
      },
      {
        "name": "Bomba de Lodo",
        "type": "Venenoso",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Arremessa lodo púrpura cáustico que intoxica o rival."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "092",
    "number": 92,
    "name": "Psyclaw",
    "types": [
      "Psíquico",
      "Lutador"
    ],
    "stats": {
      "hp": 52,
      "atk": 51,
      "def": 65,
      "spAtk": 84,
      "spDef": 57,
      "spd": 96
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Psíquico/Lutador.",
    "lore": {
      "title": "Garra Telecinética",
      "description": "Psyclaw é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Psíquico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/092.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Mental",
        "type": "Psíquico",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Projeta ondas de força psíquica focalizadas na mente adversária."
      },
      {
        "name": "Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Manipula o oponente com telecinese violenta e arremesso sísmico."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "093",
    "number": 93,
    "name": "Titanium",
    "types": [
      "Aço",
      "Terra"
    ],
    "stats": {
      "hp": 53,
      "atk": 54,
      "def": 70,
      "spAtk": 91,
      "spDef": 68,
      "spd": 49
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Aço/Terra.",
    "lore": {
      "title": "Muralha de Platina",
      "description": "Titanium é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Aço.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/093.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Garra de Metal",
        "type": "Aço",
        "category": "Físico",
        "power": 50,
        "accuracy": 95,
        "pp": 35,
        "description": "Ataca com garras duras como tungstênio, podendo aumentar seu ataque."
      },
      {
        "name": "Cabeçada Férrea",
        "type": "Aço",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe com crânio blindado de aço, desestabilizando o oponente."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "094",
    "number": 94,
    "name": "Bramblehide",
    "types": [
      "Planta",
      "Lutador"
    ],
    "stats": {
      "hp": 54,
      "atk": 57,
      "def": 75,
      "spAtk": 98,
      "spDef": 79,
      "spd": 62
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Lutador.",
    "lore": {
      "title": "Tronco Blindado",
      "description": "Bramblehide é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/094.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "095",
    "number": 95,
    "name": "Magmadillo",
    "types": [
      "Fogo",
      "Terra"
    ],
    "stats": {
      "hp": 55,
      "atk": 60,
      "def": 80,
      "spAtk": 50,
      "spDef": 90,
      "spd": 75
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fogo/Terra.",
    "lore": {
      "title": "Tatu de Basalto",
      "description": "Magmadillo é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fogo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/095.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Brasa Veloz",
        "type": "Fogo",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara fagulhas incandescentes que podem queimar o oponente."
      },
      {
        "name": "Lança-Chamas",
        "type": "Fogo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Uma torrente intensa de fogo ardente contra o alvo."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "096",
    "number": 96,
    "name": "Hydrosiren",
    "types": [
      "Água",
      "Psíquico"
    ],
    "stats": {
      "hp": 56,
      "atk": 63,
      "def": 85,
      "spAtk": 57,
      "spDef": 51,
      "spd": 88
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Água/Psíquico.",
    "lore": {
      "title": "Encanto Oceânico",
      "description": "Hydrosiren é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Água.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/096.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Pistola d'Água",
        "type": "Água",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara um jato pressurizado e cristalino."
      },
      {
        "name": "Hidrobomba",
        "type": "Água",
        "category": "Especial",
        "power": 110,
        "accuracy": 80,
        "pp": 5,
        "description": "Um canhão torrencial de água sob extrema pressão."
      },
      {
        "name": "Choque Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Materializa ondas psíquicas que causam dano físico à vítima."
      },
      {
        "name": "Barreira de Luz",
        "type": "Psíquico",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 30,
        "description": "Ergue um escudo prismático que amortece ataques especiais por turnos."
      }
    ]
  },
  {
    "id": "097",
    "number": 97,
    "name": "Shockwave",
    "types": [
      "Elétrico",
      "Terra"
    ],
    "stats": {
      "hp": 57,
      "atk": 66,
      "def": 90,
      "spAtk": 64,
      "spDef": 62,
      "spd": 41
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Elétrico/Terra.",
    "lore": {
      "title": "Pulso Telúrico",
      "description": "Shockwave é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Elétrico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/097.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Choque do Trovão",
        "type": "Elétrico",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Descarrega eletricidade estática que pode paralisar o adversário."
      },
      {
        "name": "Raio Relâmpago",
        "type": "Elétrico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Um relâmpago de alta voltagem atinge diretamente o oponente."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "098F",
    "number": 98,
    "name": "Valkyria (Fêmea)",
    "types": [
      "Lutador",
      "Voador"
    ],
    "stats": {
      "hp": 58,
      "atk": 69,
      "def": 95,
      "spAtk": 71,
      "spDef": 73,
      "spd": 54
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Lutador/Voador.",
    "lore": {
      "title": "Dona das Asas Heróicas",
      "description": "Valkyria (Fêmea) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Lutador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/098F.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Golpe de Karatê",
        "type": "Lutador",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Desfere um corte marcial rápido com a lâmina da mão."
      },
      {
        "name": "Soco Focado",
        "type": "Lutador",
        "category": "Físico",
        "power": 150,
        "accuracy": 100,
        "pp": 20,
        "description": "Concentra todo o foco mental para um impacto devastador."
      },
      {
        "name": "Furacão Celeste",
        "type": "Voador",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Um vendaval impetuoso capaz de arremessar o oponente aos ares."
      },
      {
        "name": "Pássaro Bravo",
        "type": "Voador",
        "category": "Físico",
        "power": 120,
        "accuracy": 100,
        "pp": 15,
        "description": "Investida aérea suicida com as asas dobradas a extrema velocidade."
      }
    ]
  },
  {
    "id": "098M",
    "number": 98,
    "name": "Valkyria (Macho)",
    "types": [
      "Lutador",
      "Aço"
    ],
    "stats": {
      "hp": 58,
      "atk": 69,
      "def": 95,
      "spAtk": 71,
      "spDef": 73,
      "spd": 54
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Lutador/Aço.",
    "lore": {
      "title": "Espada dos Campeões",
      "description": "Valkyria (Macho) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Lutador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/098M.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Golpe de Karatê",
        "type": "Lutador",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Desfere um corte marcial rápido com a lâmina da mão."
      },
      {
        "name": "Soco Focado",
        "type": "Lutador",
        "category": "Físico",
        "power": 150,
        "accuracy": 100,
        "pp": 20,
        "description": "Concentra todo o foco mental para um impacto devastador."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "099",
    "number": 99,
    "name": "Terraceratops",
    "types": [
      "Terra",
      "Pedra"
    ],
    "stats": {
      "hp": 59,
      "atk": 72,
      "def": 45,
      "spAtk": 78,
      "spDef": 84,
      "spd": 67
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Terra/Pedra.",
    "lore": {
      "title": "Chifre Megalítico",
      "description": "Terraceratops é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Terra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/099.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Tiro de Lama",
        "type": "Terra",
        "category": "Especial",
        "power": 55,
        "accuracy": 95,
        "pp": 15,
        "description": "Dispara lama espessa que reduz a mobilidade do rival."
      },
      {
        "name": "Terremoto",
        "type": "Terra",
        "category": "Físico",
        "power": 100,
        "accuracy": 100,
        "pp": 10,
        "description": "Provoca uma fratura sísmica devastadora que abala todo o terreno."
      },
      {
        "name": "Borda de Pedra",
        "type": "Pedra",
        "category": "Físico",
        "power": 100,
        "accuracy": 80,
        "pp": 5,
        "description": "Espeta o rival com estacas pontiagudas de granito."
      },
      {
        "name": "Gema do Poder",
        "type": "Pedra",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Dispara feixes de luz mística refletidos por gemas de Joia."
      }
    ]
  },
  {
    "id": "100",
    "number": 100,
    "name": "Obsidianx",
    "types": [
      "Pedra",
      "Noturno"
    ],
    "stats": {
      "hp": 60,
      "atk": 75,
      "def": 50,
      "spAtk": 85,
      "spDef": 45,
      "spd": 80
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Pedra/Noturno.",
    "lore": {
      "title": "Vidro Negro Ancestral",
      "description": "Obsidianx é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Pedra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/100.png",
    "habitats": [
      "ilha-caldeira",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Lança-Rochas",
        "type": "Pedra",
        "category": "Físico",
        "power": 50,
        "accuracy": 90,
        "pp": 15,
        "description": "Arremessa fragmentos afiados de rocha contra o alvo."
      },
      {
        "name": "Deslizamento de Pedras",
        "type": "Pedra",
        "category": "Físico",
        "power": 75,
        "accuracy": 90,
        "pp": 10,
        "description": "Faz rochedos caírem sobre o oponente, podendo fazê-lo hesitar."
      },
      {
        "name": "Garra Noturna",
        "type": "Noturno",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Desfere um arranhão sorrateiro de grande chance crítica."
      },
      {
        "name": "Emboscada Fatal",
        "type": "Noturno",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 5,
        "description": "Ataca pelas costas se o rival estiver preparando um movimento."
      }
    ]
  },
  {
    "id": "101",
    "number": 101,
    "name": "Tempesta",
    "types": [
      "Voador",
      "Água"
    ],
    "stats": {
      "hp": 61,
      "atk": 78,
      "def": 55,
      "spAtk": 92,
      "spDef": 56,
      "spd": 93
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Voador/Água.",
    "lore": {
      "title": "Gaivota das Tormentas",
      "description": "Tempesta é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Voador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/101.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Ataque de Asa",
        "type": "Voador",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 35,
        "description": "Golpeia o rival com asas robustas abertas."
      },
      {
        "name": "Talho Aéreo",
        "type": "Voador",
        "category": "Especial",
        "power": 75,
        "accuracy": 95,
        "pp": 15,
        "description": "Lâminas de ar comprimido que podem atordoar o rival."
      },
      {
        "name": "Cascata Cortante",
        "type": "Água",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe violentamente com força capaz de subir cachoeiras."
      },
      {
        "name": "Jato de Bolhas",
        "type": "Água",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Lança esferas d'água que diminuem a velocidade inimiga."
      }
    ]
  },
  {
    "id": "102",
    "number": 102,
    "name": "Mantidusk",
    "types": [
      "Inseto",
      "Fantasma"
    ],
    "stats": {
      "hp": 62,
      "atk": 81,
      "def": 60,
      "spAtk": 99,
      "spDef": 67,
      "spd": 46
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Inseto/Fantasma.",
    "lore": {
      "title": "Louva-a-deus Espectral",
      "description": "Mantidusk é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Inseto.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/102.png",
    "habitats": [
      "floresta-sombria",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Fio de Seda",
        "type": "Inseto",
        "category": "Suporte",
        "accuracy": 95,
        "pp": 40,
        "description": "Lança teia viscosa que reduz bastante a velocidade inimiga."
      },
      {
        "name": "Tesoura X",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Cruza garras e foices afiadas cortando em padrão cruzado."
      },
      {
        "name": "Garra Sombria",
        "type": "Fantasma",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Arranca a energia vital do adversário com garras espectrais."
      },
      {
        "name": "Fogo Fátuo",
        "type": "Fantasma",
        "category": "Suporte",
        "accuracy": 85,
        "pp": 15,
        "description": "Lança chamas azuladas sobrenaturais que queimam o alvo."
      }
    ]
  },
  {
    "id": "103",
    "number": 103,
    "name": "Sylphira",
    "types": [
      "Fada",
      "Fogo"
    ],
    "stats": {
      "hp": 63,
      "atk": 84,
      "def": 65,
      "spAtk": 51,
      "spDef": 78,
      "spd": 59
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fada/Fogo.",
    "lore": {
      "title": "Labareda Serena",
      "description": "Sylphira é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fada.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/103.png",
    "habitats": [
      "cidade-fazenda",
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Vento de Fadas",
        "type": "Fada",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Sopra uma brisa mágica repleta de faíscas cintilantes."
      },
      {
        "name": "Clarão Mágico",
        "type": "Fada",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Irradia um clarão potente e deslumbrante de energia feérica."
      },
      {
        "name": "Roda de Fogo",
        "type": "Fogo",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "O usuário se envolve em chamas e investe em rotação."
      },
      {
        "name": "Explosão de Fogo",
        "type": "Fogo",
        "category": "Especial",
        "power": 110,
        "accuracy": 85,
        "pp": 5,
        "description": "Uma explosão colossal em formato de kanji incandescente."
      }
    ]
  },
  {
    "id": "104",
    "number": 104,
    "name": "Nightshade",
    "types": [
      "Noturno",
      "Planta"
    ],
    "stats": {
      "hp": 64,
      "atk": 87,
      "def": 70,
      "spAtk": 58,
      "spDef": 89,
      "spd": 72
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Noturno/Planta.",
    "lore": {
      "title": "Orquídea Venenosa",
      "description": "Nightshade é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Noturno.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/104.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Mordida Sombria",
        "type": "Noturno",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "Presas imbuídas de trevas que podem intimidar o oponente."
      },
      {
        "name": "Pulso Sombrio",
        "type": "Noturno",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Libera uma onda de pensamentos terríveis e energia obscura."
      },
      {
        "name": "Raio Solar",
        "type": "Planta",
        "category": "Especial",
        "power": 120,
        "accuracy": 100,
        "pp": 10,
        "description": "Acumula luz solar em um feixe devastador de energia vegetal."
      },
      {
        "name": "Pó de Sono",
        "type": "Planta",
        "category": "Suporte",
        "accuracy": 75,
        "pp": 15,
        "description": "Espalha esporos soníferos que adormecem o alvo."
      }
    ]
  },
  {
    "id": "105A",
    "number": 105,
    "name": "Sylvaphora (Primavera)",
    "types": [
      "Planta",
      "Fada"
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 75,
      "spAtk": 65,
      "spDef": 50,
      "spd": 85
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Fada.",
    "lore": {
      "title": "Arauta da Florada",
      "description": "Sylvaphora (Primavera) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/105A.png",
    "habitats": [
      "cidade-fazenda"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "105B",
    "number": 105,
    "name": "Sylvaphora (Verão)",
    "types": [
      "Planta",
      "Fogo"
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 75,
      "spAtk": 65,
      "spDef": 50,
      "spd": 85
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Fogo.",
    "lore": {
      "title": "Arauta do Solstício",
      "description": "Sylvaphora (Verão) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/105B.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Roda de Fogo",
        "type": "Fogo",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "O usuário se envolve em chamas e investe em rotação."
      },
      {
        "name": "Explosão de Fogo",
        "type": "Fogo",
        "category": "Especial",
        "power": 110,
        "accuracy": 85,
        "pp": 5,
        "description": "Uma explosão colossal em formato de kanji incandescente."
      }
    ]
  },
  {
    "id": "105C",
    "number": 105,
    "name": "Sylvaphora (Outono)",
    "types": [
      "Planta",
      "Terra"
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 75,
      "spAtk": 65,
      "spDef": 50,
      "spd": 85
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Terra.",
    "lore": {
      "title": "Arauta da Colheita",
      "description": "Sylvaphora (Outono) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/105C.png",
    "habitats": [
      "cidade-fazenda",
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "105D",
    "number": 105,
    "name": "Sylvaphora (Inverno)",
    "types": [
      "Planta",
      "Gelo"
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 75,
      "spAtk": 65,
      "spDef": 50,
      "spd": 85
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Gelo.",
    "lore": {
      "title": "Arauta da Geada",
      "description": "Sylvaphora (Inverno) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/105D.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Nevasca Ártica",
        "type": "Gelo",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 5,
        "description": "Uma tempestade de neve implacável que castiga todo o cenário."
      },
      {
        "name": "Soco Gélido",
        "type": "Gelo",
        "category": "Físico",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Impacto carregado com a frieza das geleiras ancestrais."
      }
    ]
  },
  {
    "id": "106",
    "number": 106,
    "name": "Wyvernox",
    "types": [
      "Dragão",
      "Noturno"
    ],
    "stats": {
      "hp": 66,
      "atk": 93,
      "def": 80,
      "spAtk": 72,
      "spDef": 61,
      "spd": 98
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Dragão/Noturno.",
    "lore": {
      "title": "Dragão das Sombras",
      "description": "Wyvernox é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Dragão.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/106.png",
    "habitats": [
      "vale-dos-dragoes",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Fôlego do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 60,
        "accuracy": 100,
        "pp": 20,
        "description": "Expele um bafo místico ardente que pode paralisar o oponente."
      },
      {
        "name": "Garra de Dragão",
        "type": "Dragão",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Rasga o adversário com garras afiadas como diamantes dracônicos."
      },
      {
        "name": "Garra Noturna",
        "type": "Noturno",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Desfere um arranhão sorrateiro de grande chance crítica."
      },
      {
        "name": "Emboscada Fatal",
        "type": "Noturno",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 5,
        "description": "Ataca pelas costas se o rival estiver preparando um movimento."
      }
    ]
  },
  {
    "id": "107",
    "number": 107,
    "name": "Ironfist",
    "types": [
      "Lutador",
      "Aço"
    ],
    "stats": {
      "hp": 67,
      "atk": 96,
      "def": 85,
      "spAtk": 79,
      "spDef": 72,
      "spd": 51
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Lutador/Aço.",
    "lore": {
      "title": "Manopla de Aço",
      "description": "Ironfist é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Lutador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/107.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Golpe de Karatê",
        "type": "Lutador",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Desfere um corte marcial rápido com a lâmina da mão."
      },
      {
        "name": "Soco Focado",
        "type": "Lutador",
        "category": "Físico",
        "power": 150,
        "accuracy": 100,
        "pp": 20,
        "description": "Concentra todo o foco mental para um impacto devastador."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "108",
    "number": 108,
    "name": "Wraithmoor",
    "types": [
      "Fantasma",
      "Água"
    ],
    "stats": {
      "hp": 68,
      "atk": 99,
      "def": 90,
      "spAtk": 86,
      "spDef": 83,
      "spd": 64
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fantasma/Água.",
    "lore": {
      "title": "Bruma dos Náufragos",
      "description": "Wraithmoor é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fantasma.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/108.png",
    "habitats": [
      "costa-congelada",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Espectral",
        "type": "Fantasma",
        "category": "Especial",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Dispara uma emanação de almas e espectros antigos de Joia."
      },
      {
        "name": "Bola Sombria",
        "type": "Fantasma",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Arremessa uma massa de matéria ectoplasmática no adversário."
      },
      {
        "name": "Cascata Cortante",
        "type": "Água",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe violentamente com força capaz de subir cachoeiras."
      },
      {
        "name": "Jato de Bolhas",
        "type": "Água",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Lança esferas d'água que diminuem a velocidade inimiga."
      }
    ]
  },
  {
    "id": "109",
    "number": 109,
    "name": "Blizzardor",
    "types": [
      "Gelo",
      "Voador"
    ],
    "stats": {
      "hp": 69,
      "atk": 102,
      "def": 95,
      "spAtk": 93,
      "spDef": 94,
      "spd": 77
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Gelo/Voador.",
    "lore": {
      "title": "Falcão Polar",
      "description": "Blizzardor é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Gelo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/109.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Caco de Gelo",
        "type": "Gelo",
        "category": "Físico",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Lança fragmentos afiados de gelo com prioridade máxima."
      },
      {
        "name": "Raio Congelante",
        "type": "Gelo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Um feixe térmico sub-zero capaz de congelar o oponente."
      },
      {
        "name": "Furacão Celeste",
        "type": "Voador",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Um vendaval impetuoso capaz de arremessar o oponente aos ares."
      },
      {
        "name": "Pássaro Bravo",
        "type": "Voador",
        "category": "Físico",
        "power": 120,
        "accuracy": 100,
        "pp": 15,
        "description": "Investida aérea suicida com as asas dobradas a extrema velocidade."
      }
    ]
  },
  {
    "id": "110",
    "number": 110,
    "name": "Viperscythe",
    "types": [
      "Venenoso",
      "Lutador"
    ],
    "stats": {
      "hp": 70,
      "atk": 50,
      "def": 45,
      "spAtk": 45,
      "spDef": 55,
      "spd": 90
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Venenoso/Lutador.",
    "lore": {
      "title": "Bote Venenoso",
      "description": "Viperscythe é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Venenoso.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/110.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Ferrão Tóxico",
        "type": "Venenoso",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Espeta o alvo injetando toxinas paralisantes imediatas."
      },
      {
        "name": "Bomba de Lodo",
        "type": "Venenoso",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Arremessa lodo púrpura cáustico que intoxica o rival."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "111",
    "number": 111,
    "name": "Esperion",
    "types": [
      "Psíquico",
      "Fada"
    ],
    "stats": {
      "hp": 71,
      "atk": 53,
      "def": 50,
      "spAtk": 52,
      "spDef": 66,
      "spd": 43
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Psíquico/Fada.",
    "lore": {
      "title": "Cosmo Conectado",
      "description": "Esperion é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Psíquico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/111.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Mental",
        "type": "Psíquico",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Projeta ondas de força psíquica focalizadas na mente adversária."
      },
      {
        "name": "Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Manipula o oponente com telecinese violenta e arremesso sísmico."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "112",
    "number": 112,
    "name": "Colossosteel",
    "types": [
      "Aço",
      "Pedra"
    ],
    "stats": {
      "hp": 72,
      "atk": 56,
      "def": 55,
      "spAtk": 59,
      "spDef": 77,
      "spd": 56
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Aço/Pedra.",
    "lore": {
      "title": "Monólito Imovível",
      "description": "Colossosteel é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Aço.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/112.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Garra de Metal",
        "type": "Aço",
        "category": "Físico",
        "power": 50,
        "accuracy": 95,
        "pp": 35,
        "description": "Ataca com garras duras como tungstênio, podendo aumentar seu ataque."
      },
      {
        "name": "Cabeçada Férrea",
        "type": "Aço",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe com crânio blindado de aço, desestabilizando o oponente."
      },
      {
        "name": "Borda de Pedra",
        "type": "Pedra",
        "category": "Físico",
        "power": 100,
        "accuracy": 80,
        "pp": 5,
        "description": "Espeta o rival com estacas pontiagudas de granito."
      },
      {
        "name": "Gema do Poder",
        "type": "Pedra",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Dispara feixes de luz mística refletidos por gemas de Joia."
      }
    ]
  },
  {
    "id": "113",
    "number": 113,
    "name": "Blossomtail",
    "types": [
      "Planta",
      "Voador"
    ],
    "stats": {
      "hp": 73,
      "atk": 59,
      "def": 60,
      "spAtk": 66,
      "spDef": 88,
      "spd": 69
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Voador.",
    "lore": {
      "title": "Cauda Floral",
      "description": "Blossomtail é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/113.png",
    "habitats": [
      "cidade-fazenda"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Furacão Celeste",
        "type": "Voador",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Um vendaval impetuoso capaz de arremessar o oponente aos ares."
      },
      {
        "name": "Pássaro Bravo",
        "type": "Voador",
        "category": "Físico",
        "power": 120,
        "accuracy": 100,
        "pp": 15,
        "description": "Investida aérea suicida com as asas dobradas a extrema velocidade."
      }
    ]
  },
  {
    "id": "114",
    "number": 114,
    "name": "Flarefox",
    "types": [
      "Fogo",
      "Fada"
    ],
    "stats": {
      "hp": 74,
      "atk": 62,
      "def": 65,
      "spAtk": 73,
      "spDef": 49,
      "spd": 82
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fogo/Fada.",
    "lore": {
      "title": "Raposa das Brasas",
      "description": "Flarefox é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fogo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/114.png",
    "habitats": [
      "cidade-fazenda",
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Brasa Veloz",
        "type": "Fogo",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara fagulhas incandescentes que podem queimar o oponente."
      },
      {
        "name": "Lança-Chamas",
        "type": "Fogo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Uma torrente intensa de fogo ardente contra o alvo."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "115",
    "number": 115,
    "name": "Deepdiver",
    "types": [
      "Água",
      "Aço"
    ],
    "stats": {
      "hp": 75,
      "atk": 65,
      "def": 70,
      "spAtk": 80,
      "spDef": 60,
      "spd": 95
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Água/Aço.",
    "lore": {
      "title": "Submerso Blindado",
      "description": "Deepdiver é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Água.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/115.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Pistola d'Água",
        "type": "Água",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara um jato pressurizado e cristalino."
      },
      {
        "name": "Hidrobomba",
        "type": "Água",
        "category": "Especial",
        "power": 110,
        "accuracy": 80,
        "pp": 5,
        "description": "Um canhão torrencial de água sob extrema pressão."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "116",
    "number": 116,
    "name": "Voltaic",
    "types": [
      "Elétrico",
      "Dragão"
    ],
    "stats": {
      "hp": 76,
      "atk": 68,
      "def": 75,
      "spAtk": 87,
      "spDef": 71,
      "spd": 48
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Elétrico/Dragão.",
    "lore": {
      "title": "Serpe do Trovão",
      "description": "Voltaic é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Elétrico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/116.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Choque do Trovão",
        "type": "Elétrico",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Descarrega eletricidade estática que pode paralisar o adversário."
      },
      {
        "name": "Raio Relâmpago",
        "type": "Elétrico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Um relâmpago de alta voltagem atinge diretamente o oponente."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "117",
    "number": 117,
    "name": "Mudgolem",
    "types": [
      "Terra",
      "Água"
    ],
    "stats": {
      "hp": 77,
      "atk": 71,
      "def": 80,
      "spAtk": 94,
      "spDef": 82,
      "spd": 61
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Terra/Água.",
    "lore": {
      "title": "Golem da Lama",
      "description": "Mudgolem é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Terra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/117.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Tiro de Lama",
        "type": "Terra",
        "category": "Especial",
        "power": 55,
        "accuracy": 95,
        "pp": 15,
        "description": "Dispara lama espessa que reduz a mobilidade do rival."
      },
      {
        "name": "Terremoto",
        "type": "Terra",
        "category": "Físico",
        "power": 100,
        "accuracy": 100,
        "pp": 10,
        "description": "Provoca uma fratura sísmica devastadora que abala todo o terreno."
      },
      {
        "name": "Cascata Cortante",
        "type": "Água",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe violentamente com força capaz de subir cachoeiras."
      },
      {
        "name": "Jato de Bolhas",
        "type": "Água",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Lança esferas d'água que diminuem a velocidade inimiga."
      }
    ]
  },
  {
    "id": "118",
    "number": 118,
    "name": "Boulderhorn",
    "types": [
      "Pedra",
      "Terra"
    ],
    "stats": {
      "hp": 78,
      "atk": 74,
      "def": 85,
      "spAtk": 46,
      "spDef": 93,
      "spd": 74
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Pedra/Terra.",
    "lore": {
      "title": "Chifre de Rocha Bruta",
      "description": "Boulderhorn é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Pedra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/118.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Lança-Rochas",
        "type": "Pedra",
        "category": "Físico",
        "power": 50,
        "accuracy": 90,
        "pp": 15,
        "description": "Arremessa fragmentos afiados de rocha contra o alvo."
      },
      {
        "name": "Deslizamento de Pedras",
        "type": "Pedra",
        "category": "Físico",
        "power": 75,
        "accuracy": 90,
        "pp": 10,
        "description": "Faz rochedos caírem sobre o oponente, podendo fazê-lo hesitar."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "119",
    "number": 119,
    "name": "Condorix",
    "types": [
      "Voador",
      "Pedra"
    ],
    "stats": {
      "hp": 79,
      "atk": 77,
      "def": 90,
      "spAtk": 53,
      "spDef": 54,
      "spd": 87
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Voador/Pedra.",
    "lore": {
      "title": "Condor das Alturas",
      "description": "Condorix é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Voador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/119.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Ataque de Asa",
        "type": "Voador",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 35,
        "description": "Golpeia o rival com asas robustas abertas."
      },
      {
        "name": "Talho Aéreo",
        "type": "Voador",
        "category": "Especial",
        "power": 75,
        "accuracy": 95,
        "pp": 15,
        "description": "Lâminas de ar comprimido que podem atordoar o rival."
      },
      {
        "name": "Borda de Pedra",
        "type": "Pedra",
        "category": "Físico",
        "power": 100,
        "accuracy": 80,
        "pp": 5,
        "description": "Espeta o rival com estacas pontiagudas de granito."
      },
      {
        "name": "Gema do Poder",
        "type": "Pedra",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Dispara feixes de luz mística refletidos por gemas de Joia."
      }
    ]
  },
  {
    "id": "120",
    "number": 120,
    "name": "Chrysalior",
    "types": [
      "Inseto",
      "Psíquico"
    ],
    "stats": {
      "hp": 80,
      "atk": 80,
      "def": 95,
      "spAtk": 60,
      "spDef": 65,
      "spd": 40
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Inseto/Psíquico.",
    "lore": {
      "title": "Metamorfose Astral",
      "description": "Chrysalior é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Inseto.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/120.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Fio de Seda",
        "type": "Inseto",
        "category": "Suporte",
        "accuracy": 95,
        "pp": 40,
        "description": "Lança teia viscosa que reduz bastante a velocidade inimiga."
      },
      {
        "name": "Tesoura X",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Cruza garras e foices afiadas cortando em padrão cruzado."
      },
      {
        "name": "Choque Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Materializa ondas psíquicas que causam dano físico à vítima."
      },
      {
        "name": "Barreira de Luz",
        "type": "Psíquico",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 30,
        "description": "Ergue um escudo prismático que amortece ataques especiais por turnos."
      }
    ]
  },
  {
    "id": "121",
    "number": 121,
    "name": "Faecrown",
    "types": [
      "Fada",
      "Aço"
    ],
    "stats": {
      "hp": 81,
      "atk": 83,
      "def": 45,
      "spAtk": 67,
      "spDef": 76,
      "spd": 53
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fada/Aço.",
    "lore": {
      "title": "Coroa Encantada",
      "description": "Faecrown é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fada.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/121.png",
    "habitats": [
      "cidade-fazenda",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Vento de Fadas",
        "type": "Fada",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Sopra uma brisa mágica repleta de faíscas cintilantes."
      },
      {
        "name": "Clarão Mágico",
        "type": "Fada",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Irradia um clarão potente e deslumbrante de energia feérica."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "122",
    "number": 122,
    "name": "Ravenloft",
    "types": [
      "Noturno",
      "Psíquico"
    ],
    "stats": {
      "hp": 82,
      "atk": 86,
      "def": 50,
      "spAtk": 74,
      "spDef": 87,
      "spd": 66
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Noturno/Psíquico.",
    "lore": {
      "title": "Corvo Mensageiro",
      "description": "Ravenloft é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Noturno.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/122.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Mordida Sombria",
        "type": "Noturno",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "Presas imbuídas de trevas que podem intimidar o oponente."
      },
      {
        "name": "Pulso Sombrio",
        "type": "Noturno",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Libera uma onda de pensamentos terríveis e energia obscura."
      },
      {
        "name": "Choque Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Materializa ondas psíquicas que causam dano físico à vítima."
      },
      {
        "name": "Barreira de Luz",
        "type": "Psíquico",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 30,
        "description": "Ergue um escudo prismático que amortece ataques especiais por turnos."
      }
    ]
  },
  {
    "id": "123",
    "number": 123,
    "name": "Drakeclaw",
    "types": [
      "Dragão",
      "Lutador"
    ],
    "stats": {
      "hp": 83,
      "atk": 89,
      "def": 55,
      "spAtk": 81,
      "spDef": 48,
      "spd": 79
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Dragão/Lutador.",
    "lore": {
      "title": "Fera Dracônica",
      "description": "Drakeclaw é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Dragão.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/123.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Fôlego do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 60,
        "accuracy": 100,
        "pp": 20,
        "description": "Expele um bafo místico ardente que pode paralisar o oponente."
      },
      {
        "name": "Garra de Dragão",
        "type": "Dragão",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Rasga o adversário com garras afiadas como diamantes dracônicos."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "124",
    "number": 124,
    "name": "Knucklebrawl",
    "types": [
      "Lutador",
      "Noturno"
    ],
    "stats": {
      "hp": 84,
      "atk": 92,
      "def": 60,
      "spAtk": 88,
      "spDef": 59,
      "spd": 92
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Lutador/Noturno.",
    "lore": {
      "title": "Brigão das Vielas",
      "description": "Knucklebrawl é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Lutador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/124.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Golpe de Karatê",
        "type": "Lutador",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Desfere um corte marcial rápido com a lâmina da mão."
      },
      {
        "name": "Soco Focado",
        "type": "Lutador",
        "category": "Físico",
        "power": 150,
        "accuracy": 100,
        "pp": 20,
        "description": "Concentra todo o foco mental para um impacto devastador."
      },
      {
        "name": "Garra Noturna",
        "type": "Noturno",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Desfere um arranhão sorrateiro de grande chance crítica."
      },
      {
        "name": "Emboscada Fatal",
        "type": "Noturno",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 5,
        "description": "Ataca pelas costas se o rival estiver preparando um movimento."
      }
    ]
  },
  {
    "id": "125",
    "number": 125,
    "name": "Phantasmag",
    "types": [
      "Fantasma",
      "Fogo"
    ],
    "stats": {
      "hp": 85,
      "atk": 95,
      "def": 65,
      "spAtk": 95,
      "spDef": 70,
      "spd": 45
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fantasma/Fogo.",
    "lore": {
      "title": "Chama Ectoplasmática",
      "description": "Phantasmag é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fantasma.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/125.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Espectral",
        "type": "Fantasma",
        "category": "Especial",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Dispara uma emanação de almas e espectros antigos de Joia."
      },
      {
        "name": "Bola Sombria",
        "type": "Fantasma",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Arremessa uma massa de matéria ectoplasmática no adversário."
      },
      {
        "name": "Roda de Fogo",
        "type": "Fogo",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "O usuário se envolve em chamas e investe em rotação."
      },
      {
        "name": "Explosão de Fogo",
        "type": "Fogo",
        "category": "Especial",
        "power": 110,
        "accuracy": 85,
        "pp": 5,
        "description": "Uma explosão colossal em formato de kanji incandescente."
      }
    ]
  },
  {
    "id": "126",
    "number": 126,
    "name": "Frostbite",
    "types": [
      "Gelo",
      "Inseto"
    ],
    "stats": {
      "hp": 86,
      "atk": 98,
      "def": 70,
      "spAtk": 47,
      "spDef": 81,
      "spd": 58
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Gelo/Inseto.",
    "lore": {
      "title": "Escorpião Glacial",
      "description": "Frostbite é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Gelo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/126.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Caco de Gelo",
        "type": "Gelo",
        "category": "Físico",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Lança fragmentos afiados de gelo com prioridade máxima."
      },
      {
        "name": "Raio Congelante",
        "type": "Gelo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Um feixe térmico sub-zero capaz de congelar o oponente."
      },
      {
        "name": "Zumbido de Inseto",
        "type": "Inseto",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Vibrações ultra-sônicas ensurdecedoras que penetram defesas."
      },
      {
        "name": "Ataque Sanguessuga",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Drena a vitalidade do alvo recuperando metade do dano infligido."
      }
    ]
  },
  {
    "id": "127",
    "number": 127,
    "name": "Venomblood",
    "types": [
      "Venenoso",
      "Psíquico"
    ],
    "stats": {
      "hp": 87,
      "atk": 101,
      "def": 75,
      "spAtk": 54,
      "spDef": 92,
      "spd": 71
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Venenoso/Psíquico.",
    "lore": {
      "title": "Toxina Hipnótica",
      "description": "Venomblood é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Venenoso.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/127.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Ferrão Tóxico",
        "type": "Venenoso",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Espeta o alvo injetando toxinas paralisantes imediatas."
      },
      {
        "name": "Bomba de Lodo",
        "type": "Venenoso",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Arremessa lodo púrpura cáustico que intoxica o rival."
      },
      {
        "name": "Choque Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Materializa ondas psíquicas que causam dano físico à vítima."
      },
      {
        "name": "Barreira de Luz",
        "type": "Psíquico",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 30,
        "description": "Ergue um escudo prismático que amortece ataques especiais por turnos."
      }
    ]
  },
  {
    "id": "128",
    "number": 128,
    "name": "Psychomant",
    "types": [
      "Psíquico",
      "Aço"
    ],
    "stats": {
      "hp": 88,
      "atk": 104,
      "def": 80,
      "spAtk": 61,
      "spDef": 53,
      "spd": 84
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Psíquico/Aço.",
    "lore": {
      "title": "Engrenagem Mental",
      "description": "Psychomant é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Psíquico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/128.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Mental",
        "type": "Psíquico",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Projeta ondas de força psíquica focalizadas na mente adversária."
      },
      {
        "name": "Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Manipula o oponente com telecinese violenta e arremesso sísmico."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "129",
    "number": 129,
    "name": "Dreadnought",
    "types": [
      "Aço",
      "Fogo"
    ],
    "stats": {
      "hp": 89,
      "atk": 52,
      "def": 85,
      "spAtk": 68,
      "spDef": 64,
      "spd": 97
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Aço/Fogo.",
    "lore": {
      "title": "Couraçado Bélico",
      "description": "Dreadnought é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Aço.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/129.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Garra de Metal",
        "type": "Aço",
        "category": "Físico",
        "power": 50,
        "accuracy": 95,
        "pp": 35,
        "description": "Ataca com garras duras como tungstênio, podendo aumentar seu ataque."
      },
      {
        "name": "Cabeçada Férrea",
        "type": "Aço",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe com crânio blindado de aço, desestabilizando o oponente."
      },
      {
        "name": "Roda de Fogo",
        "type": "Fogo",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "O usuário se envolve em chamas e investe em rotação."
      },
      {
        "name": "Explosão de Fogo",
        "type": "Fogo",
        "category": "Especial",
        "power": 110,
        "accuracy": 85,
        "pp": 5,
        "description": "Uma explosão colossal em formato de kanji incandescente."
      }
    ]
  },
  {
    "id": "130",
    "number": 130,
    "name": "Overgrowth",
    "types": [
      "Planta",
      "Dragão"
    ],
    "stats": {
      "hp": 90,
      "atk": 55,
      "def": 90,
      "spAtk": 75,
      "spDef": 75,
      "spd": 50
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Dragão.",
    "lore": {
      "title": "Titã das Florestas",
      "description": "Overgrowth é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/130.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "131",
    "number": 131,
    "name": "Pyromancer",
    "types": [
      "Fogo",
      "Fantasma"
    ],
    "stats": {
      "hp": 91,
      "atk": 58,
      "def": 95,
      "spAtk": 82,
      "spDef": 86,
      "spd": 63
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fogo/Fantasma.",
    "lore": {
      "title": "Sábio do Braseiro",
      "description": "Pyromancer é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fogo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/131.png",
    "habitats": [
      "ilha-caldeira",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Brasa Veloz",
        "type": "Fogo",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara fagulhas incandescentes que podem queimar o oponente."
      },
      {
        "name": "Lança-Chamas",
        "type": "Fogo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Uma torrente intensa de fogo ardente contra o alvo."
      },
      {
        "name": "Garra Sombria",
        "type": "Fantasma",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Arranca a energia vital do adversário com garras espectrais."
      },
      {
        "name": "Fogo Fátuo",
        "type": "Fantasma",
        "category": "Suporte",
        "accuracy": 85,
        "pp": 15,
        "description": "Lança chamas azuladas sobrenaturais que queimam o alvo."
      }
    ]
  },
  {
    "id": "132",
    "number": 132,
    "name": "Tsunami",
    "types": [
      "Água",
      "Lutador"
    ],
    "stats": {
      "hp": 92,
      "atk": 61,
      "def": 45,
      "spAtk": 89,
      "spDef": 47,
      "spd": 76
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Água/Lutador.",
    "lore": {
      "title": "Maré Demolidora",
      "description": "Tsunami é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Água.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/132.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Pistola d'Água",
        "type": "Água",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara um jato pressurizado e cristalino."
      },
      {
        "name": "Hidrobomba",
        "type": "Água",
        "category": "Especial",
        "power": 110,
        "accuracy": 80,
        "pp": 5,
        "description": "Um canhão torrencial de água sob extrema pressão."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "133",
    "number": 133,
    "name": "Dynashock",
    "types": [
      "Elétrico",
      "Lutador"
    ],
    "stats": {
      "hp": 93,
      "atk": 64,
      "def": 50,
      "spAtk": 96,
      "spDef": 58,
      "spd": 89
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Elétrico/Lutador.",
    "lore": {
      "title": "Dínamo Marcial",
      "description": "Dynashock é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Elétrico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/133.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Choque do Trovão",
        "type": "Elétrico",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Descarrega eletricidade estática que pode paralisar o adversário."
      },
      {
        "name": "Raio Relâmpago",
        "type": "Elétrico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Um relâmpago de alta voltagem atinge diretamente o oponente."
      },
      {
        "name": "Voadora Veloz",
        "type": "Lutador",
        "category": "Físico",
        "power": 85,
        "accuracy": 90,
        "pp": 15,
        "description": "Chute voador com impulso extremo e precisão olímpica."
      },
      {
        "name": "Esfera de Aura",
        "type": "Lutador",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Condensa a aura interior em uma esfera que nunca erra o alvo."
      }
    ]
  },
  {
    "id": "134",
    "number": 134,
    "name": "Earthshaker",
    "types": [
      "Terra",
      "Aço"
    ],
    "stats": {
      "hp": 94,
      "atk": 67,
      "def": 55,
      "spAtk": 48,
      "spDef": 69,
      "spd": 42
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Terra/Aço.",
    "lore": {
      "title": "Quebra-Montanhas",
      "description": "Earthshaker é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Terra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/134.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Tiro de Lama",
        "type": "Terra",
        "category": "Especial",
        "power": 55,
        "accuracy": 95,
        "pp": 15,
        "description": "Dispara lama espessa que reduz a mobilidade do rival."
      },
      {
        "name": "Terremoto",
        "type": "Terra",
        "category": "Físico",
        "power": 100,
        "accuracy": 100,
        "pp": 10,
        "description": "Provoca uma fratura sísmica devastadora que abala todo o terreno."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "135",
    "number": 135,
    "name": "Granitoid",
    "types": [
      "Pedra",
      "Gelo"
    ],
    "stats": {
      "hp": 50,
      "atk": 70,
      "def": 60,
      "spAtk": 55,
      "spDef": 80,
      "spd": 55
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Pedra/Gelo.",
    "lore": {
      "title": "Pico Congelado",
      "description": "Granitoid é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Pedra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/135.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Lança-Rochas",
        "type": "Pedra",
        "category": "Físico",
        "power": 50,
        "accuracy": 90,
        "pp": 15,
        "description": "Arremessa fragmentos afiados de rocha contra o alvo."
      },
      {
        "name": "Deslizamento de Pedras",
        "type": "Pedra",
        "category": "Físico",
        "power": 75,
        "accuracy": 90,
        "pp": 10,
        "description": "Faz rochedos caírem sobre o oponente, podendo fazê-lo hesitar."
      },
      {
        "name": "Nevasca Ártica",
        "type": "Gelo",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 5,
        "description": "Uma tempestade de neve implacável que castiga todo o cenário."
      },
      {
        "name": "Soco Gélido",
        "type": "Gelo",
        "category": "Físico",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Impacto carregado com a frieza das geleiras ancestrais."
      }
    ]
  },
  {
    "id": "136",
    "number": 136,
    "name": "Falconblade",
    "types": [
      "Voador",
      "Aço"
    ],
    "stats": {
      "hp": 51,
      "atk": 73,
      "def": 65,
      "spAtk": 62,
      "spDef": 91,
      "spd": 68
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Voador/Aço.",
    "lore": {
      "title": "Lâmina do Ar",
      "description": "Falconblade é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Voador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/136.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Ataque de Asa",
        "type": "Voador",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 35,
        "description": "Golpeia o rival com asas robustas abertas."
      },
      {
        "name": "Talho Aéreo",
        "type": "Voador",
        "category": "Especial",
        "power": 75,
        "accuracy": 95,
        "pp": 15,
        "description": "Lâminas de ar comprimido que podem atordoar o rival."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "137",
    "number": 137,
    "name": "Hivemaster",
    "types": [
      "Inseto",
      "Terra"
    ],
    "stats": {
      "hp": 52,
      "atk": 76,
      "def": 70,
      "spAtk": 69,
      "spDef": 52,
      "spd": 81
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Inseto/Terra.",
    "lore": {
      "title": "Soberano da Colmeia",
      "description": "Hivemaster é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Inseto.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/137.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Fio de Seda",
        "type": "Inseto",
        "category": "Suporte",
        "accuracy": 95,
        "pp": 40,
        "description": "Lança teia viscosa que reduz bastante a velocidade inimiga."
      },
      {
        "name": "Tesoura X",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Cruza garras e foices afiadas cortando em padrão cruzado."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "138",
    "number": 138,
    "name": "Aurorafae",
    "types": [
      "Fada",
      "Gelo"
    ],
    "stats": {
      "hp": 53,
      "atk": 79,
      "def": 75,
      "spAtk": 76,
      "spDef": 63,
      "spd": 94
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fada/Gelo.",
    "lore": {
      "title": "Luz das Auroras",
      "description": "Aurorafae é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fada.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/138.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Vento de Fadas",
        "type": "Fada",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Sopra uma brisa mágica repleta de faíscas cintilantes."
      },
      {
        "name": "Clarão Mágico",
        "type": "Fada",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Irradia um clarão potente e deslumbrante de energia feérica."
      },
      {
        "name": "Nevasca Ártica",
        "type": "Gelo",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 5,
        "description": "Uma tempestade de neve implacável que castiga todo o cenário."
      },
      {
        "name": "Soco Gélido",
        "type": "Gelo",
        "category": "Físico",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Impacto carregado com a frieza das geleiras ancestrais."
      }
    ]
  },
  {
    "id": "139",
    "number": 139,
    "name": "Eclipse",
    "types": [
      "Noturno",
      "Fogo"
    ],
    "stats": {
      "hp": 54,
      "atk": 82,
      "def": 80,
      "spAtk": 83,
      "spDef": 74,
      "spd": 47
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Noturno/Fogo.",
    "lore": {
      "title": "Sol Escurecido",
      "description": "Eclipse é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Noturno.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/139.png",
    "habitats": [
      "vilarejo-das-almas",
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Mordida Sombria",
        "type": "Noturno",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "Presas imbuídas de trevas que podem intimidar o oponente."
      },
      {
        "name": "Pulso Sombrio",
        "type": "Noturno",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Libera uma onda de pensamentos terríveis e energia obscura."
      },
      {
        "name": "Roda de Fogo",
        "type": "Fogo",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "O usuário se envolve em chamas e investe em rotação."
      },
      {
        "name": "Explosão de Fogo",
        "type": "Fogo",
        "category": "Especial",
        "power": 110,
        "accuracy": 85,
        "pp": 5,
        "description": "Uma explosão colossal em formato de kanji incandescente."
      }
    ]
  },
  {
    "id": "140",
    "number": 140,
    "name": "Dragonlord",
    "types": [
      "Dragão",
      "Psíquico"
    ],
    "stats": {
      "hp": 55,
      "atk": 85,
      "def": 85,
      "spAtk": 90,
      "spDef": 85,
      "spd": 60
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Dragão/Psíquico.",
    "lore": {
      "title": "Imperador Dracônico",
      "description": "Dragonlord é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Dragão.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/140.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Fôlego do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 60,
        "accuracy": 100,
        "pp": 20,
        "description": "Expele um bafo místico ardente que pode paralisar o oponente."
      },
      {
        "name": "Garra de Dragão",
        "type": "Dragão",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Rasga o adversário com garras afiadas como diamantes dracônicos."
      },
      {
        "name": "Choque Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Materializa ondas psíquicas que causam dano físico à vítima."
      },
      {
        "name": "Barreira de Luz",
        "type": "Psíquico",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 30,
        "description": "Ergue um escudo prismático que amortece ataques especiais por turnos."
      }
    ]
  },
  {
    "id": "141",
    "number": 141,
    "name": "Gladius",
    "types": [
      "Lutador",
      "Fantasma"
    ],
    "stats": {
      "hp": 56,
      "atk": 88,
      "def": 90,
      "spAtk": 97,
      "spDef": 46,
      "spd": 73
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Lutador/Fantasma.",
    "lore": {
      "title": "Espadachim Fantasma",
      "description": "Gladius é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Lutador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/141.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Golpe de Karatê",
        "type": "Lutador",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Desfere um corte marcial rápido com a lâmina da mão."
      },
      {
        "name": "Soco Focado",
        "type": "Lutador",
        "category": "Físico",
        "power": 150,
        "accuracy": 100,
        "pp": 20,
        "description": "Concentra todo o foco mental para um impacto devastador."
      },
      {
        "name": "Garra Sombria",
        "type": "Fantasma",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Arranca a energia vital do adversário com garras espectrais."
      },
      {
        "name": "Fogo Fátuo",
        "type": "Fantasma",
        "category": "Suporte",
        "accuracy": 85,
        "pp": 15,
        "description": "Lança chamas azuladas sobrenaturais que queimam o alvo."
      }
    ]
  },
  {
    "id": "142",
    "number": 142,
    "name": "Soulreaper",
    "types": [
      "Fantasma",
      "Aço"
    ],
    "stats": {
      "hp": 57,
      "atk": 91,
      "def": 95,
      "spAtk": 49,
      "spDef": 57,
      "spd": 86
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fantasma/Aço.",
    "lore": {
      "title": "Ceifador de Almas",
      "description": "Soulreaper é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fantasma.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/142.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Espectral",
        "type": "Fantasma",
        "category": "Especial",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Dispara uma emanação de almas e espectros antigos de Joia."
      },
      {
        "name": "Bola Sombria",
        "type": "Fantasma",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Arremessa uma massa de matéria ectoplasmática no adversário."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "143",
    "number": 143,
    "name": "Absolutezero",
    "types": [
      "Gelo",
      "Dragão"
    ],
    "stats": {
      "hp": 58,
      "atk": 94,
      "def": 45,
      "spAtk": 56,
      "spDef": 68,
      "spd": 99
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Gelo/Dragão.",
    "lore": {
      "title": "Dragão das Geleiras",
      "description": "Absolutezero é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Gelo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/143.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Caco de Gelo",
        "type": "Gelo",
        "category": "Físico",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Lança fragmentos afiados de gelo com prioridade máxima."
      },
      {
        "name": "Raio Congelante",
        "type": "Gelo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Um feixe térmico sub-zero capaz de congelar o oponente."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "144",
    "number": 144,
    "name": "Toxicor",
    "types": [
      "Venenoso",
      "Dragão"
    ],
    "stats": {
      "hp": 59,
      "atk": 97,
      "def": 50,
      "spAtk": 63,
      "spDef": 79,
      "spd": 52
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Venenoso/Dragão.",
    "lore": {
      "title": "Víbora Quimérica",
      "description": "Toxicor é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Venenoso.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/144.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Ferrão Tóxico",
        "type": "Venenoso",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Espeta o alvo injetando toxinas paralisantes imediatas."
      },
      {
        "name": "Bomba de Lodo",
        "type": "Venenoso",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Arremessa lodo púrpura cáustico que intoxica o rival."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "145",
    "number": 145,
    "name": "Chronomind",
    "types": [
      "Psíquico",
      "Terra"
    ],
    "stats": {
      "hp": 60,
      "atk": 100,
      "def": 55,
      "spAtk": 70,
      "spDef": 90,
      "spd": 65
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Psíquico/Terra.",
    "lore": {
      "title": "Ampulheta Arcana",
      "description": "Chronomind é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Psíquico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/145.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Mental",
        "type": "Psíquico",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Projeta ondas de força psíquica focalizadas na mente adversária."
      },
      {
        "name": "Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Manipula o oponente com telecinese violenta e arremesso sísmico."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "146",
    "number": 146,
    "name": "Bastion",
    "types": [
      "Aço",
      "Fada"
    ],
    "stats": {
      "hp": 61,
      "atk": 103,
      "def": 60,
      "spAtk": 77,
      "spDef": 51,
      "spd": 78
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Aço/Fada.",
    "lore": {
      "title": "Fortaleza Encantada",
      "description": "Bastion é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Aço.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/146.png",
    "habitats": [
      "cidade-fazenda"
    ],
    "moves": [
      {
        "name": "Garra de Metal",
        "type": "Aço",
        "category": "Físico",
        "power": 50,
        "accuracy": 95,
        "pp": 35,
        "description": "Ataca com garras duras como tungstênio, podendo aumentar seu ataque."
      },
      {
        "name": "Cabeçada Férrea",
        "type": "Aço",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Investe com crânio blindado de aço, desestabilizando o oponente."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "147",
    "number": 147,
    "name": "Worldtree",
    "types": [
      "Planta",
      "Terra"
    ],
    "stats": {
      "hp": 62,
      "atk": 51,
      "def": 65,
      "spAtk": 84,
      "spDef": 62,
      "spd": 91
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Planta/Terra.",
    "lore": {
      "title": "Árvore do Mundo",
      "description": "Worldtree é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Planta.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/147.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Chicote de Vinha",
        "type": "Planta",
        "category": "Físico",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "description": "Chicoteia o oponente rapidamente com cipós flexíveis."
      },
      {
        "name": "Folha Navalha",
        "type": "Planta",
        "category": "Físico",
        "power": 55,
        "accuracy": 95,
        "pp": 25,
        "description": "Dispara folhas afiadas com grande chance de acerto crítico."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "148",
    "number": 148,
    "name": "Supernova",
    "types": [
      "Fogo",
      "Elétrico"
    ],
    "stats": {
      "hp": 63,
      "atk": 54,
      "def": 70,
      "spAtk": 91,
      "spDef": 73,
      "spd": 44
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fogo/Elétrico.",
    "lore": {
      "title": "Estrela Incandescente",
      "description": "Supernova é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fogo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/148.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Brasa Veloz",
        "type": "Fogo",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara fagulhas incandescentes que podem queimar o oponente."
      },
      {
        "name": "Lança-Chamas",
        "type": "Fogo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Uma torrente intensa de fogo ardente contra o alvo."
      },
      {
        "name": "Trovoada Ancestral",
        "type": "Elétrico",
        "category": "Especial",
        "power": 110,
        "accuracy": 70,
        "pp": 10,
        "description": "Descarga celestial estrondosa que cai dos céus."
      },
      {
        "name": "Faísca Veloz",
        "type": "Elétrico",
        "category": "Físico",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Investida eletrizada em altíssima velocidade."
      }
    ]
  },
  {
    "id": "149",
    "number": 149,
    "name": "Oceanus",
    "types": [
      "Água",
      "Terra"
    ],
    "stats": {
      "hp": 64,
      "atk": 57,
      "def": 75,
      "spAtk": 98,
      "spDef": 84,
      "spd": 57
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Água/Terra.",
    "lore": {
      "title": "Senhor dos Mares",
      "description": "Oceanus é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Água.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/149.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Pistola d'Água",
        "type": "Água",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "description": "Dispara um jato pressurizado e cristalino."
      },
      {
        "name": "Hidrobomba",
        "type": "Água",
        "category": "Especial",
        "power": 110,
        "accuracy": 80,
        "pp": 5,
        "description": "Um canhão torrencial de água sob extrema pressão."
      },
      {
        "name": "Força da Terra",
        "type": "Terra",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "O solo abaixo do inimigo erupciona com poder elemental."
      },
      {
        "name": "Escavação",
        "type": "Terra",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Cava sob a terra no primeiro turno e ataca de surpresa no segundo."
      }
    ]
  },
  {
    "id": "150",
    "number": 150,
    "name": "Raiden",
    "types": [
      "Elétrico",
      "Fantasma"
    ],
    "stats": {
      "hp": 65,
      "atk": 60,
      "def": 80,
      "spAtk": 50,
      "spDef": 45,
      "spd": 70
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Elétrico/Fantasma.",
    "lore": {
      "title": "Relâmpago Fantasma",
      "description": "Raiden é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Elétrico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/150.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Choque do Trovão",
        "type": "Elétrico",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Descarrega eletricidade estática que pode paralisar o adversário."
      },
      {
        "name": "Raio Relâmpago",
        "type": "Elétrico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 15,
        "description": "Um relâmpago de alta voltagem atinge diretamente o oponente."
      },
      {
        "name": "Garra Sombria",
        "type": "Fantasma",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Arranca a energia vital do adversário com garras espectrais."
      },
      {
        "name": "Fogo Fátuo",
        "type": "Fantasma",
        "category": "Suporte",
        "accuracy": 85,
        "pp": 15,
        "description": "Lança chamas azuladas sobrenaturais que queimam o alvo."
      }
    ]
  },
  {
    "id": "151",
    "number": 151,
    "name": "Pangaea",
    "types": [
      "Terra",
      "Pedra"
    ],
    "stats": {
      "hp": 66,
      "atk": 63,
      "def": 85,
      "spAtk": 57,
      "spDef": 56,
      "spd": 83
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Terra/Pedra.",
    "lore": {
      "title": "Continente Primordial",
      "description": "Pangaea é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Terra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/151.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Tiro de Lama",
        "type": "Terra",
        "category": "Especial",
        "power": 55,
        "accuracy": 95,
        "pp": 15,
        "description": "Dispara lama espessa que reduz a mobilidade do rival."
      },
      {
        "name": "Terremoto",
        "type": "Terra",
        "category": "Físico",
        "power": 100,
        "accuracy": 100,
        "pp": 10,
        "description": "Provoca uma fratura sísmica devastadora que abala todo o terreno."
      },
      {
        "name": "Borda de Pedra",
        "type": "Pedra",
        "category": "Físico",
        "power": 100,
        "accuracy": 80,
        "pp": 5,
        "description": "Espeta o rival com estacas pontiagudas de granito."
      },
      {
        "name": "Gema do Poder",
        "type": "Pedra",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Dispara feixes de luz mística refletidos por gemas de Joia."
      }
    ]
  },
  {
    "id": "152",
    "number": 152,
    "name": "Meteora",
    "types": [
      "Pedra",
      "Fogo"
    ],
    "stats": {
      "hp": 67,
      "atk": 66,
      "def": 90,
      "spAtk": 64,
      "spDef": 67,
      "spd": 96
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Pedra/Fogo.",
    "lore": {
      "title": "Asteroide em Queda",
      "description": "Meteora é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Pedra.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/152.png",
    "habitats": [
      "ilha-caldeira"
    ],
    "moves": [
      {
        "name": "Lança-Rochas",
        "type": "Pedra",
        "category": "Físico",
        "power": 50,
        "accuracy": 90,
        "pp": 15,
        "description": "Arremessa fragmentos afiados de rocha contra o alvo."
      },
      {
        "name": "Deslizamento de Pedras",
        "type": "Pedra",
        "category": "Físico",
        "power": 75,
        "accuracy": 90,
        "pp": 10,
        "description": "Faz rochedos caírem sobre o oponente, podendo fazê-lo hesitar."
      },
      {
        "name": "Roda de Fogo",
        "type": "Fogo",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "O usuário se envolve em chamas e investe em rotação."
      },
      {
        "name": "Explosão de Fogo",
        "type": "Fogo",
        "category": "Especial",
        "power": 110,
        "accuracy": 85,
        "pp": 5,
        "description": "Uma explosão colossal em formato de kanji incandescente."
      }
    ]
  },
  {
    "id": "153",
    "number": 153,
    "name": "Stratos",
    "types": [
      "Voador",
      "Dragão"
    ],
    "stats": {
      "hp": 68,
      "atk": 69,
      "def": 95,
      "spAtk": 71,
      "spDef": 78,
      "spd": 49
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Voador/Dragão.",
    "lore": {
      "title": "Guardião da Estratosfera",
      "description": "Stratos é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Voador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/153.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Ataque de Asa",
        "type": "Voador",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 35,
        "description": "Golpeia o rival com asas robustas abertas."
      },
      {
        "name": "Talho Aéreo",
        "type": "Voador",
        "category": "Especial",
        "power": 75,
        "accuracy": 95,
        "pp": 15,
        "description": "Lâminas de ar comprimido que podem atordoar o rival."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "154",
    "number": 154,
    "name": "Chrysalis-Rei",
    "types": [
      "Inseto",
      "Dragão"
    ],
    "stats": {
      "hp": 69,
      "atk": 72,
      "def": 45,
      "spAtk": 78,
      "spDef": 89,
      "spd": 62
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Inseto/Dragão.",
    "lore": {
      "title": "Rei dos Hexápodes",
      "description": "Chrysalis-Rei é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Inseto.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/154.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Fio de Seda",
        "type": "Inseto",
        "category": "Suporte",
        "accuracy": 95,
        "pp": 40,
        "description": "Lança teia viscosa que reduz bastante a velocidade inimiga."
      },
      {
        "name": "Tesoura X",
        "type": "Inseto",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Cruza garras e foices afiadas cortando em padrão cruzado."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "155",
    "number": 155,
    "name": "Celestia",
    "types": [
      "Fada",
      "Dragão"
    ],
    "stats": {
      "hp": 70,
      "atk": 75,
      "def": 50,
      "spAtk": 85,
      "spDef": 50,
      "spd": 75
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fada/Dragão.",
    "lore": {
      "title": "Guardiã Celestial",
      "description": "Celestia é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fada.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/155.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Vento de Fadas",
        "type": "Fada",
        "category": "Especial",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Sopra uma brisa mágica repleta de faíscas cintilantes."
      },
      {
        "name": "Clarão Mágico",
        "type": "Fada",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 20,
        "description": "Irradia um clarão potente e deslumbrante de energia feérica."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "156",
    "number": 156,
    "name": "Voidwalker",
    "types": [
      "Noturno",
      "Psíquico"
    ],
    "stats": {
      "hp": 71,
      "atk": 78,
      "def": 55,
      "spAtk": 92,
      "spDef": 61,
      "spd": 88
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Noturno/Psíquico.",
    "lore": {
      "title": "Caminhante do Vazio",
      "description": "Voidwalker é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Noturno.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/156.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Mordida Sombria",
        "type": "Noturno",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "Presas imbuídas de trevas que podem intimidar o oponente."
      },
      {
        "name": "Pulso Sombrio",
        "type": "Noturno",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Libera uma onda de pensamentos terríveis e energia obscura."
      },
      {
        "name": "Choque Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Materializa ondas psíquicas que causam dano físico à vítima."
      },
      {
        "name": "Barreira de Luz",
        "type": "Psíquico",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 30,
        "description": "Ergue um escudo prismático que amortece ataques especiais por turnos."
      }
    ]
  },
  {
    "id": "158",
    "number": 158,
    "name": "Bahamut",
    "types": [
      "Dragão",
      "Fogo"
    ],
    "stats": {
      "hp": 73,
      "atk": 84,
      "def": 65,
      "spAtk": 51,
      "spDef": 83,
      "spd": 54
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Dragão/Fogo.",
    "lore": {
      "title": "Rei dos Dragões Antigos",
      "description": "Bahamut é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Dragão.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/158.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Fôlego do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 60,
        "accuracy": 100,
        "pp": 20,
        "description": "Expele um bafo místico ardente que pode paralisar o oponente."
      },
      {
        "name": "Garra de Dragão",
        "type": "Dragão",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Rasga o adversário com garras afiadas como diamantes dracônicos."
      },
      {
        "name": "Roda de Fogo",
        "type": "Fogo",
        "category": "Físico",
        "power": 60,
        "accuracy": 100,
        "pp": 25,
        "description": "O usuário se envolve em chamas e investe em rotação."
      },
      {
        "name": "Explosão de Fogo",
        "type": "Fogo",
        "category": "Especial",
        "power": 110,
        "accuracy": 85,
        "pp": 5,
        "description": "Uma explosão colossal em formato de kanji incandescente."
      }
    ]
  },
  {
    "id": "159",
    "number": 159,
    "name": "Warlord",
    "types": [
      "Lutador",
      "Dragão"
    ],
    "stats": {
      "hp": 74,
      "atk": 87,
      "def": 70,
      "spAtk": 58,
      "spDef": 94,
      "spd": 67
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Lutador/Dragão.",
    "lore": {
      "title": "General Supremo de Joia",
      "description": "Warlord é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Lutador.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/159.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Golpe de Karatê",
        "type": "Lutador",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Desfere um corte marcial rápido com a lâmina da mão."
      },
      {
        "name": "Soco Focado",
        "type": "Lutador",
        "category": "Físico",
        "power": 150,
        "accuracy": 100,
        "pp": 20,
        "description": "Concentra todo o foco mental para um impacto devastador."
      },
      {
        "name": "Pulso do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 85,
        "accuracy": 100,
        "pp": 10,
        "description": "Abre a boca e dispara uma esfera colossal de choque de choque primordial."
      },
      {
        "name": "Meteoro Dracônico",
        "type": "Dragão",
        "category": "Especial",
        "power": 130,
        "accuracy": 90,
        "pp": 5,
        "description": "Invoca cometas incandescentes do espaço sobre o campo de combate."
      }
    ]
  },
  {
    "id": "160",
    "number": 160,
    "name": "Necromancer",
    "types": [
      "Fantasma",
      "Psíquico"
    ],
    "stats": {
      "hp": 75,
      "atk": 90,
      "def": 75,
      "spAtk": 65,
      "spDef": 55,
      "spd": 80
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Fantasma/Psíquico.",
    "lore": {
      "title": "Conjurador dos Eons",
      "description": "Necromancer é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Fantasma.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/160.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Espectral",
        "type": "Fantasma",
        "category": "Especial",
        "power": 75,
        "accuracy": 100,
        "pp": 15,
        "description": "Dispara uma emanação de almas e espectros antigos de Joia."
      },
      {
        "name": "Bola Sombria",
        "type": "Fantasma",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Arremessa uma massa de matéria ectoplasmática no adversário."
      },
      {
        "name": "Choque Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Materializa ondas psíquicas que causam dano físico à vítima."
      },
      {
        "name": "Barreira de Luz",
        "type": "Psíquico",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 30,
        "description": "Ergue um escudo prismático que amortece ataques especiais por turnos."
      }
    ]
  },
  {
    "id": "161",
    "number": 161,
    "name": "Permafrost",
    "types": [
      "Gelo",
      "Aço"
    ],
    "stats": {
      "hp": 76,
      "atk": 93,
      "def": 80,
      "spAtk": 72,
      "spDef": 66,
      "spd": 93
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Gelo/Aço.",
    "lore": {
      "title": "Glaciar Eterno",
      "description": "Permafrost é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Gelo.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/161.png",
    "habitats": [
      "costa-congelada"
    ],
    "moves": [
      {
        "name": "Caco de Gelo",
        "type": "Gelo",
        "category": "Físico",
        "power": 40,
        "accuracy": 100,
        "pp": 30,
        "description": "Lança fragmentos afiados de gelo com prioridade máxima."
      },
      {
        "name": "Raio Congelante",
        "type": "Gelo",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Um feixe térmico sub-zero capaz de congelar o oponente."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "162",
    "number": 162,
    "name": "Pestilence",
    "types": [
      "Venenoso",
      "Noturno"
    ],
    "stats": {
      "hp": 77,
      "atk": 96,
      "def": 85,
      "spAtk": 79,
      "spDef": 77,
      "spd": 46
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Venenoso/Noturno.",
    "lore": {
      "title": "Sombra Tóxica",
      "description": "Pestilence é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Venenoso.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/162.png",
    "habitats": [
      "floresta-sombria"
    ],
    "moves": [
      {
        "name": "Ferrão Tóxico",
        "type": "Venenoso",
        "category": "Físico",
        "power": 50,
        "accuracy": 100,
        "pp": 25,
        "description": "Espeta o alvo injetando toxinas paralisantes imediatas."
      },
      {
        "name": "Bomba de Lodo",
        "type": "Venenoso",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Arremessa lodo púrpura cáustico que intoxica o rival."
      },
      {
        "name": "Garra Noturna",
        "type": "Noturno",
        "category": "Físico",
        "power": 70,
        "accuracy": 100,
        "pp": 15,
        "description": "Desfere um arranhão sorrateiro de grande chance crítica."
      },
      {
        "name": "Emboscada Fatal",
        "type": "Noturno",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 5,
        "description": "Ataca pelas costas se o rival estiver preparando um movimento."
      }
    ]
  },
  {
    "id": "163",
    "number": 163,
    "name": "Genesis",
    "types": [
      "Psíquico",
      "Fada"
    ],
    "stats": {
      "hp": 78,
      "atk": 99,
      "def": 90,
      "spAtk": 86,
      "spDef": 88,
      "spd": 59
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Psíquico/Fada.",
    "lore": {
      "title": "Origem da Harmonia",
      "description": "Genesis é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Psíquico.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/163.png",
    "habitats": [
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Raio Mental",
        "type": "Psíquico",
        "category": "Especial",
        "power": 65,
        "accuracy": 100,
        "pp": 20,
        "description": "Projeta ondas de força psíquica focalizadas na mente adversária."
      },
      {
        "name": "Psíquico",
        "type": "Psíquico",
        "category": "Especial",
        "power": 90,
        "accuracy": 100,
        "pp": 10,
        "description": "Manipula o oponente com telecinese violenta e arremesso sísmico."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  },
  {
    "id": "164",
    "number": 164,
    "name": "Aethelgard",
    "types": [
      "Dragão",
      "Aço"
    ],
    "stats": {
      "hp": 79,
      "atk": 102,
      "def": 95,
      "spAtk": 93,
      "spDef": 49,
      "spd": 72
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Dragão/Aço.",
    "lore": {
      "title": "Guardião Supremo de Joia",
      "description": "Aethelgard é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Dragão.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/164.png",
    "habitats": [
      "vale-dos-dragoes"
    ],
    "moves": [
      {
        "name": "Fôlego do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 60,
        "accuracy": 100,
        "pp": 20,
        "description": "Expele um bafo místico ardente que pode paralisar o oponente."
      },
      {
        "name": "Garra de Dragão",
        "type": "Dragão",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Rasga o adversário com garras afiadas como diamantes dracônicos."
      },
      {
        "name": "Canhão de Luz",
        "type": "Aço",
        "category": "Especial",
        "power": 80,
        "accuracy": 100,
        "pp": 10,
        "description": "Reúne toda a reflexão metálica de seu corpo em um raio brilhante."
      },
      {
        "name": "Defesa Férrea",
        "type": "Aço",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 15,
        "description": "Enrijece o corpo em placas duras de aço, dobrando a defesa física."
      }
    ]
  },
  {
    "id": "164OF",
    "number": 164,
    "name": "Aethelgard (Forma Origem)",
    "types": [
      "Dragão",
      "Fada"
    ],
    "stats": {
      "hp": 79,
      "atk": 102,
      "def": 95,
      "spAtk": 93,
      "spDef": 49,
      "spd": 72
    },
    "firstAppearance": "Catalogado nas expedições históricas através dos recantos da Região de Joia. Apresenta comportamento afim com o elemento Dragão/Fada.",
    "lore": {
      "title": "A Essência Primordial de Joia",
      "description": "Aethelgard (Forma Origem) é conhecido por dominar as energias naturais de seu habitat. Treinadores experientes admiram sua compostura em combate e lealdade incontestável.",
      "curiosities": [
        "Reage intensamente a cristais e pedras com ressonância de Dragão.",
        "Seus sentidos aguçados permitem pressentir tempestades elementais antes de acontecerem.",
        "Costuma descansar em locais seguros compartilhando calor com companheiros de espécie."
      ]
    },
    "artwork": "./artworks/164OF.png",
    "habitats": [
      "vale-dos-dragoes",
      "vilarejo-das-almas"
    ],
    "moves": [
      {
        "name": "Fôlego do Dragão",
        "type": "Dragão",
        "category": "Especial",
        "power": 60,
        "accuracy": 100,
        "pp": 20,
        "description": "Expele um bafo místico ardente que pode paralisar o oponente."
      },
      {
        "name": "Garra de Dragão",
        "type": "Dragão",
        "category": "Físico",
        "power": 80,
        "accuracy": 100,
        "pp": 15,
        "description": "Rasga o adversário com garras afiadas como diamantes dracônicos."
      },
      {
        "name": "Luz Lunar",
        "type": "Fada",
        "category": "Suporte",
        "accuracy": 100,
        "pp": 5,
        "description": "Canaliza o luar da noite para regenerar metade dos pontos de vida."
      },
      {
        "name": "Explosão Lunar",
        "type": "Fada",
        "category": "Especial",
        "power": 95,
        "accuracy": 100,
        "pp": 15,
        "description": "Pede bênção à lua para concentrar poder feérico destruidor."
      }
    ]
  }
];
