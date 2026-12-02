import { Monster } from '../types';

export const MONSTERS_DATA: Monster[] = [
  {
    "id": "001",
    "number": 1,
    "name": "Fangh",
    "subtitle": "Filhote de Lobo",
    "gender": "M",
    "types": [
      "Planta",
      "Noturno"
    ],
    "stats": {
      "hp": 45,
      "atk": 50,
      "def": 43,
      "spAtk": 40,
      "spDef": 35,
      "spd": 50
    },
    "abilities": [
      "Overgrow",
      "Moxie"
    ],
    "artwork": "./artworks/001.png",
    "lore": {
      "title": "Filhote de Lobo",
      "description": "A primeira e mais jovem evolução dos machos da espécie, os Fanghs, são conhecidos por terem mais energia do que tamanho e por serem animais extremamente sociáveis e extrovertidos, tanto com suas alcateias quanto com seus treinadores.\n\nDevido ao imenso tamanho da Floresta Escura, a principal região onde são encontrados, e à hierarquia pela qual vivem dentro de seus bandos, a espécie é uma das mais numerosas do continente.\n\nEsses fatores facilitam a domesticação e procriação deles para uso privado por treinadores, tornando a escolha deles como um dos três iniciais da Região Joia extremamente fácil.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "004"
  },
  {
    "id": "002",
    "number": 2,
    "name": "Uhivo",
    "subtitle": "Lobo Adolescente",
    "gender": "M",
    "types": [
      "Planta",
      "Noturno"
    ],
    "stats": {
      "hp": 60,
      "atk": 75,
      "def": 70,
      "spAtk": 57,
      "spDef": 53,
      "spd": 70
    },
    "abilities": [
      "Overgrow",
      "Moxie"
    ],
    "artwork": "./artworks/002.png",
    "lore": {
      "title": "Lobo Adolescente",
      "description": "A forma evoluída dos machos da espécie, Uhivo, começa a se diferenciar dos outros membros de sua alcateia ao assumirem o papel de caçador e terem hábitos noturnos, normalmente caçando à noite junto de outros Uhivos e do Fenrir da alcateia, passando o dia inteiro dormindo.\n\nAo acompanhar os treinadores, eles se mostram companheiros extremamente leais, ficando de guarda quando seus treinadores vão dormir à noite e protegendo-os de qualquer tipo de inimigo, não importa a diferença de tamanho ou poder.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "005"
  },
  {
    "id": "003",
    "number": 3,
    "name": "Fenrir",
    "subtitle": "Guardião da Floresta Escura",
    "gender": "M",
    "types": [
      "Planta",
      "Noturno"
    ],
    "stats": {
      "hp": 80,
      "atk": 125,
      "def": 90,
      "spAtk": 75,
      "spDef": 70,
      "spd": 90
    },
    "abilities": [
      "Overgrow",
      "Moxie"
    ],
    "artwork": "./artworks/003.png",
    "lore": {
      "title": "Guardião da Floresta Escura",
      "description": "A forma final dos machos da espécie, Fenrirs, são criaturas que comandam extremo poder e respeito dos outros monstros que habitam suas florestas.\n\nApesar de gostarem de qualquer região florestada que seja escura, o título de Guardião da Floresta Escura vem de seu habitat mais comum na Região Joia, onde são o ápice dos predadores na mesma.\n\nCada alcateia sempre possui somente um Fenrir por vez, com a posição de líder sendo desafiada sempre que um Uhivo evolui e os dois lutam pela liderança da mesma.\n\nO perdedor, se não for morto durante a luta, é forçado a abandonar o grupo em busca de um novo.\n\nNo entanto, alguns Fenrirs são tão velhos quando isso acontece que não é possível para eles conquistarem um novo bando e, por isso, é possível, apesar de raro, encontrar Fenrirs solitários que não têm um lar próprio (esses sendo extremamente perigosos, pois um Fenrir velho não tem a idade avançada por pura sorte).",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "006"
  },
  {
    "id": "004",
    "number": 4,
    "name": "Fangh",
    "subtitle": "Filhote de Lobo",
    "gender": "F",
    "types": [
      "Planta",
      "Psíquico"
    ],
    "stats": {
      "hp": 45,
      "atk": 35,
      "def": 40,
      "spAtk": 50,
      "spDef": 45,
      "spd": 50
    },
    "abilities": [
      "Overgrow",
      "Adaptability"
    ],
    "artwork": "./artworks/004.png",
    "lore": {
      "title": "Filhote de Lobo",
      "description": "Os filhotes das fêmeas da espécie são o completo oposto dos machos, sendo muito mais introvertidos e reservados do que seus irmãos.\n\nElas preferem passar a maior parte do tempo perto de suas mães, aprendendo a sobreviver sob o atento olhar das mesmas.\n\nQuando na posse de humanos, algumas pessoas interpretam esse comportamento mais distante como uma desculpa para chamá-las de criaturas frias, mas a verdade não poderia ser mais distante disso.\n\nAinda mais do que os machos da espécie, elas são criaturas extremamente leais, que amam e adoram seus companheiros humanos com uma força pouco vista em outros lugares, fora e dentro do reino animal.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "001"
  },
  {
    "id": "005",
    "number": 5,
    "name": "Gardenia",
    "subtitle": "Lobo Adolescente",
    "gender": "F",
    "types": [
      "Planta",
      "Psíquico"
    ],
    "stats": {
      "hp": 60,
      "atk": 57,
      "def": 53,
      "spAtk": 75,
      "spDef": 70,
      "spd": 80
    },
    "abilities": [
      "Overgrow",
      "Adaptability"
    ],
    "artwork": "./artworks/005.png",
    "lore": {
      "title": "Lobo Adolescente",
      "description": "Quando as Fangh fêmeas evoluem para Gardenias, sua personalidade calma e serena as torna perfeitas caçadoras diurnas, capazes de atravessar a floresta atrás de presas sem fazer qualquer barulho.\n\nNão só isso, mas junto da Freya do bando, elas assumem a responsabilidade de vigias durante o dia, protegendo os filhotes da alcateia, bem como o Fenrir e Uhivos que estão dormindo.\n\nQuando acompanhando um treinador, elas são comumente apelidadas de “mães de viagem”, pois estão sempre cuidando e certificando-se de que seus donos estão dormindo e comendo adequadamente.\n\nNo entanto, não são menos ferozes do que Uhivos na defesa de seus mestres quando os oponentes aparecem, e por isso são muito apreciadas pelos mesmos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "002"
  },
  {
    "id": "006",
    "number": 6,
    "name": "Freya",
    "subtitle": "Loba Mágica",
    "gender": "F",
    "types": [
      "Planta",
      "Psíquico"
    ],
    "stats": {
      "hp": 85,
      "atk": 65,
      "def": 80,
      "spAtk": 125,
      "spDef": 85,
      "spd": 100
    },
    "abilities": [
      "Overgrow",
      "Adaptability"
    ],
    "artwork": "./artworks/006.png",
    "lore": {
      "title": "Loba Mágica",
      "description": "A evolução final das fêmeas da espécie, Freyas, são verdadeiras mestras da magia natural e uma força a ser temida dentro de seus bandos.\n\nApesar de a função de líder cair para os Fenrirs, não são raros os casos documentados onde uma luta entre Freyas alterou completamente a geografia da região.\n\nMuitas pessoas ficam surpresas ao escutar isso, mas esquecem que a defesa do bando fica a cargo delas durante o dia, enquanto os Uhivos e Fenrir dormem.\n\nQuando usadas por treinadores, elas são formidáveis oponentes, capazes de utilizar qualquer tipo de ataque elemental usando seus chifres e transformando o campo de batalha em seus próprios \"parques de caça particulares\".",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "003"
  },
  {
    "id": "007",
    "number": 7,
    "name": "Coggu",
    "subtitle": "Bebê Marcial",
    "gender": "M/F",
    "types": [
      "Fogo"
    ],
    "stats": {
      "hp": 47,
      "atk": 55,
      "def": 35,
      "spAtk": 35,
      "spDef": 30,
      "spd": 45
    },
    "abilities": [
      "Blaze",
      "No Guard"
    ],
    "artwork": "./artworks/007.png",
    "lore": {
      "title": "Bebê Marcial",
      "description": "O primeiro estágio da espécie, Coggu’s, possui força e energia capazes de pegar qualquer humano adulto desprevenido de surpresa e jogá-los no chão sem problemas.\n\nNa natureza, não é incomum ver todos os filhotes de um bando já com cicatrizes, pois estão sempre lutando entre si, tanto como uma forma de exercício quanto treino para suas caudas e pernas.\n\nOs treinadores que gostariam de adicionar um deles à sua equipe precisam estar preparados para irem dormir todas as noites cobertos de hematomas e músculos doloridos, devido ao poço de energia (aparentemente) infinito deles.\n\nQuando se locomovem através das grandes planícies do cerrado da Região Joia, eles e seus bandos são a vista mais comum. Só se lembre de não chegar muito perto se não quiser marcas de pata em toda a lataria de seu carro.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "008",
    "number": 8,
    "name": "Hipporu",
    "subtitle": "Amador Marcial",
    "gender": "M/F",
    "types": [
      "Fogo",
      "Lutador"
    ],
    "stats": {
      "hp": 60,
      "atk": 75,
      "def": 55,
      "spAtk": 55,
      "spDef": 40,
      "spd": 60
    },
    "abilities": [
      "Blaze",
      "No Guard"
    ],
    "artwork": "./artworks/008.png",
    "lore": {
      "title": "Amador Marcial",
      "description": "A segunda evolução da espécie é uma criatura bem mais solitária que sua forma mais jovem, pois, assim que evoluem, muitos Hipporus vão atrás de materiais para criar suas famosas luvas azuis (um rito de maturação e respeito dentro da espécie e dos bandos) que vão usar durante anos enquanto treinam diariamente até que seus punhos tenham força equivalente ou maior que suas pernas e cauda.\n\nMuitos deles acabam viajando para cidades e vilarejos atrás de artistas marciais humanos para desafiar e aprender com eles antes de voltarem para seus bandos.\n\nQuando acompanhando um treinador, não é incomum eles assumirem uma relação de Aprendiz e Mestre com o mesmo, sempre acordando antes do treinador para treinar e sempre o ajudando no que for possível (além de treinar).",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "009",
    "number": 9,
    "name": "Tyroo",
    "subtitle": "Mestre Marcial",
    "gender": "M/F",
    "types": [
      "Fogo",
      "Lutador"
    ],
    "stats": {
      "hp": 80,
      "atk": 125,
      "def": 70,
      "spAtk": 70,
      "spDef": 60,
      "spd": 80
    },
    "abilities": [
      "Blaze",
      "No Guard"
    ],
    "artwork": "./artworks/009.png",
    "lore": {
      "title": "Mestre Marcial",
      "description": "Os incontestáveis mestres de luta do reino animal (e alguns argumentam que além dele), a evolução final da espécie é um monstro formidável e que jamais deve ser subestimado, pois Tyroos apenas atingem essa evolução final após anos de treinamento e batalhas.\n\nEles são capazes de usar todos os seus membros para dispararem golpes devastadores contra qualquer oponente e em qualquer arena.\n\nTreinadores que foram capazes de treinar seus Coggu’s desde filhotes até essa evolução são mestres em seu próprio respeito, e Tyroo’s sob a tutela dos mesmos estão entre as criaturas mais fortes da Região Joia.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "010",
    "number": 10,
    "name": "Scally",
    "subtitle": "Bebê Escamoso",
    "gender": "M/F",
    "types": [
      "Água"
    ],
    "stats": {
      "hp": 52,
      "atk": 50,
      "def": 40,
      "spAtk": 43,
      "spDef": 40,
      "spd": 30
    },
    "abilities": [
      "Torrent",
      "Rough Skin"
    ],
    "artwork": "./artworks/010.png",
    "lore": {
      "title": "Bebê Escamoso",
      "description": "Um dos monstros mais comuns da Região Joia, especialmente em praias rochosas e grandes lagos, os ninhos de onde racham costumam conter em média 12 ovos.\n\nAssim que nascem, os Scallys estão por si só, devido ao fato de os pais adultos abandonarem o ninho assim que os ovos começam a rachar.\n\nEm função disso, eles são encontrados em abundância em praias de centros urbanos e dentro de parques, já que são animais curiosos por natureza e ficam fascinados com os humanos que vivem nessas regiões.\n\nPor serem tão fáceis de se encontrar e tão conhecidos pela população geral, foram escolhidos como parte do \"trio de iniciais\" da Região Joia.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "011",
    "number": 11,
    "name": "Brawlly",
    "subtitle": "Predador Escamoso",
    "gender": "M/F",
    "types": [
      "Água",
      "Dragão"
    ],
    "stats": {
      "hp": 70,
      "atk": 70,
      "def": 65,
      "spAtk": 70,
      "spDef": 65,
      "spd": 50
    },
    "abilities": [
      "Torrent",
      "Rough Skin"
    ],
    "artwork": "./artworks/011.png",
    "lore": {
      "title": "Predador Escamoso",
      "description": "A evolução dos Scally’s cresce não só em tamanho como também em ferocidade e “mal-humor”.\n\nChamados pelos biólogos da Região Jóia de “Os Bullys da Praia”, Brawlly’s passam tanto tempo caçando por comida quanto brigando com outros Brawlly’s, outros monstros, treinadores (e em alguns casos suas próprias imagens, caso se deparem com uma superfície espelhada).\n\nEles também são conhecidos por serem o estágio evolutivo onde a maioria dos treinadores desiste deles por se tornarem extremamente rabugentos e recusarem-se a obedecer ao treinador por não os reconhecerem (seja por força, respeito, habilidade ou autoridade), e os mesmos acabam sendo abandonados na rua, encontrando lares novos nos esgotos das cidades grandes ou como os “reis” de parques, o que acaba por causar diversos problemas para essas áreas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "012",
    "number": 12,
    "name": "Scamator",
    "subtitle": "Soberano Escamoso",
    "gender": "M/F",
    "types": [
      "Água",
      "Dragão"
    ],
    "stats": {
      "hp": 100,
      "atk": 110,
      "def": 90,
      "spAtk": 100,
      "spDef": 90,
      "spd": 70
    },
    "abilities": [
      "Torrent",
      "Rough Skin"
    ],
    "artwork": "./artworks/012.png",
    "lore": {
      "title": "Soberano Escamoso",
      "description": "A evolução final da linha, Scamators, são conhecidos por serem os “Lordes Tiranos de seus próprios feudos”, sejam esses feudos os sistemas de esgoto de grandes cidades, cavernas dentro de montanhas, praias ou lagos inteiros.\n\nSão criaturas extremamente orgulhosas e temperamentais com aqueles que entram em seus territórios sem lhes trazer alguma oferenda. Em razão disso, são alguns dos monstros mais raros de se encontrar na equipe de treinadores, pois constantemente desafiam os mesmos em testes de força e autoridade.\n\nQuanto mais velho o Scamator, pior esse comportamento, já que eles nunca param de crescer. Com alguns vivendo até 90 anos na natureza e mais de 100 em cativeiro, qualquer treinador que tenha um deles em sua equipe é um oponente a ser temido.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "013",
    "number": 13,
    "name": "Larveta",
    "subtitle": "Larva Doce",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Fada"
    ],
    "stats": {
      "hp": 32,
      "atk": 30,
      "def": 20,
      "spAtk": 25,
      "spDef": 20,
      "spd": 22
    },
    "abilities": [
      "Honey Gather",
      "Tinted Lens",
      "Aroma Veil"
    ],
    "artwork": "./artworks/013.png",
    "lore": {
      "title": "Larva Doce",
      "description": "O primeiro estágio evolutivo das Bravatas, essas pequenas criaturas, se preocupam apenas com duas coisas: procurar comida e comer em preparação para suas futuras evoluções.\n\nEm função disso, elas acabam se tornando um risco ambiental para certos lugares, por serem tão vorazes e evoluírem e se reproduzirem com tamanha velocidade e eficácia que são capazes de dizimar uma floresta inteira em questão de semanas.\n\nFelizmente, o feromônio que as fêmeas desenvolveram para atrair machos para o acasalamento também atrai a atenção de certos monstros pássaros que são despachados com frequência por prefeituras e outros órgãos governamentais nas áreas que apresentam o risco de infestação para ajudar com o controle da população.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "014",
    "number": 14,
    "name": "Caska",
    "subtitle": "Casulo Doce",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Fada"
    ],
    "stats": {
      "hp": 56,
      "atk": 30,
      "def": 82,
      "spAtk": 25,
      "spDef": 62,
      "spd": 22
    },
    "abilities": [
      "Honey Gather",
      "Tinted Lens",
      "Aroma Veil"
    ],
    "artwork": "./artworks/014.png",
    "lore": {
      "title": "Casulo Doce",
      "description": "Larvetas evoluem para esta forma após algumas semanas de constante consumo de matéria orgânica e ao pressentirem que estão prestes a evoluir, se enterram debaixo de grandes pedras ou dentro de troncos de árvores, e nas que vivem em cidades, até mesmo dentro do concreto de prédios ou dentro de carros abandonados.\n\nEsse comportamento existe apesar do fato de que a carapaça que cobre o seu corpo inteiro é um isolante térmico excelente (tão bom que é a base de casacos, barracas e produtos de construção) e tão resistente quanto concreto. Isso se dá ao fato de que a carapaça das Caskas é proporcionalmente mais forte, baseado no quanto de matéria orgânica que ela comeu antes de evoluir de uma Larveta, sendo as maiores delas consideradas \"Praticamente Impregnáveis\" por especialistas em Monstros Insetos.\n\nApesar disso, muitos predadores na natureza caçam as Caskas menores para poderem levar seus corpos inativos para lugares apropriados, onde esperam que evoluam para Bravatas e tentam a sorte em comê-las.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "015",
    "number": 15,
    "name": "Bravata",
    "subtitle": "Borboleta Calmante",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Fada"
    ],
    "stats": {
      "hp": 70,
      "atk": 62,
      "def": 62,
      "spAtk": 110,
      "spDef": 82,
      "spd": 95
    },
    "abilities": [
      "Honey Gather",
      "Tinted Lens",
      "Aroma Veil"
    ],
    "artwork": "./artworks/015.png",
    "lore": {
      "title": "Borboleta Calmante",
      "description": "Bravatas são o estágio final de sua linha evolutiva, conhecidas pelo cheiro doce que soltam pelo ar enquanto voam tranquilamente pelas florestas onde moram.\n\nO mesmo cheiro se torna uma mistura aterrorizante de agentes químicos que induzem a paralisia, sonolência e confusão em qualquer monstro ou treinador infeliz o suficiente para assustar ou enraivecer uma delas na natureza.\n\nQuando adestradas e treinadas, elas são utilizadas por fazendeiros de flores para facilitar e melhorar a produção de pólen e seiva de várias flores e árvores, na produção de uma geleia muito famosa e popular na Região Joia.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "016",
    "number": 16,
    "name": "Biko",
    "subtitle": "Pequeno Beija-Flor",
    "gender": "M/F",
    "types": [
      "Voador"
    ],
    "stats": {
      "hp": 40,
      "atk": 50,
      "def": 32,
      "spAtk": 50,
      "spDef": 25,
      "spd": 75
    },
    "abilities": [
      "Keen Eye",
      "Immunity",
      "Protean"
    ],
    "artwork": "./artworks/016.png",
    "lore": {
      "title": "Pequeno Beija-Flor",
      "description": "Uma das primeiras lições que os treinadores da região aprendem é que não é nada fácil capturar um Biko. Por serem muito rápidos e possuírem a habilidade única de controlar com precisão a direção de seu voo, conseguem escapar de seus diversos predadores com grande frequência. Os mais velhos dizem que só existem duas maneiras de surpreender esses bichinhos: quando colocam a cabeça dentro de uma flor ou quando estão dormindo.\n\nEmbora seus corpos sejam pequenos e fisicamente frágeis, eles têm um dos sistemas imunológicos mais eficientes entre todas as espécies conhecidas. Sua saúde de ferro, aliada ao alto controle de temperatura interna, torna esse passarinho o ser mais adaptável da região, podendo viver em áreas de frio ou calor extremos sem muita dificuldade.\n\nToda essa adaptabilidade vem com um preço. Os Biko precisam se alimentar muito para manter seu consumo de energia e, ainda assim, continuar crescendo para atingir o próximo estágio evolutivo.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "017",
    "number": 17,
    "name": "Razza",
    "subtitle": "Pássaro Rasante",
    "gender": "M/F",
    "types": [
      "Voador"
    ],
    "stats": {
      "hp": 73,
      "atk": 85,
      "def": 63,
      "spAtk": 100,
      "spDef": 53,
      "spd": 105
    },
    "abilities": [
      "Keen Eye",
      "Immunity",
      "Protean"
    ],
    "artwork": "./artworks/017.png",
    "lore": {
      "title": "Pássaro Rasante",
      "description": "Quando atingem a forma de Razza, esses monstrinhos deixam de se comportar como presas e passam a lutar por comida e território. Como mantêm boa parte da necessidade energética de sua forma anterior, os Razza são conhecidos por estarem em constantes brigas com espécies oportunistas que tentam roubar suas presas ou invadir seus territórios.\n\nComo os próprios Biko são extremamente independentes, os Razza adultos passam poucos dias cuidando do ninho após o nascimento dos filhotes e não costumam construir estruturas muito elaboradas para isso. Seu foco está inteiramente em procurar lugares com uma boa oferta de alimentos fáceis, para que seus filhotes cresçam sozinhos com tudo de que precisam.\n\nMuitos pesquisadores se surpreendem com a capacidade de adaptação dos Razza adultos. Dependendo da região onde vivem, eles podem ser imunes aos venenos de espécies locais ou adaptar sua penugem a temperaturas extremas. Eles também são capazes de aprender variados ataques de diferentes tipos para caçar melhor as presas disponíveis nas proximidades. Não é à toa que esta é a espécie não-insetoide mais comum e numerosa em toda a região.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "018",
    "number": 18,
    "name": "Larvillah",
    "subtitle": "Larva Estática",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Elétrico"
    ],
    "stats": {
      "hp": 34,
      "atk": 36,
      "def": 23,
      "spAtk": 43,
      "spDef": 28,
      "spd": 25
    },
    "abilities": [
      "Static",
      "Swarm",
      "Electric Surge"
    ],
    "artwork": "./artworks/018.png",
    "lore": {
      "title": "Larva Estática",
      "description": "Monstros solitários por natureza, as Larvillahs passam a maior parte do tempo procurando por comida no chão da floresta, seu pelo brilhante servindo como um aviso para qualquer predador que quiser tentar a sua sorte, pois o mesmo pelo acumula uma grande quantidade de eletricidade estática ao raspar nas folhas e gravetos.\n\nEssa carga é depois usada por eles e transformada em energia, consumida durante o sono. Acredita-se que isso é feito porque as Larvillahs não são imunes à própria eletricidade que produzem e precisam liberá-la ou correm o risco de se auto eletrocutar.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "019",
    "number": 19,
    "name": "Favoh",
    "subtitle": "Inseto Bateria",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Elétrico"
    ],
    "stats": {
      "hp": 50,
      "atk": 56,
      "def": 80,
      "spAtk": 63,
      "spDef": 70,
      "spd": 30
    },
    "abilities": [
      "Static",
      "Swarm",
      "Electric Surge"
    ],
    "artwork": "./artworks/019.png",
    "lore": {
      "title": "Inseto Bateria",
      "description": "Favohs são criaturas curiosas, pois ocorrem somente depois de uma Larvillah passar muito tempo no mesmo ninho, despejando a eletricidade estática que acumulou durante o dia dentro de si e do ninho.\n\nOs dois acabam por se fundir e evoluir para um Favoh. Conhecidos como \"baterias naturais\", Favohs são capazes de guardar enormes quantidades de eletricidade dentro de seus corpos, energia que eles utilizam para \"caçar\" ao transformar seus ninhos em grandes armadilhas.\n\nEles fazem isso emitindo sinais elétricos no ar, transmitidos por seus milhares de pelos, que atraem suas presas para o ninho e então as eletrocutam e lentamente as consomem.\n\nIsso os torna especialmente perigosos, pois estão constantemente mandando sinais elétricos que atrapalham o funcionamento de bússolas, computadores e GPSs. Um passo em falso perto de uma árvore na floresta para um montanhista perdido pode se mostrar fatal ao cair dentro do ninho de um Favoh e sua teia elétrica.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "020",
    "number": 20,
    "name": "Rayvah",
    "subtitle": "Zumbido Mortal",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Elétrico"
    ],
    "stats": {
      "hp": 65,
      "atk": 85,
      "def": 40,
      "spAtk": 100,
      "spDef": 55,
      "spd": 110
    },
    "abilities": [
      "Static",
      "Swarm",
      "Electric Surge"
    ],
    "artwork": "./artworks/020.png",
    "lore": {
      "title": "Zumbido Mortal",
      "description": "O estágio final da linha evolutiva, Rayvahs, são criaturas extremamente perigosas e territoriais. Fazendo seus ninhos dentro de cavernas ou grandes árvores ocas, elas atacam qualquer monstro ou treinador idiota o suficiente para entrar dentro de seu território.\n\nApesar de não serem maiores do que uma criança humana, elas são capazes de lutar e derrotar monstros de magnitudes de vezes maiores e mais pesados do que elas mesmas.\n\nEsses monstros são capazes disso em função de sua absurda velocidade, estando entre os cinco mais rápidos da Região Joia inteira, e do seu controle sobre eletricidade, a qual eles produzem ao bater suas asas tão rápido que criam um zumbido ensurdecedor e uma quantidade igualmente assustadora de eletricidade estática, a qual eles descarregam via o gigantesco ferrão na base de seu tórax.\n\nSua dieta, no entanto, é bem peculiar, pois eles se utilizam de uma relação de simbiose com Bravatas ao caçar presas para as mesmas digerirem em uma forma de seiva e mel, ao usar sua saliva que as Rayvahs adoram. Treinadores que foram capazes de domar e treinar uma desde o primeiro estágio são temidos por terem a tenacidade e presença capazes de controlar esses temidos monstros.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "021",
    "number": 21,
    "name": "Corvin",
    "subtitle": "Pássaro Filhote",
    "gender": "M/F",
    "types": [
      "Voador",
      "Noturno"
    ],
    "stats": {
      "hp": 34,
      "atk": 40,
      "def": 37,
      "spAtk": 30,
      "spDef": 30,
      "spd": 32
    },
    "abilities": [
      "Tangled Feet",
      "Big Pecks",
      "Rivalry"
    ],
    "artwork": "./artworks/021.png",
    "lore": {
      "title": "Pássaro Filhote",
      "description": "Monstros pássaros muito peculiares, os Corvins passam a maior parte deste estágio evolutivo dentro do ninho, não dos seus pais, mas de outros Monstros que os pais deixaram os ovos para chocar e para o filhote ser cuidado pelo infeliz Monstro que teve o azar de receber o presente.\n\nPor estarem comendo constantemente e terem asas e patas mal desenvolvidas, eles não conseguem se mover muito bem, não raramente caindo dos ninhos onde foram deixados e \"rolando\" em busca de alimento.\n\nQuando isso acontece, eles rapidamente desenvolvem suas patas e asas para correr e tentar alçar voo.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "022",
    "number": 22,
    "name": "Corvus",
    "subtitle": "Pássaro Jovem",
    "gender": "M/F",
    "types": [
      "Voador",
      "Noturno"
    ],
    "stats": {
      "hp": 56,
      "atk": 61,
      "def": 58,
      "spAtk": 40,
      "spDef": 40,
      "spd": 45
    },
    "abilities": [
      "Tangled Feet",
      "Big Pecks",
      "Rivalry"
    ],
    "artwork": "./artworks/022.png",
    "lore": {
      "title": "Pássaro Jovem",
      "description": "Corvus são a forma do meio da linha evolutiva dos Corvins e uma grande fonte de dor de cabeça e estresse para qualquer fazendeiro ou pessoa de má índole na região.\n\nIsso acontece porque, assim que evoluem para Corvos, esses monstros começam a chamar outros da mesma espécie e a se agrupar em grandes bandos, que, junto de sua forma evoluída final como líderes, tomam regiões inteiras de florestas e bairros de cidades como seus territórios e agem com impunidade dentro dos mesmos.\n\nNo caso de fazendas e outras regiões rurais, isso se traduz em grandes estragos na produção da plantação, com os monstros constantemente atacando as mesmas e comendo os produtos.\n\nEm cidades, funcionam bem como uma máfia que ataca turistas em parques, demandando serem alimentados, e em casos de pessoas que tentaram lutar contra, são constantemente atacadas e seguidas da casa ao trabalho pelo bando.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "023",
    "number": 23,
    "name": "Toretto",
    "subtitle": "Pássaro Toreador",
    "gender": "M/F",
    "types": [
      "Voador",
      "Noturno"
    ],
    "stats": {
      "hp": 80,
      "atk": 100,
      "def": 82,
      "spAtk": 60,
      "spDef": 65,
      "spd": 70
    },
    "abilities": [
      "Tangled Feet",
      "Big Pecks",
      "Rivalry"
    ],
    "artwork": "./artworks/023.png",
    "lore": {
      "title": "Pássaro Toreador",
      "description": "Os \"Grandes Chefões dos Céus\", Torettos, são conhecidos por liderarem grandes \"Máfias\" de Corvus, usando seus grandes números para atacar plantações em busca de comida fácil.\n\nNo entanto, um comportamento mais peculiar deles é a sua aparente rixa com Tohros e Forkas; não é raro presenciar um Toretto e seus tenentes liderando um bando de Corvus que cercaram um bando de Tohros e tem o Toretto Chefe dançar/lutar contra o líder do bando de Tohros no que parece ser tanto um teste de força e habilidade como uma forma de tirar sarro dos Tohros.\n\nOs Forkas, por outro lado, são muito utilizados por fazendeiros \"mais habilidosos\" para proteger suas plantações devido às suas habilidades, mas acredita-se que a rivalidade entre as duas espécies de monstros já existia antes dessa aplicação por humanos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "024",
    "number": 24,
    "name": "Arachy",
    "subtitle": "Aranha Toupeira",
    "gender": "M",
    "types": [
      "Inseto",
      "Terra"
    ],
    "stats": {
      "hp": 50,
      "atk": 53,
      "def": 46,
      "spAtk": 35,
      "spDef": 36,
      "spd": 30
    },
    "abilities": [
      "Shield Dust",
      "Toxic Boost",
      "Arena Trap"
    ],
    "artwork": "./artworks/024.png",
    "lore": {
      "title": "Aranha Toupeira",
      "description": "A forma jovem do macho dessa espécie é um dos monstros mais inteligentes e impiedosos da Região. Após a fecundação dos ovos, a mãe tenta matar o pai, usando seu corpo para maximizar as reservas de energia e protegendo os ovos em uma bolsa de teia próxima ao abdômen.\n\nOs bebês, ao eclodirem, cavam para escapar dos familiares. Os machos, excelentes escavadores, são os primeiros a fugir, deixando as fêmeas disputarem o controle do ninho. O ciclo alimentar inicia-se, com os mais fracos servindo de presa para os demais, incluindo a mãe faminta.\n\nEssa espécie apresenta um dimorfismo sexual notável, com machos e fêmeas vivendo de maneiras opostas. Os machos, hábeis escavadores desde pequenos, são desprovidos de veneno e frequentemente são presenteados a crianças na Região, que os utilizam para cavar buracos em parquinhos e praias.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "026"
  },
  {
    "id": "025",
    "number": 25,
    "name": "Terrachne",
    "subtitle": "Aranha alçapão",
    "gender": "M",
    "types": [
      "Inseto",
      "Terra"
    ],
    "stats": {
      "hp": 90,
      "atk": 100,
      "def": 110,
      "spAtk": 73,
      "spDef": 90,
      "spd": 55
    },
    "abilities": [
      "Shield Dust",
      "Toxic Boost",
      "Arena Trap"
    ],
    "artwork": "./artworks/025.png",
    "lore": {
      "title": "Aranha alçapão",
      "description": "A forma adulta dos Terrachnes, machos dessa espécie, são exímios escavadores, superando suas formas iniciais. Capazes de cavar intrincadas redes de túneis, eles estabelecem ninhos em diversos locais, perfurando areia, terra, rocha sólida e concreto com garras duras e resistentes, utilizadas também como ferramentas por humanos.\n\nTraumatizados pelo nascimento, esses monstros solitários preferem habitats próximos a trilhas movimentadas. Utilizando armadilhas mortais, capturam presas, arrastando-as para seus lares, onde perecem por sufocamento devido a pelos soltos no ar ou veneno injetado pelos machos.\n\nPor sua capacidade de cavar em qualquer lugar, cidades constantemente inspecionam estruturas em busca de vibrações causadas por esses monstros. Incidentes de colapso de edifícios já ocorreram, atribuídos aos danos provocados por suas escavações.\n\nSaem de seus lares apenas durante o acasalamento, guiados pelos feromônios das fêmeas. Após o ato, muitos morrem, fornecendo energia para a mãe sobreviver até a eclosão dos ovos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "027"
  },
  {
    "id": "026",
    "number": 26,
    "name": "Arachy",
    "subtitle": "Aranha Maliciosa",
    "gender": "F",
    "types": [
      "Inseto",
      "Venenoso"
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 36,
      "spAtk": 35,
      "spDef": 46,
      "spd": 35
    },
    "abilities": [
      "Anticipation",
      "Sniper",
      "Merciless"
    ],
    "artwork": "./artworks/026.png",
    "lore": {
      "title": "Aranha Maliciosa",
      "description": "A forma infantil da fêmea da espécie é um dos monstros mais criativos e letais da região, capaz de matar presas muitas vezes maiores do que ela minutos após ter nascido.\n\nDiferente dos machos da espécie, elas são capazes de produzir um veneno extremamente potente e secretam-no através dos espinhos em seu abdômen, bem como das patas e quelíceras.\n\nEsse veneno é potente o suficiente para \"derreter\" carne e é o que elas utilizam para escapar de seus ovos no nascimento.\n\nDiferente dos machos que rapidamente fogem do ninho, tanto para procurar comida como para se salvarem, as fêmeas mais fortes, caso sua mãe esteja morta, acabam ficando para trás e instintivamente lutam entre si, tanto pelo controle do ninho da mãe quanto pelo corpo dela, que servirá como sustento por algumas semanas.\n\nCaso a mãe acabe sobrevivendo ao processo de eclosão dos ovos, todas acabam saindo do ninho para montarem os seus próprios.\n\nDevido a esse ritual brutal, são poucos os exemplares de fêmeas em toda a região; a maioria acaba servindo de sustento para as irmãs mais fortes, e as poucas que sobraram vivem outro dia para se tornarem caçadoras ardilosas e impiedosas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "024"
  },
  {
    "id": "027",
    "number": 27,
    "name": "Larachnea",
    "subtitle": "Morte Invisível",
    "gender": "F",
    "types": [
      "Inseto",
      "Venenoso"
    ],
    "stats": {
      "hp": 75,
      "atk": 90,
      "def": 65,
      "spAtk": 72,
      "spDef": 110,
      "spd": 70
    },
    "abilities": [
      "Anticipation",
      "Sniper",
      "Merciless"
    ],
    "artwork": "./artworks/027.png",
    "lore": {
      "title": "Morte Invisível",
      "description": "A mais mortal dentre as caçadoras da região, sua proeza e silêncio sendo igualados apenas por sua astúcia e crueldade.\n\nSendo capaz de permanecer imóvel por até dias, esperando que sua presa cometa um erro antes de rápida e silenciosamente incapacitá-la e trazê-la de volta para a sua toca.\n\nAs tocas são estruturas incríveis que ocupam as copas de dúzias de grandes árvores, seus troncos ocos e até mesmo prédios abandonados inteiros.\n\nDevido à sua natureza ríspida e ácida, são muito poucos os Treinadores capazes de adestrar uma dessas criaturas devido ao inerente perigo envolvido.\n\nMuitos preferem não correr o risco de treinar um monstro que consideram primariamente \"de emboscada\".\n\nNo entanto, os poucos treinadores capazes desse feito são temidos pela região afora por sua determinação e tenacidade.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "025"
  },
  {
    "id": "028",
    "number": 28,
    "name": "Kittyn",
    "subtitle": "Gato do Mato",
    "gender": "M/F",
    "types": [
      "Noturno"
    ],
    "stats": {
      "hp": 50,
      "atk": 45,
      "def": 36,
      "spAtk": 45,
      "spDef": 36,
      "spd": 55
    },
    "abilities": [
      "Quick Feet"
    ],
    "artwork": "./artworks/028.png",
    "lore": {
      "title": "Gato do Mato",
      "description": "Um monstro felino muito comum em grandes cidades e nas movimentadas rotas entre vilarejos, eles vivem à base de restos deixados para trás por humanos ou de monstros menores/filhotes e, em alguns casos mais raros, de pets e outros animais domesticados.\n\nUma criatura ardilosa e curiosa em medida igual, estão sempre procurando por comida ou fêmeas para acasalar, fazendo muito barulho no processo, sendo declarados como \"pestes\" por certas comunidades.\n\nApesar de tudo isso, são um pet bastante popular em comunidades menores e fazendas, pois estão sempre patrulhando a região onde moram e localizando invasores e verdadeiras pestes para seus donos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "variants": [
      {
        "id": "028-A",
        "label": "Masculino",
        "gender": "M",
        "subtitle": "Gato do Mato",
        "types": [
          "Noturno"
        ],
        "artwork": "./artworks/028-A.png",
        "stats": {
          "hp": 50,
          "atk": 45,
          "def": 36,
          "spAtk": 45,
          "spDef": 36,
          "spd": 55
        },
        "abilities": [
          "Quick Feet"
        ],
        "description": "Um monstro felino muito comum em grandes cidades e nas movimentadas rotas entre vilarejos, eles vivem à base de restos deixados para trás por humanos ou de monstros menores/filhotes e, em alguns casos mais raros, de pets e outros animais domesticados.\n\nUma criatura ardilosa e curiosa em medida igual, estão sempre procurando por comida ou fêmeas para acasalar, fazendo muito barulho no processo, sendo declarados como \"pestes\" por certas comunidades.\n\nApesar de tudo isso, são um pet bastante popular em comunidades menores e fazendas, pois estão sempre patrulhando a região onde moram e localizando invasores e verdadeiras pestes para seus donos."
      },
      {
        "id": "028-B",
        "label": "Feminino",
        "gender": "F",
        "subtitle": "Gato dos Vilarejos",
        "types": [
          "Noturno"
        ],
        "artwork": "./artworks/028-B.png",
        "stats": {
          "hp": 50,
          "atk": 45,
          "def": 36,
          "spAtk": 45,
          "spDef": 36,
          "spd": 55
        },
        "abilities": [
          "Quick Feet"
        ],
        "description": "As fêmeas da espécie, Kittyns (♀), bem como os machos, são comumente encontradas em grandes centros urbanos, vivendo sozinhas ou nas rotas mais movimentadas entre vilarejos.\n\nElas, porém, têm a distinção de serem muito mais desejadas como pets pela maioria das pessoas e, por isso, são uma vista comum nas beiras de muitas janelas e varandas na cidade, onde, usando seu grande rabo macio como um espanador, ajudam a limpar as casas onde moram.\n\nQuando entram no cio, é comum poder ouvir sua \"sinfonia\" noite afora e através de diversos bairros. As fêmeas em geral são mais bem vistas que os machos também por serem consideradas \"mais limpas\", por sempre estarem se lambendo e sendo muito eficazes contra as pragas das casas."
      }
    ]
  },
  {
    "id": "029",
    "number": 29,
    "name": "Furia",
    "subtitle": "Raio Negro",
    "gender": "M",
    "types": [
      "Noturno",
      "Elétrico"
    ],
    "stats": {
      "hp": 90,
      "atk": 93,
      "def": 110,
      "spAtk": 65,
      "spDef": 115,
      "spd": 105
    },
    "abilities": [
      "Quick Feet",
      "Volt Absorb",
      "Guts"
    ],
    "artwork": "./artworks/029.png",
    "lore": {
      "title": "Raio Negro",
      "description": "Durante séculos, os Furias foram considerados criaturas míticas no imaginário dos antigos povos que fundaram a região de Joia. Pesquisadores encontraram em templos antigos alguns relatos em pedra e papel que afirmavam sua existência, não sendo apenas lendas inventadas para entreter histórias infantis. Nessas pesquisas, eles descobriram que sua evolução era induzida pelos antigos guerreiros das tribos, utilizando pedras especiais que emitiam ondas de choque.\n\nOs Kittyn (♂) eram a base principal para essa forma alternativa. Os caçadores deixavam as criaturas expostas diariamente a essas pedras. Com o tempo, os Kittyns (♂) absorviam essa energia em seus corpos. Incapazes de expelir toda a carga absorvida, acabavam crescendo em tamanho, transformando-se de pequenos gatos de rua em enormes e poderosos caçadores.\n\nAté algumas décadas atrás, não havia registros oficiais de espécimes na natureza, apenas relatos duvidosos de aventureiros contando histórias absurdas para as autoridades locais, sobre terem visto algo parecido com um enorme gato criando uma tempestade de raios negros.\n\nAtualmente, os Furias estão sendo reintegrados ao meio selvagem graças aos rangers, que aos poucos estão estabelecendo áreas de evolução natural para estudar mais essas espécies.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "030"
  },
  {
    "id": "030",
    "number": 30,
    "name": "Braza",
    "subtitle": "Fogo Negro",
    "gender": "F",
    "types": [
      "Noturno",
      "Fogo"
    ],
    "stats": {
      "hp": 70,
      "atk": 78,
      "def": 100,
      "spAtk": 112,
      "spDef": 73,
      "spd": 100
    },
    "abilities": [
      "Quick Feet",
      "Tangling Hair",
      "Solar Power"
    ],
    "artwork": "./artworks/030.png",
    "lore": {
      "title": "Fogo Negro",
      "description": "Uma forma tão rara e mítica quanto a de seu parceiro, os Furias, esses monstros até recentemente não eram comuns ou creditados como reais devido à sua relação com cristais de fogo.\n\nA evolução para esta forma desperta nas Kittyns (♀) uma aparência e desejos muito mais selvagens do que a forma dócil que muitos treinadores estão acostumados. Por essas e outras razões, não é recomendável que treinadores forcem a evolução de suas Kittyns (♀) se não estiverem preparados para lidar com uma criatura muito mais temperamental e perigosa que a anterior.\n\nE assim como seu companheiro, a alcunha desses monstros vem de um efeito extremamente difícil de se observar na natureza: Fogo Negro.\n\nEssas chamas, produzidas por elas com uma simples chicotada da juba ou rabo, são normalmente invisíveis no espectro natural de luz. No entanto, elas são capazes de torná-las visíveis e mostram quão perigosas são, pois são extremamente difíceis de serem apagadas, chegando a durar alguns segundos mesmo quando submergidas debaixo da água.\n\nMesmo quando se apagam, deixam uma cicatriz que dói como uma queimadura química.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "029"
  },
  {
    "id": "031",
    "number": 31,
    "name": "Keroh",
    "subtitle": "Pássaro do Querer",
    "gender": "M/F",
    "types": [
      "Lutador"
    ],
    "stats": {
      "hp": 54,
      "atk": 42,
      "def": 45,
      "spAtk": 49,
      "spDef": 46,
      "spd": 47
    },
    "abilities": [
      "Early Bird"
    ],
    "artwork": "./artworks/031.png",
    "lore": {
      "title": "Pássaro do Querer",
      "description": "Uma espécie de monstro muito comum nas grandes planícies da região e perto de grandes lagos, nomeados assim pelo distintivo som que fazem contra tudo e todos que se aproximam deles e de seus ninhos.\n\nSuas asas são pequenas demais para sustentar voo, mas ainda são o suficiente para ajudá-los a saltar bem alto para dar chutes e coices nas cabeças de intrusos, que na maior parte do tempo são pessoas em um passeio em família que passaram perto demais de um arbusto onde o ninho deles estava escondido.\n\nApesar desse comportamento agressivo e mal-humorado quando na natureza, eles são criaturas muito fiéis quando treinados de forma apropriada e muitos treinadores os têm como companheiros ao longo da vida.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "variants": [
      {
        "id": "031-A",
        "label": "Masculino",
        "gender": "M",
        "subtitle": "Pássaro do Querer",
        "types": [
          "Lutador"
        ],
        "artwork": "./artworks/031-A.png",
        "stats": {
          "hp": 54,
          "atk": 42,
          "def": 45,
          "spAtk": 49,
          "spDef": 46,
          "spd": 47
        },
        "abilities": [
          "Early Bird"
        ],
        "description": "Uma espécie de monstro muito comum nas grandes planícies da região e perto de grandes lagos, nomeados assim pelo distintivo som que fazem contra tudo e todos que se aproximam deles e de seus ninhos.\n\nSuas asas são pequenas demais para sustentar voo, mas ainda são o suficiente para ajudá-los a saltar bem alto para dar chutes e coices nas cabeças de intrusos, que na maior parte do tempo são pessoas em um passeio em família que passaram perto demais de um arbusto onde o ninho deles estava escondido.\n\nApesar desse comportamento agressivo e mal-humorado quando na natureza, eles são criaturas muito fiéis quando treinados de forma apropriada e muitos treinadores os têm como companheiros ao longo da vida."
      },
      {
        "id": "031-B",
        "label": "Feminino",
        "gender": "F",
        "subtitle": "Pássaro do Querer",
        "types": [
          "Lutador"
        ],
        "artwork": "./artworks/031-B.png",
        "stats": {
          "hp": 54,
          "atk": 42,
          "def": 45,
          "spAtk": 49,
          "spDef": 46,
          "spd": 47
        },
        "abilities": [
          "Early Bird"
        ],
        "description": "Uma espécie de monstro muito comum nas grandes planícies da região e perto de grandes lagos, nomeados assim pelo distintivo som que fazem contra tudo e todos que se aproximam deles e de seus ninhos.\n\nSuas asas são pequenas demais para sustentar voo, mas ainda são o suficiente para ajudá-los a saltar bem alto para dar chutes e coices nas cabeças de intrusos, que na maior parte do tempo são pessoas em um passeio em família que passaram perto demais de um arbusto onde o ninho deles estava escondido.\n\nApesar desse comportamento agressivo e mal-humorado quando na natureza, eles são criaturas muito fiéis quando treinados de forma apropriada e muitos treinadores os têm como companheiros ao longo da vida."
      }
    ]
  },
  {
    "id": "032",
    "number": 32,
    "name": "Fluiroh",
    "subtitle": "Mestre do Fluxo",
    "gender": "M",
    "types": [
      "Lutador",
      "Água"
    ],
    "stats": {
      "hp": 92,
      "atk": 100,
      "def": 75,
      "spAtk": 90,
      "spDef": 65,
      "spd": 95
    },
    "abilities": [
      "Early Bird",
      "Water Veil",
      "Wind Rider"
    ],
    "artwork": "./artworks/032.png",
    "lore": {
      "title": "Mestre do Fluxo",
      "description": "Fluiroh’s são a evolução dos Keroh’s machos, sendo raramente encontrados na natureza devido ao fato de que necessitam ter entrado em contato com um cristal aquático para evoluírem.\n\nAssim, os poucos que existem na natureza são encontrados quase que exclusivamente perto dos grandes lagos e rios da Região.\n\nAssim como sua forma anterior, eles não podem voar, e por causa disso, toda vez que entram em contato com um oponente, suas opções de fuga são muito mais limitadas, mas os mesmos não são.\n\nOs cristais aquáticos concederam-lhes proeza em uma forma de luta onde são capazes de redirecionar ataques de oponentes muito maiores e mais fortes do que eles, devolvendo o golpe com muitas vezes a força do que receberam.\n\nDiante dessa proeza marcial e de uma natureza muito mais calma e zen do que sua forma anterior, eles são extremamente favorecidos por treinadores que procuram monstros fortes em combate corpo a corpo, mas que não possuem uma natureza muito belicosa.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "033"
  },
  {
    "id": "033",
    "number": 33,
    "name": "Kerah",
    "subtitle": "Dançarina das Chamas",
    "gender": "F",
    "types": [
      "Fogo",
      "Psíquico"
    ],
    "stats": {
      "hp": 102,
      "atk": 90,
      "def": 65,
      "spAtk": 115,
      "spDef": 65,
      "spd": 100
    },
    "abilities": [
      "Early Bird",
      "Flame Body",
      "Dancer"
    ],
    "artwork": "./artworks/033.png",
    "lore": {
      "title": "Dançarina das Chamas",
      "description": "Kerah’s são uma evolução ainda mais rara de se encontrar do que os Fluiroh’s, já que o cristal necessário para causar sua evolução é ainda mais raro nas áreas em que os Kerohs costumam viver.\n\nEssa raridade, porém, anda de mãos dadas com seu poder e habilidade. Elas demonstram isso ao hipnotizar quaisquer monstros que ameaçam elas e seu rebanho de Kerohs, bem como treinadores desavisados, através de uma dança muito peculiar envolvendo fogo.\n\nA exata mecânica pela qual isso ocorre não é sabida, mas a “dança lutadora” das Kerahs não é algo que deve ser subestimado apenas como uma manobra defensiva, pois a mesma é tão capaz de causar danos no mesmo nível, se não maior, que seus parceiros Fluirohs.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "032"
  },
  {
    "id": "034",
    "number": 34,
    "name": "Bingo",
    "subtitle": "Filhote Brincalhão",
    "gender": "M/F",
    "types": [
      "Fada",
      "Terra"
    ],
    "stats": {
      "hp": 50,
      "atk": 55,
      "def": 44,
      "spAtk": 37,
      "spDef": 44,
      "spd": 52
    },
    "abilities": [
      "Frisk",
      "Guard Dog",
      "Pixialite"
    ],
    "artwork": "./artworks/034.png",
    "lore": {
      "title": "Filhote Brincalhão",
      "description": "Bingos são Monstros peculiares, pois, apesar de sua aparência amigável e fama como pet, têm um temperamento forte, que requer o pulso firme de Treinadores experientes.\n\nConhecidos por sua intensa aversão a estranhos, em contrapartida, são vistos como Monstros felizes com crianças, comportados e seguros; e assim são tidos como um dos mais queridos companheiros das famílias da Região e um dos pets mais comuns também, raramente sendo utilizados para batalhas hoje em dia.\n\nA origem deste Monstro canino está atrelada à colonização da Região Jóia, quando os primeiros humanos trouxeram para cá outros monstros caninos de trabalho. No entanto, como a maior parte dos relatos desta época com o tempo, a exata origem genética deste Monstro é desconhecida.\n\nOs Bingos e Pointos ainda são considerados personagens anônimos da História da Região Joia desde os tempos da colonização inicial, quando ajudaram, juntamente com os Pointos como líderes das matilhas, os colonizadores na conquista de território, protegendo as comitivas de Treinadores e Assentadores de ataques de Monstros nativos.\n\nApós a colonização, eles começaram a ser treinados para o uso no pastoreio e guarda de rebanhos em fazendas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "035",
    "number": 35,
    "name": "Pointo",
    "subtitle": "Farejador Certeiro",
    "gender": "M/F",
    "types": [
      "Fada",
      "Terra"
    ],
    "stats": {
      "hp": 100,
      "atk": 104,
      "def": 73,
      "spAtk": 66,
      "spDef": 73,
      "spd": 84
    },
    "abilities": [
      "Frisk",
      "Guard Dog",
      "Pixialite"
    ],
    "artwork": "./artworks/035.png",
    "lore": {
      "title": "Farejador Certeiro",
      "description": "A evolução dos Bingos, os Pointos, são os melhores amigos de qualquer fazendeiro, muito versáteis em ajudar nas tarefas.\n\nSão ótimos guiando os rebanhos de Tohros, Boltz e Azullas em seus momentos de pastagem, e principalmente no controle de ataques de Kittyns e Torettos selvagens.\n\nPor terem um faro muito apurado (ainda mais do que sua pré-evolução), são usados como farejadores de caça e, com os \"Rangers\", como rastreadores de pessoas perdidas em florestas e montanhas.\n\nEssa tenacidade e força extra ganhas com a evolução fazem com que eles sejam utilizados como cães de guarda e de batalha, sendo muito procurados por Treinadores.\n\nSão muito leais a seus donos, se apegando muito rápido a eles, e veem todos os membros da família como parte de seu bando.\n\nSua lealdade é lendária, com histórias de Pointos que deram a vida para proteger seus Treinadores. Por isso, são um dos parceiros mais populares e queridos de toda a região.\n\nEles, porém, só obedecem ao seu dono original que os criou desde pequenos e dificilmente conseguem ser aclimatados a novos donos caso o anterior venha a falecer.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "036",
    "number": 36,
    "name": "Jatto",
    "subtitle": "Limpador dos Rios",
    "gender": "M/F",
    "types": [
      "Água"
    ],
    "stats": {
      "hp": 56,
      "atk": 60,
      "def": 50,
      "spAtk": 42,
      "spDef": 20,
      "spd": 30
    },
    "abilities": [
      "Pickup",
      "Water Absorb",
      "Sheer Force"
    ],
    "artwork": "./artworks/036-A.png",
    "lore": {
      "title": "Limpador dos Rios",
      "description": "Jatto é a espécie aquática mais comum em toda a região, com a incrível capacidade de se alimentar de algas, lodo e carcaças de qualquer espécie que caiam na água. Essas criaturinhas são conhecidas por limpar os rios de toda a região.\n\nEmbora sua carne seja muito suculenta, e apesar de não se alimentar de qualquer coisa, como ocorreu em sua evolução, este monstrinho tem a má fama de ser um \"comedor de lixo\". Criadores de Jatto de rio em toda a região sempre fazem propaganda, dizendo que seus Jattos só se alimentam com ração de alta qualidade. É até comum ver placas nos mercadinhos com esse tipo de aviso.\n\nDiferente de seus irmãos marinhos, os Jattos de rio são mais lentos e resistentes, pois o ambiente não lhes oferece tantos predadores velozes ou espaço para fugir. Quando se sentem ameaçados, eles nadam para o fundo do rio e tentam se enterrar na lama para se esconder.\n\nOs pescadores de rios dizem que, se a bóia de pesca afundar e a linha só correr para baixo, é porque você fisgou um Jatto.",
      "curiosities": []
    },
    "habitats": [
      "costa-azul",
      "cidade-fazenda"
    ],
    "variants": [
      {
        "id": "036-A",
        "label": "Água Doce",
        "gender": "M/F",
        "subtitle": "Limpador dos Rios",
        "types": [
          "Água"
        ],
        "artwork": "./artworks/036-A.png",
        "stats": {
          "hp": 56,
          "atk": 60,
          "def": 50,
          "spAtk": 42,
          "spDef": 20,
          "spd": 30
        },
        "abilities": [
          "Pickup",
          "Water Absorb",
          "Sheer Force"
        ],
        "description": "Jatto é a espécie aquática mais comum em toda a região, com a incrível capacidade de se alimentar de algas, lodo e carcaças de qualquer espécie que caiam na água. Essas criaturinhas são conhecidas por limpar os rios de toda a região.\n\nEmbora sua carne seja muito suculenta, e apesar de não se alimentar de qualquer coisa, como ocorreu em sua evolução, este monstrinho tem a má fama de ser um \"comedor de lixo\". Criadores de Jatto de rio em toda a região sempre fazem propaganda, dizendo que seus Jattos só se alimentam com ração de alta qualidade. É até comum ver placas nos mercadinhos com esse tipo de aviso.\n\nDiferente de seus irmãos marinhos, os Jattos de rio são mais lentos e resistentes, pois o ambiente não lhes oferece tantos predadores velozes ou espaço para fugir. Quando se sentem ameaçados, eles nadam para o fundo do rio e tentam se enterrar na lama para se esconder.\n\nOs pescadores de rios dizem que, se a bóia de pesca afundar e a linha só correr para baixo, é porque você fisgou um Jatto."
      },
      {
        "id": "036-B",
        "label": "Água Salgada",
        "gender": "M/F",
        "subtitle": "Corredor dos Mares",
        "types": [
          "Água"
        ],
        "artwork": "./artworks/036-B.png",
        "stats": {
          "hp": 40,
          "atk": 42,
          "def": 20,
          "spAtk": 60,
          "spDef": 20,
          "spd": 70
        },
        "abilities": [
          "Pickup",
          "Rain Dish",
          "Hydration"
        ],
        "description": "Jatto do mar é o que os pesquisadores acreditam ser a espécie original de Jatto. Como sua variante de água doce pode ser encontrada em qualquer um dos rios da região, acredita-se que alguns Jattos marinhos se aproximaram cada vez mais do continente para fugir de predadores e acabaram gerando descendentes capazes de subir os rios e viver ali.\n\nDiz-se no litoral que os Jattos de rio são os primos feios dos Jattos do mar, porque a variante marítima é muito mais bem recebida em pratos típicos e na cozinha corriqueira local. Embora os sabores e texturas entre as duas subespécies sejam, de fato, diferentes, os Jattos dos rios não perdem em qualidade se bem alimentados, apesar da fama. Alguns vendedores desonestos tentam vender filé de Jatto do rio como se fosse de Jatto do mar.\n\nMuito mais rápidos que seus irmãos de água doce, os Jattos do mar são adaptados a usar o espaço aberto que as águas salgadas lhes proporcionam para fugir em alta velocidade de quaisquer pescadores ou predadores, além de desfrutarem de uma variedade maior de algas e pequenas criaturas para se alimentar com mais qualidade."
      }
    ]
  },
  {
    "id": "037",
    "number": 37,
    "name": "Burchell",
    "subtitle": "Estômago de Ferro",
    "gender": "M/F",
    "types": [
      "Água",
      "Terra"
    ],
    "stats": {
      "hp": 90,
      "atk": 100,
      "def": 86,
      "spAtk": 76,
      "spDef": 60,
      "spd": 72
    },
    "abilities": [
      "Pickup",
      "Water Absorb",
      "Sheer Force"
    ],
    "artwork": "./artworks/037.png",
    "lore": {
      "title": "Estômago de Ferro",
      "description": "Burchell são os reis dos rios da região. Muito maiores, mais resistentes e pesados que sua forma anterior, sua principal característica é possuir o estômago mais resistente de toda a região. Diferentemente dos Guttatus, que se alimentam de objetos inesperados em grandes quantidades para manter a composição única de substâncias em seus corpos, os Burchell se alimentam de tudo o que aparece à sua frente simplesmente porque podem. Por se alimentarem de literalmente qualquer coisa e serem muito robustos, sua carne é dura e amarga, completamente diferente da de seus irmãos marinhos e dos Jattos.\n\nEstes monstros do rio permanecem praticamente suas vidas inteiras enterrados na lama, deixando seus bigodes para fora para atrair presas e sentir a movimentação à sua volta. Quando sentem qualquer objeto ao seu alcance, eles disparam em um bote rápido e voraz, destruindo o alvo com sua poderosa mandíbula, seja um pedaço de osso, uma pedra ou até um Jatto.\n\nMesmo tendo toda essa capacidade de sobrevivência, são poucos os Jattos que vivem tempo suficiente para se tornarem Burchell. Por mais que os Jattos se reproduzam com facilidade e ainda sejam numerosos, a pesca predatória tem diminuído os números desta espécie tão importante para o equilíbrio do ecossistema da região, o que se reflete diretamente no número cada vez mais baixo de Burchell caçando pelo fundo dos rios.\n\nOs guardas florestais têm se atentado cada vez mais a este risco, regulando temporadas de pesca e incentivando que criadores e treinadores evoluam alguns de seus Jattos para que possam ser soltos nos rios em algum momento.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "038",
    "number": 38,
    "name": "Torpedo",
    "subtitle": "Velocista dos Mares",
    "gender": "M/F",
    "types": [
      "Água"
    ],
    "stats": {
      "hp": 80,
      "atk": 76,
      "def": 40,
      "spAtk": 100,
      "spDef": 40,
      "spd": 135
    },
    "abilities": [
      "Pickup",
      "Rain Dish",
      "Hydration"
    ],
    "artwork": "./artworks/038.png",
    "lore": {
      "title": "Velocista dos Mares",
      "description": "Considerados os monstros marinhos mais rápidos da região, os Torpedos são a forma evoluída dos Jattos do mar. Graças à sua musculatura forte e ao seu tamanho mais robusto, são raros os pescadores com força e técnica suficientes para pescar um Torpedo. O feito é difícil mesmo com o uso de redes de pesca.\n\nEmbora sejam pacíficos e se alimentem apenas de algas e espécies pequenas, os Torpedos podem se mostrar bastante agressivos na época de reprodução, tanto para competir pelas fêmeas quanto para proteger seus ovos de outras espécies.\n\nPor serem uma espécie tão resiliente, protetora e, acima de tudo, importante para a cultura local, os guardas costeiros se empenham em manter os números de Jattos da região sempre em alta, para que mais deles possam evoluir. Uma vez por ano, logo após o período de acasalamento dos Torpedos, ocorre um famoso evento de pesca esportiva na região de Joia, onde pescadores do mundo todo comparecem para provar sua força pescando os poderosos Torpedos com seus próprios braços. Após serem pesados, os Torpedos são novamente soltos no mar.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "039",
    "number": 39,
    "name": "Liza",
    "subtitle": "Caramujo de Água Doce",
    "gender": "M/F",
    "types": [
      "Água"
    ],
    "stats": {
      "hp": 52,
      "atk": 32,
      "def": 50,
      "spAtk": 37,
      "spDef": 43,
      "spd": 22
    },
    "abilities": [
      "Gooey",
      "Regenerator",
      "Hospitality"
    ],
    "artwork": "./artworks/039.png",
    "lore": {
      "title": "Caramujo de Água Doce",
      "description": "Uma espécie de Monstro que não é nativa da Região Joia, eles vieram para cá muito tempo atrás, juntos dos primeiros colonizadores humanos secretamente alojados dentro de navios cargueiros.\n\nConsiderados pelos humanos como uma praga que os perseguiu através do velho continente, eles sempre tiveram uma péssima reputação e, nos dias atuais, ganharam uma nova alcunha de espécie invasora pelos Rangers devido ao medo dos mesmos em relação aos potenciais estragos que eles poderiam causar ao meio ambiente.\n\nAs Lizas, porém, apesar dos melhores esforços dos humanos, prosperaram na Região, encontrando habitats perfeitos para se alojar e florescer nos diversos lagos, rios e cachoeiras da Região. E, ao contrário dos medos dos Rangers, elas não se tornaram uma \"praga invasora\", pois os Monstros nativos da Região encontraram nas Lizas (e suas evoluções) uma nova comida deliciosa.\n\nEntre eles, as linhas evolutivas dos Keroh, Corvin e Raebu são alguns dos seus principais predadores, com a linha dos Bushiros sendo o maior de todos; e, junto dos esforços de humanos nas cidades e vilarejos, conseguiram impedir que essa espécie saísse do controle na Região.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "040",
    "number": 40,
    "name": "Caraculla",
    "subtitle": "Caramujo Albergue Vivo",
    "gender": "M/F",
    "types": [
      "Água",
      "Inseto"
    ],
    "stats": {
      "hp": 80,
      "atk": 52,
      "def": 80,
      "spAtk": 61,
      "spDef": 74,
      "spd": 34
    },
    "abilities": [
      "Gooey",
      "Regenerator",
      "Hospitality"
    ],
    "artwork": "./artworks/040.png",
    "lore": {
      "title": "Caramujo Albergue Vivo",
      "description": "O segundo estágio evolutivo das Lizas é um caso muito curioso de adaptação, pois a evolução original delas no antigo continente não era assim.\n\nAs Caracullas conseguiram obter uma relação simbiótica com um monstro que até 500 anos atrás jamais tivera algum contato na forma das Gummys.\n\nNão se sabe como essa relação se originou, mas pesquisadores acreditam que o fato de ambos os monstros serem presas favoritas dos mesmos predadores os \"forçou no mesmo canto\".\n\nAgora, Caracullas funcionam como colônias ambulantes de diversas linhagens diferentes de Gummys, cujas larvas, em troca de proteção e locomoção, melhoram a durabilidade da concha da Caraculla através da produção de uma enzima especial.\n\nQuando combinada com secreções da própria Caraculla, cria um cheiro e gosto extremamente amargo que protege ambos dentro da concha.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "041",
    "number": 41,
    "name": "Duzza",
    "subtitle": "Grande Concha Hoteleira",
    "gender": "M/F",
    "types": [
      "Água",
      "Inseto"
    ],
    "stats": {
      "hp": 120,
      "atk": 75,
      "def": 120,
      "spAtk": 80,
      "spDef": 115,
      "spd": 40
    },
    "abilities": [
      "Gooey",
      "Regenerator",
      "Hospitality"
    ],
    "artwork": "./artworks/041.png",
    "lore": {
      "title": "Grande Concha Hoteleira",
      "description": "As Duzzas são uma das criaturas mais peculiares da Região Joia, em parte pela sua existência única devido à relação simbiótica que as Caracullas adquiriram, e em parte por elevarem essa relação a um patamar nunca antes visto pelos pesquisadores.\n\nAo contrário de outras espécies que possuem uma relação simbiótica e, quando evoluem, ainda se mantêm como criaturas separadas (como Slowbros e Slowkings), as Duzzas são uma fusão de Caracullas e Gummys, sendo um único organismo.\n\nSendo uma fusão de vários monstros ao mesmo tempo, Duzzas são incrivelmente inteligentes, capazes de receber e executar os comandos de seus treinadores de forma mais rápida e eficaz do que monstros capazes de telepatia.\n\nEm função disso, encontrar uma Duzza na natureza é considerado uma das piores coisas que pode ocorrer com um treinador, pois seu intelecto facilmente supera o da maioria dos humanos, e sair ileso de um encontro assim é a prova de um verdadeiro treinador.\n\nFelizmente, Duzzas são raramente encontradas na natureza, preferindo viver no fundo de lagos ou dentro das cavernas mais profundas, onde se alimentam do musgo e algas que lá crescem.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "042",
    "number": 42,
    "name": "Lerdo",
    "subtitle": "Pequeno Preguiçoso",
    "gender": "M/F",
    "types": [
      "Venenoso",
      "Lutador"
    ],
    "stats": {
      "hp": 50,
      "atk": 50,
      "def": 30,
      "spAtk": 42,
      "spDef": 30,
      "spd": 25
    },
    "abilities": [
      "Damp",
      "Unaware",
      "Huge Power"
    ],
    "artwork": "./artworks/042.png",
    "lore": {
      "title": "Pequeno Preguiçoso",
      "description": "Na parte sul do continente, vive uma das criaturas mais peculiares já registradas. Os Lerdos são pequenos, pacíficos e raramente são vistos fora de lagos e matas densas. Por possuírem espículas venenosas no topo de suas cabeças, poucas espécies conseguem se alimentar dessas criaturinhas, o que lhes permite manter-se razoavelmente numerosas, apesar de seu complexo ciclo reprodutivo. Elas nascem de ovos e, mesmo assim, precisam do leite materno para garantir seu desenvolvimento.\n\nQuando os Lerdos crescem o suficiente para deixar suas mães, costumam vagar para outra área à procura de ambientes ricos em alimento, para que não precisem se esforçar muito ao longo de suas vidas.\n\nNa tentativa de encontrar outras lagoas, muitos acabam se perdendo ou simplesmente ficando com preguiça de continuar caminhando, permanecendo nas matas. Graças ao fato de não se incomodarem muito, mesmo em terrenos adversos, alguns monastérios locais adotaram o Lerdo como um símbolo de iluminação espiritual através da meditação, onde ele representa o princípio da não ação.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "043",
    "number": 43,
    "name": "Vegaroso",
    "subtitle": "Lutador Despreocupado",
    "gender": "M/F",
    "types": [
      "Venenoso",
      "Lutador"
    ],
    "stats": {
      "hp": 85,
      "atk": 90,
      "def": 85,
      "spAtk": 75,
      "spDef": 85,
      "spd": 63
    },
    "abilities": [
      "Damp",
      "Unaware",
      "Huge Power"
    ],
    "artwork": "./artworks/043.png",
    "lore": {
      "title": "Lutador Despreocupado",
      "description": "Adotados como monstrinhos representantes de alguns monastérios do sul, os Vegarosos são um símbolo do equilíbrio entre corpo e mente. Nesse estágio, eles são um pouco mais ativos por serem mais fortes, muitas vezes demonstrando boa vontade para procurar lagos e rios onde possam viver tranquilamente. É relativamente comum ver Vegarosos boiando de barriga para cima, despreocupados, em seus territórios. Eles nunca atacam, a menos que se sintam extremamente ameaçados.\n\nTreinar um Vegaroso para batalhar é uma tarefa bem complicada, até mesmo para treinadores experientes. São poucos os monstrinhos dessa espécie com o temperamento adequado para aceitar combates desnecessários. Quando treinados por pessoas inexperientes, é comum vê-los fingindo os próprios desmaios por preguiça de continuar lutando, embora alguns treinadores consigam tirar proveito dessa habilidade inusitada.\n\nAs propriedades venenosas dos Vegarosos são conhecidas por causar fadiga repentina, uma toxina única ainda em estudo pelos pesquisadores da região. Porém, o item mais conhecido derivado dessas criaturas é o Leite de Vegaroso, comumente vendido em barraquinhas de feiras locais e famoso por suas propriedades medicinais e energéticas incríveis, embora ainda não existam estudos muito detalhados a respeito.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "044",
    "number": 44,
    "name": "Sementia",
    "subtitle": "Semente Doce",
    "gender": "F",
    "types": [
      "Planta",
      "Fada"
    ],
    "stats": {
      "hp": 32,
      "atk": 25,
      "def": 20,
      "spAtk": 35,
      "spDef": 30,
      "spd": 25
    },
    "abilities": [
      "Natural Cure",
      "Healer",
      "Magic Guard"
    ],
    "artwork": "./artworks/044.png",
    "lore": {
      "title": "Semente Doce",
      "description": "Entre os troncos de árvores caídas e os arbustos de frutas venenosas da floresta escura, vivem as Sementinas, uma espécie rara de monstro-planta que usa suas propriedades únicas de revitalização para manter a saúde das ervas venenosas ao seu redor, protegendo-se assim dos predadores.\n\nAs Sementinas mudam suas folhas frequentemente, deixando-as cair aos poucos pelo território onde vivem. Muitas espécies são atraídas para esses locais quando estão doentes, porque as folhas das Sementinas possuem propriedades analgésicas e anti-inflamatórias poderosas.\n\nPorém, muitas vezes, é nesses lugares que os monstrinhos velhos vão para viver seus últimos dias. Os povos antigos acreditavam que essa era uma forma de agradecer pelos cuidados, tornando o solo mais fértil no local onde buscaram a cura durante toda a vida.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "045",
    "number": 45,
    "name": "Petala",
    "subtitle": "Broto Doce",
    "gender": "F",
    "types": [
      "Planta",
      "Fada"
    ],
    "stats": {
      "hp": 60,
      "atk": 40,
      "def": 50,
      "spAtk": 65,
      "spDef": 61,
      "spd": 40
    },
    "abilities": [
      "Natural Cure",
      "Healer",
      "Magic Guard"
    ],
    "artwork": "./artworks/045.png",
    "lore": {
      "title": "Broto Doce",
      "description": "Quando uma Sementina passa das 12 mudas, ela atinge a forma de Pétala e já consegue sobreviver tranquilamente longe das plantas venenosas. Nessa forma, as Pétalas perambulam pela floresta escura à procura de outras Pétalas e Florências.\n\nComo são mais rápidas e ativas, elas vagam pela floresta, escondendo-se dos predadores com a camuflagem entre as folhagens e a manipulação de odores, habilidades inerentes à espécie.\n\nEm tempos recentes, algumas Pétalas têm sido encontradas fora de seu habitat natural devido à redução das áreas de mata nativa da região. Com o tempo, algumas foram domesticadas pelos seres humanos, ajudando agricultores a manter suas plantações saudáveis ao longo das gerações.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "046",
    "number": 46,
    "name": "Florência",
    "subtitle": "Fada Curandeira",
    "gender": "F",
    "types": [
      "Planta",
      "Fada"
    ],
    "stats": {
      "hp": 110,
      "atk": 60,
      "def": 65,
      "spAtk": 105,
      "spDef": 110,
      "spd": 60
    },
    "abilities": [
      "Natural Cure",
      "Healer",
      "Magic Guard"
    ],
    "artwork": "./artworks/046.png",
    "lore": {
      "title": "Fada Curandeira",
      "description": "Florências são conhecidas como as curandeiras da floresta. Elas são completamente pacíficas e dificilmente atacadas por outras espécies devido ao fato de serem extremamente sociáveis. São muito amistosas com os seres humanos e ainda mais eficientes que as Pétalas no cuidado com plantações.\n\nSeu temperamento dócil as torna um alvo fácil para caçadores mal-intencionados. Para resolver esse problema, os moradores das proximidades da floresta escura, junto com os rangers, promovem a famosa Feira Florência, um evento pago que conta com barraquinhas de frutas, verduras, lojas de paisagismo e floriculturas que se desenvolvem com a ajuda dessa espécie tão querida na região.\n\nParte dos lucros do evento é direcionada à brigada de rangers local, que promove programas de preservação da floresta escura.\n\nFlorências selvagens são muito difíceis de encontrar na floresta escura, embora existam muitos indícios de que várias delas ainda vivam no local.\n\nOs rangers especulam que, por sua característica sociável, elas provavelmente vivem em grupo em algum lugar da floresta, embora ainda não exista um registro oficial para confirmar essa hipótese.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "047",
    "number": 47,
    "name": "Fungos",
    "subtitle": "Broto Venenoso",
    "gender": "M/F",
    "types": [
      "Planta",
      "Venenoso"
    ],
    "stats": {
      "hp": 35,
      "atk": 40,
      "def": 50,
      "spAtk": 40,
      "spDef": 50,
      "spd": 32
    },
    "abilities": [
      "Effect Spore",
      "Filter",
      "Neutralizing Gas"
    ],
    "artwork": "./artworks/047.png",
    "lore": {
      "title": "Broto Venenoso",
      "description": "Pelas matas e florestas de toda a região, pode-se encontrar os Fungos descansando no topo das árvores ou em áreas abertas. São pequenas criaturas peregrinas que se alimentam de pragas comuns na região. Por absorverem muitas toxinas durante o processo de alimentação, acabam adquirindo diferentes propriedades venenosas, que conseguem liberar por meio de esporos quando precisam se defender.\n\nOs Fungos desempenham um papel fundamental na manutenção da saúde das florestas da região, pois controlam pragas e, eventualmente, transportam sementes de plantas locais por longas distâncias, devido ao seu comportamento nômade.\n\nSão ativos durante a noite, pois passam o dia descansando sob o sol, absorvendo energia para metabolizar a água e as toxinas em seu corpo. Quando o sol se põe, essas criaturas se levantam de onde estiverem e voltam a caminhar pelas matas em busca de comida e de um local com boas condições para sua evolução.\n\nNos últimos anos, muitas das rotas de peregrinação dos Fungos vêm sendo comprometidas pelas modernas construções de estradas e ferrovias. Para ajudar a solucionar esse problema, pesquisadores, em conjunto com os Rangers, estão plantando árvores altas em trechos específicos para atrair os Fungos e permitir que atravessem a uma altura segura.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "048",
    "number": 48,
    "name": "Spora",
    "subtitle": "Filtro de Impurezas",
    "gender": "M/F",
    "types": [
      "Planta",
      "Venenoso"
    ],
    "stats": {
      "hp": 75,
      "atk": 80,
      "def": 100,
      "spAtk": 80,
      "spDef": 100,
      "spd": 67
    },
    "abilities": [
      "Effect Spore",
      "Filter",
      "Neutralizing Gas"
    ],
    "artwork": "./artworks/048.png",
    "lore": {
      "title": "Filtro de Impurezas",
      "description": "Ninguém sabe ao certo qual é a condição necessária para que um Fungo evolua para Spora, mas uma antiga lenda dos nativos diz que um Fungo completa seu ciclo e transcende quando viaja por toda a região e retorna ao lugar de onde brotou.\n\nMuito mais raros do que em sua forma anterior, os Sporas mantêm sua característica peregrina, mas, desta vez, espalhando suas sementes para que novos Fungos nasçam no ano seguinte. Além da função reprodutiva, essas pequenas criaturas tendem a se tornar mais ativas na proteção das florestas. Há relatos de caçadores e desmatadores que foram atacados por nuvens de esporos enquanto exploravam a mata. Embora esses invasores já tenham se adaptado ao uso de máscaras há muito tempo, os Sporas ainda costumam atrapalhar qualquer tipo de interferência agressiva na natureza, sendo conhecidos por alguns como os \"rangers selvagens\".\n\nQuando se encontra um Spora na estrada, é comum que ele libere esporos soníferos ao menor sinal de ameaça. Por isso, já ocorreram diversos acidentes ao longo dos anos. Os rangers não recomendam viagens prolongadas à noite e, caso seja necessário, aconselham carregar consigo sementes de guaraná, que combatem os efeitos do veneno dessa criaturinha.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "049",
    "number": 49,
    "name": "Brutta",
    "subtitle": "Mineral Mental",
    "gender": "M/F",
    "types": [
      "Pedra",
      "Psíquico"
    ],
    "stats": {
      "hp": 50,
      "atk": 30,
      "def": 25,
      "spAtk": 45,
      "spDef": 20,
      "spd": 22
    },
    "abilities": [
      "Sturdy",
      "Illuminate",
      "Solid Rock"
    ],
    "artwork": "./artworks/049.png",
    "lore": {
      "title": "Mineral Mental",
      "description": "Uma espécie de monstro que desafia o entendimento de pesquisadores quanto ao \"que é um ser vivo\", Bruttas são (por falta de um termo melhor) \"Rochas Vivas\" que residem em diversas cavernas espalhadas pela Região Joia e quase nunca são encontrados fora delas, com raríssimas exceções.\n\nApesar de sua aparência alienígena, são criaturas pacíficas, contentes em passar seus dias lentamente comendo pedras dentro das cavernas que habitam.\n\nHá relatos de que alguns espécimes passaram a vida inteira dentro de uma única caverna, devorando rochas de maneira lenta e alegre.\n\nBruttas não são seres que necessariamente \"nascem\"; eles são criados a partir dos restos dos cristais vermelhos de Ruxas e Rochedromes que, após ficarem muito tempo em contato com outras rochas, acabam atraindo pedras menores para perto de si e formando um novo Brutta.\n\nEsse método de reprodução parece ocorrer de forma passiva, com Rochedromes que ficaram grandes demais e acabam \"lixando fora\" partes de seus corpos em paredes ou depois de lutas, quando partes de seus corpos caem devido a ferimentos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "050",
    "number": 50,
    "name": "Ruxa",
    "subtitle": "Potro de Pedra",
    "gender": "M/F",
    "types": [
      "Pedra",
      "Psíquico"
    ],
    "stats": {
      "hp": 66,
      "atk": 50,
      "def": 60,
      "spAtk": 70,
      "spDef": 35,
      "spd": 55
    },
    "abilities": [
      "Sturdy",
      "Illuminate",
      "Solid Rock"
    ],
    "artwork": "./artworks/050.png",
    "lore": {
      "title": "Potro de Pedra",
      "description": "Ruxas, a evolução do Bruttas, são uma das evoluções mais demoradas e lentas que ocorrem na natureza, ou sem intervenção direta de humanos.\n\nPara que um Brutta evolua para Ruxa, é necessário que ele consuma uma quantidade significativa de minério de ferro. No entanto, como são criaturas lentas por natureza e não parecem distinguir entre as pedras que consomem enquanto cavam dentro de suas cavernas, o processo de evolução para um Ruxa pode levar décadas.\n\nDevido à sua nova forma e massa corporal, que demanda mais e melhores fontes nutricionais, os Ruxas são muito mais ativos do que suas formas anteriores.\n\nEles exploram cada vez mais as profundezas das cavernas que habitam em busca de rochas ricas em minério de ferro para consumir.\n\nExistem relatos de Ruxas que deixaram as cavernas para se aventurarem nas planícies, talvez em busca de alimento ou porque estavam fugindo de monstros mais fortes. No entanto, dadas raras exceções, esses espécimes acabam perecendo nas grandes pradarias, pois falta o tipo de rocha com os minerais necessários para sustentá-los.\n\nSomente os membros mais fortes, ou sortudos, da espécie conseguem chegar a outras cavernas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "051",
    "number": 51,
    "name": "Rochedrome",
    "subtitle": "Alazão de Cristal",
    "gender": "M/F",
    "types": [
      "Pedra",
      "Psíquico"
    ],
    "stats": {
      "hp": 92,
      "atk": 70,
      "def": 95,
      "spAtk": 112,
      "spDef": 55,
      "spd": 82
    },
    "abilities": [
      "Sturdy",
      "Illuminate",
      "Solid Rock"
    ],
    "artwork": "./artworks/051.png",
    "lore": {
      "title": "Alazão de Cristal",
      "description": "A evolução final dos Rochedromes, conhecidos como \"cavalos de pedra\", está entre os Monstros mais raros da Região, sendo encontrados apenas nas profundezas das maiores cavernas da Região de Joia, onde a única luz é emitida pelos cristais espalhados por seus corpos.\n\nRezam as lendas que todas as cavernas da Região, não importa quão antigas, foram cavadas por eles, usando seus poderes telecinéticos para mover grandes quantidades de pedra em busca de minérios preciosos para alimentar seu núcleo de cristal.\n\nAté hoje, ninguém jamais chegou ao fundo de uma caverna habitada por Rochedromes (nem mesmo o membro da Elite Quatro Alexandre), e também não se sabe quão profundas elas podem ser.\n\nPor serem criaturas essencialmente imortais (enquanto tiverem comida, acredita-se que são incapazes de morrer devido à idade), os corpos dos Rochedromes, ou as rochas e cristais polidos e refinados ao longo de décadas e séculos, são vistos como incrivelmente valiosos por colecionadores ricos e pesquisadores sem escrúpulos morais.\n\nMesmo que caçar um Monstro como esse não seja uma tarefa fácil, dadas as condições inóspitas de seus habitats e sua tremenda força, uma ONG foi criada pelos irmãos Alexandre (Elite Quatro) e Dener (Líder de Ginásio) para cercar e proteger as cavernas onde essas criaturas vivem, com o objetivo de evitar uma catástrofe ambiental da qual a região não poderia se recuperar.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "052",
    "number": 52,
    "name": "Eva",
    "subtitle": "Broto de Feijão",
    "gender": "F",
    "types": [
      "Planta"
    ],
    "stats": {
      "hp": 65,
      "atk": 40,
      "def": 53,
      "spAtk": 45,
      "spDef": 40,
      "spd": 65
    },
    "abilities": [
      "Grassy Terrain",
      "Rooter",
      "Harvest"
    ],
    "artwork": "./artworks/052.png",
    "lore": {
      "title": "Broto de Feijão",
      "description": "Similar aos Rochedromes, as Evas são outros Monstros que desafiam o entendimento dos Pesquisadores quanto à distinção entre Fauna e Flora.\n\nElas \"nascem\" quando a fruta de uma Gaia cai de seus galhos, assim como uma árvore normal.\n\nEncontradas apenas em florestas especialmente antigas, o único habitat das Gaias, elas são criaturas extremamente ariscas em relação aos humanos, escondendo-se ao menor sinal de presença.\n\nNos raros momentos em que foi possível observar um espécime na natureza, foi notado que não são particularmente ativas, preferindo passar a maior parte dos dias tomando banhos de sol e recolhendo-se em tocas cavadas entre as raízes de grandes árvores durante a noite, sendo que árvores especialmente grandes e antigas abrigam dúzias delas.\n\nDevido à sua raridade e natureza arisca, e à forma como nascem, são pouquíssimos os casos relatados de Treinadores que conseguiram domar uma dessas criaturas, e há ainda menos relatos confiáveis sobre como alguém poderia fazer isso, além de como cuidar e treinar uma Eva após a domesticação.\n\nEntre os casos registrados, apenas antigos Campeões e membros da Elite Quatro foram confirmados como mestres dessas criaturas, mas mesmo eles jamais revelaram os métodos utilizados para sua captura ou treinamento, com um deles apenas fazendo uma breve menção a uma \"Floresta Anciã\" localizada em algum lugar da Região Joia.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "053",
    "number": 53,
    "name": "Roodra",
    "subtitle": "Pequeno Tronco",
    "gender": "F",
    "types": [
      "Planta",
      "Dragão"
    ],
    "stats": {
      "hp": 85,
      "atk": 72,
      "def": 86,
      "spAtk": 80,
      "spDef": 60,
      "spd": 52
    },
    "abilities": [
      "Grassy Terrain",
      "Rooter",
      "Harvest"
    ],
    "artwork": "./artworks/053.png",
    "lore": {
      "title": "Pequeno Tronco",
      "description": "Em comparação à sua forma anterior, as Roodras são criaturas muito mais amigáveis, pelo menos no que diz respeito a outros Monstros.\n\nNas raras ocasiões em que foram observadas na natureza, estavam sempre cercadas de pequenos Monstros das mais diversas espécies, seguindo-as enquanto rondam as grandes florestas.\n\nAcredita-se que isso se deve a um composto especial que as Roodras liberam, incentivando e acelerando o crescimento da flora ao seu redor, fazendo com que frutas cresçam fora de época e caiam dos galhos conforme a Roodra passa perto da árvore.\n\nNão se sabe se esse composto afeta outras criaturas e é por isso que elas a seguem, ou se elas simplesmente entendem que as Roodras são uma existência a ser protegida pelos efeitos que causam em outras plantas.\n\nAté pouco tempo atrás, acreditava-se que esses relatos eram apenas meras lendas.\n\nUma das mais famosas diz respeito à origem da Floresta Escura, descrevendo como, em tempos antigos, humanos que a adentravam em busca de comida ou madeira serrada eram confrontados por uma Gaia verdadeiramente gigante, com uma floresta de Roodras às suas raízes e uma alcateia de Fenrirs e Freyas de tamanho nunca antes visto desde aquela época até os dias de hoje.\n\nObviamente, mitos e lendas frequentemente exageram ou distorcem fatos com o objetivo de contar uma história melhor ou transmitir uma lição, mas, dadas as descobertas mais recentes, é no mínimo interessante investigar lendas como essa.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "054",
    "number": 54,
    "name": "Gaia",
    "subtitle": "Árvore da Vida",
    "gender": "F",
    "types": [
      "Planta",
      "Dragão"
    ],
    "stats": {
      "hp": 110,
      "atk": 94,
      "def": 112,
      "spAtk": 101,
      "spDef": 70,
      "spd": 63
    },
    "abilities": [
      "Grassy Terrain",
      "Rooter",
      "Harvest"
    ],
    "artwork": "./artworks/054.png",
    "lore": {
      "title": "Árvore da Vida",
      "description": "Um Monstro considerado como uma mera lenda durante séculos, até que uma Treinadora apareceu na final do Campeonato da Liga com uma em seu time e derrotou o Campeão da época, tornando-se a nova Campeã e sendo consagrada como uma lenda junto de sua Gaia.\n\nAs frutas produzidas em seus galhos são consideradas por muitos como ervas medicinais naturais, capazes de curar qualquer doença, ferimento e, nas lendas mais extraordinárias, trazer os mortos de volta à vida.\n\nA mais famosa das lendas envolvendo as Gaias é a da \"Floresta Branca\", supostamente localizada no subsolo de onde hoje se encontra o \"Deserto das Pradarias\".\n\nEssa grande floresta subterrânea seria um verdadeiro Éden para todo e qualquer Monstro Planta ou Inseto e teria sido criada pela \"Gaia Primordial\", a \"Mãe de Todas as Florestas\" da Região de Jóia.\n\nMuitos exploradores passaram suas vidas inteiras procurando em vão por esta jóia perdida, usando como argumento monstros encontrando fora de seu habitat, como as Louvas, para justificar suas expedições. Mas mesmo após décadas de procura e milhões gastos, nenhum rastro concreto da \"Floresta Branca\" jamais foi encontrado.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "055",
    "number": 55,
    "name": "Harpinne",
    "subtitle": "Grifo Filhote",
    "gender": "M/F",
    "types": [
      "Voador",
      "Dragão"
    ],
    "stats": {
      "hp": 50,
      "atk": 65,
      "def": 43,
      "spAtk": 55,
      "spDef": 46,
      "spd": 60
    },
    "abilities": [
      "Gale Wings",
      "Tornado Bravo"
    ],
    "artwork": "./artworks/055.png",
    "lore": {
      "title": "Grifo Filhote",
      "description": "A Árvore da Vida é, sem dúvida, o ponto mais fascinante de toda a região. Visível a longas distâncias em todas as direções, ela é tão alta que, durante as épocas de maior umidade, a neve se acumula nos galhos do topo. A única espécie que habita um ambiente tão singular é a família evolutiva dos Griffom.\n\nNos enormes ninhos da árvore, nascem ninhadas de 2 a 5 filhotes a cada ciclo de 4 anos. Os pequeninos permanecem lá por meses, até que desenvolvam penas nas asas e aprendam a voar. Embora pareçam frágeis e mal adaptados ao seu ambiente, os Harpinne são capazes de planar e se mover com grande habilidade entre os gigantescos galhos da Árvore da Vida. Como essa é a área de preservação ambiental mais vigiada da região, hoje esses monstrinhos conseguem crescer sem problemas, atingindo a idade adulta. Eles são tão resistentes que até uma queda do ninho não representa grande risco para eles.\n\nAntes da intervenção humana, os Harpinne que caíam da árvore eram abandonados pelas mães e forçados a aprender a sobreviver sozinhos. Hoje, porém, esses monstrinhos são resgatados e levados para viveiros, onde são preservados e estudados.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "056",
    "number": 56,
    "name": "Griffom",
    "subtitle": "Rei da Floresta",
    "gender": "M/F",
    "types": [
      "Voador",
      "Dragão"
    ],
    "stats": {
      "hp": 100,
      "atk": 110,
      "def": 80,
      "spAtk": 100,
      "spDef": 70,
      "spd": 95
    },
    "abilities": [
      "Gale Wings",
      "Tornado Bravo"
    ],
    "artwork": "./artworks/056.png",
    "lore": {
      "title": "Rei da Floresta",
      "description": "Por muitos anos, o Griffom foi o monstro mais cobiçado de toda a região. Desde sua descoberta, logo após a chegada dos imigrantes, os chifres dos Griffom passaram a ser usados como matéria-prima para a pigmentação de tecidos nobres. Posteriormente, descobriu-se que as fibras dos chifres, assim como a penugem, também eram excelentes isolantes térmicos e elétricos, o que aumentou ainda mais a demanda pela caça desses monstrinhos.\n\nA situação se tornou tão crítica que, hoje, existem aproximadamente 70 Griffom em toda a região. Cinquenta deles estão na área de proteção ambiental da Árvore da Vida, e os outros 20 estão catalogados sob a posse do Instituto de Pesquisas da Floresta Escura, sob a tutela de alguns poucos treinadores que possuem a licença de treinamento de mais alta classe.\n\nMesmo assim, esses Griffom estão sujeitos a visitas constantes da associação de rangers, que fiscaliza o estado de saúde dos monstrinhos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "057",
    "number": 57,
    "name": "Punchy",
    "subtitle": "Pequeno Treinador",
    "gender": "M/F",
    "types": [
      "Lutador"
    ],
    "stats": {
      "hp": 62,
      "atk": 75,
      "def": 63,
      "spAtk": 52,
      "spDef": 63,
      "spd": 45
    },
    "abilities": [
      "Rattled",
      "Inner Focus",
      "Unseen Fist"
    ],
    "artwork": "./artworks/057.png",
    "lore": {
      "title": "Pequeno Treinador",
      "description": "Os Punchy são originários das montanhas do sul e vivem ao longo da cordilheira até a divisa com as montanhas nevadas do norte. Eles moram com seus pais e têm contato frequente com outros da mesma espécie, pois são muito sociáveis, embora muitas vezes se comuniquem através de batalhas. Uma cena comum observada por exploradores e pesquisadores é a famosa roda de Punchy, onde os pais observam de longe enquanto os pequenos treinam em duplas. Acredita-se que os Punchy formam laços para a vida toda durante esses treinos.\n\nPara um Punchy, o mais importante é aprimorar as técnicas de combate que aprendem com seus pais, pois sua sobrevivência nas montanhas depende de sua força, e os outros Punchy respeitam mais os mais fortes. Às vezes, os monstrinhos levam os treinos muito a sério e podem ficar sem ar em grandes altitudes, o que leva seus pais a levarem os filhotes para descansar na base da montanha com frequência. Por isso, as montanhas do sul têm cercas e placas alertando sobre os perigos de encontrar ursos na região.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "058",
    "number": 58,
    "name": "Pooh-chan",
    "subtitle": "Panda Guarda Costas",
    "gender": "M/F",
    "types": [
      "Lutador"
    ],
    "stats": {
      "hp": 100,
      "atk": 118,
      "def": 96,
      "spAtk": 76,
      "spDef": 96,
      "spd": 66
    },
    "abilities": [
      "Rattled",
      "Inner Focus",
      "Unseen Fist"
    ],
    "artwork": "./artworks/058.png",
    "lore": {
      "title": "Panda Guarda Costas",
      "description": "Quando um Punchy conclui seu treinamento, ele evolui para Pooh-chan e se afasta da família em busca de sua própria técnica. Quando jovens, estes monstrinhos encontram outros grupos com frequência e desafiam seus líderes para lutas a fim de ficarem mais fortes. A jornada de um Pooh-chan à vida adulta é cheia de desafios e aprendizados.\n\nPor mais que haja muitas termas de Tortto nas montanhas do sul, poucos hotéis são abertos na região porque as termas são os lugares favoritos dos Pooh-chan. Ao fim da tarde, eles costumam levar os filhotes para descansar nas águas quentes e terapêuticas, onde permanecem até o amanhecer, quando começa mais um dia de caça e treinamento. Seu ciclo reprodutivo também depende vitalmente dessas termas, pois é onde os filhotes nascem e vivem seus primeiros dias.\n\nPooh-chan são abundantes na região e, por serem muito disciplinados, são treinados para guardar casas mais afortunadas e alguns espaços particulares. As leis de proteção a eles se limitam às termas, já que há pouco interesse e disponibilidade em caçar monstros tão fortes e sociais.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "059",
    "number": 59,
    "name": "Caroch",
    "subtitle": "Besouro Armadura",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Aço"
    ],
    "stats": {
      "hp": 45,
      "atk": 48,
      "def": 55,
      "spAtk": 30,
      "spDef": 35,
      "spd": 30
    },
    "abilities": [
      "Unburden",
      "SoundProof",
      "HeatProof"
    ],
    "artwork": "./artworks/059.png",
    "lore": {
      "title": "Besouro Armadura",
      "description": "As montanhas de águas termais são o lar da resistente e disciplinada espécie dos Caroch. Conhecidos como Besouros Armadura, eles dificilmente são vistos sozinhos, quase sempre formando pequenos grupos liderados por Carocles, que se dedicam a ensinar os menores sobre luta, disciplina e sobrevivência. Desde cedo, vivem sob as condições de baixa temperatura e ar rarefeito das montanhas, e raramente têm acesso às termas de Tortto, que são território dos Pooh-Chan.\n\nOs Caroch são conhecidos por sua lealdade e por aprenderem a combater com extrema eficiência, sendo, por isso, muito cobiçados pelos treinadores que conhecem a espécie. No entanto, para capturar um desses na natureza, é necessário antes desafiar o Carocles responsável por ele. Afinal, o treinador deve provar que é um guerreiro mais apto para receber o aluno.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "060",
    "number": 60,
    "name": "Carocles",
    "subtitle": "Besouro Guerreiro",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Aço"
    ],
    "stats": {
      "hp": 60,
      "atk": 70,
      "def": 65,
      "spAtk": 40,
      "spDef": 51,
      "spd": 50
    },
    "abilities": [
      "Unburden",
      "SoundProof",
      "HeatProof"
    ],
    "artwork": "./artworks/060.png",
    "lore": {
      "title": "Besouro Guerreiro",
      "description": "Quando completam o rigoroso treinamento, os Caroch evoluem para Carocles e passam a buscar seu próprio grupo de alunos para treinar. O evento que marca a evolução dos pequenos Caroch também estabelece a liberdade do Carocles que os treinou, permitindo que ele procure algo para proteger com sua força de guerreiro.\n\nComumente, eles se reproduzem nessa fase e distribuem seus inúmeros ovos pelas montanhas, para que possam ser encontrados por outros Carocles em busca de discípulos. Aparentemente, por serem criados longe dos próprios pais, os Caroch tornam-se mais fortes.\n\nPouco se sabe sobre o método de evolução dos Carocles para Excalicles, mas os moradores das montanhas costumam dizer que um Carocles só evolui quando encontra algo que realmente valha a pena proteger.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "061",
    "number": 61,
    "name": "Excalicles",
    "subtitle": "Samurai das Montanhas",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Aço"
    ],
    "stats": {
      "hp": 80,
      "atk": 100,
      "def": 115,
      "spAtk": 70,
      "spDef": 73,
      "spd": 80
    },
    "abilities": [
      "Unburden",
      "SoundProof",
      "HeatProof"
    ],
    "artwork": "./artworks/061.png",
    "lore": {
      "title": "Samurai das Montanhas",
      "description": "Os Carocles mais experientes e fortes conseguem atingir a forma de Excalicles. Nessa forma, eles tendem a se tornar mais reclusos e raramente adotam novos aprendizes, pois as batalhas que travam costumam ser muito perigosas para os menores.\n\nÉ extremamente raro encontrar um Excalicles na natureza, pois eles são escassos e protegem áreas muito específicas. Dizem que, ao entrar no território de um deles, ele emite um som estridente de metal tilintando, que serve como aviso. Caso esse aviso seja ignorado, o Excalicles não hesitará em atacar qualquer inimigo que permaneça em seu caminho.\n\nObstinados e difíceis de derrubar, os Excalicles estão entre os tipos de inseto favoritos nos torneios de toda a região. Quando entendem que vale a pena lutar pelo seu treinador, eles raramente caem diante de seus adversários.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "062",
    "number": 62,
    "name": "Candy",
    "subtitle": "Pequeno Marshmallow",
    "gender": "M/F",
    "types": [
      "Lutador",
      "Fada"
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 32,
      "spAtk": 45,
      "spDef": 32,
      "spd": 30
    },
    "abilities": [
      "Sticky Hold"
    ],
    "artwork": "./artworks/062.png",
    "lore": {
      "title": "Pequeno Marshmallow",
      "description": "Um conto infantil muito popular na região diz que os Candy são doces que têm tanto medo de ser devorados que criam pernas e saem correndo. Verdade ou não, sabe-se que essa espécie não existe há muito tempo como as outras da região.\n\nOs Candy habitam os arredores de vilarejos e cidades pequenas. Parecem estar profundamente associados à presença de humanos e ao contato mais próximo com a natureza. Alimentam-se basicamente de frutos ou, quando conseguem, roubam doces das pessoas.\n\nInfelizmente, apesar de numerosos, os Candy são uma fonte de alimento muito saborosa para qualquer outra espécie. Por isso, suas vidas costumam ser bem curtas. Somente os mais fortes e espertos vivem tempo suficiente para se tornarem Sonhos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "063",
    "number": 63,
    "name": "Sonho",
    "subtitle": "Doce Lutador",
    "gender": "M/F",
    "types": [
      "Lutador",
      "Fada"
    ],
    "stats": {
      "hp": 60,
      "atk": 60,
      "def": 50,
      "spAtk": 60,
      "spDef": 50,
      "spd": 40
    },
    "abilities": [
      "Sticky Hold"
    ],
    "artwork": "./artworks/063.png",
    "lore": {
      "title": "Doce Lutador",
      "description": "O Candy que aprende a abrir caminho entre seus predadores na porrada torna-se um Sonho. Maior, mais forte e muito agressivo, esse monstrinho não costuma dar uma segunda chance a quem ousa persegui-lo, pois, apesar de ser uma presa mais difícil, ainda é um doce ainda maior para ser devorado.\n\nAo mesmo tempo em que é bom para os Sonhos se manterem perto dos vilarejos, também é vantajoso para os humanos ter essas criaturinhas por perto, pois elas acabam atraindo e lidando com os monstros selvagens que poderiam causar problemas às pessoas. De uma forma completamente inesperada, a natureza adaptou-se à presença dos humanos na região.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "064",
    "number": 64,
    "name": "Nappolithai",
    "subtitle": "Doce Kickboxer",
    "gender": "M/F",
    "types": [
      "Lutador",
      "Fada"
    ],
    "stats": {
      "hp": 80,
      "atk": 100,
      "def": 30,
      "spAtk": 90,
      "spDef": 100,
      "spd": 90
    },
    "abilities": [
      "Sticky Hold",
      "Reckless",
      "Glicose"
    ],
    "artwork": "./artworks/064.png",
    "lore": {
      "title": "Doce Kickboxer",
      "description": "Os Sonhos que lutam mais com esperteza e menos com força acabam se tornando Nappolithai, monstros extremamente raros na natureza, sendo mais comuns apenas nas mãos de treinadores que conseguem conduzir o treinamento dessas criaturinhas para que se transformem devidamente.\n\nSe sua forma anterior já era perigosa, os Nappolithai são ainda mais ágeis e versáteis, contando com poderosos golpes físicos do tipo Luta e golpes especiais do tipo Fairy para atacar à distância. Muito subestimados pela maioria, apenas os bons treinadores de monstrinhos lutadores entendem o real valor de um Nappolithai em combate.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "065",
    "number": 65,
    "name": "Cannela",
    "subtitle": "Doce Puglilista",
    "gender": "M/F",
    "types": [
      "Lutador",
      "Fada"
    ],
    "stats": {
      "hp": 120,
      "atk": 112,
      "def": 80,
      "spAtk": 70,
      "spDef": 90,
      "spd": 40
    },
    "abilities": [
      "Sticky Hold",
      "Fluffy",
      "Glicose"
    ],
    "artwork": "./artworks/065.png",
    "lore": {
      "title": "Doce Puglilista",
      "description": "Os Sonhos que usam mais a força do que a inteligência acabam evoluindo para Cannela. Estes são o completo oposto dos Nappolithai, sendo especializados em movimentos de curta distância, mas extremamente eficientes nisso.\n\nRecentemente, algumas padarias e confeitarias têm usado esses monstrinhos em suas propagandas. Aparentemente, eles se tornaram muito populares depois que um padeiro apareceu na TV por ter tirado a carteira de treinador para poder usar um desses como assistente. Ao que tudo indica, os Cannela são muito bons para sovar massa.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "066",
    "number": 66,
    "name": "Raioh",
    "subtitle": "Potro do Raio Azul",
    "gender": "M/F",
    "types": [
      "Elétrico",
      "Gelo"
    ],
    "stats": {
      "hp": 60,
      "atk": 70,
      "def": 75,
      "spAtk": 72,
      "spDef": 30,
      "spd": 77
    },
    "abilities": [
      "Stamina",
      "Lightning Rod",
      "Thermal Exchange"
    ],
    "artwork": "./artworks/066.png",
    "lore": {
      "title": "Potro do Raio Azul",
      "description": "Raiohs fazem parte de uma espécie peculiar de monstro. Os primeiros colonizadores, ao chegarem à Região Joia, imediatamente iniciaram um processo de captura e domesticação das Azullas e Raiohs, pois perceberam quão úteis eles seriam como animais de carga, transporte, viagem e rebanho. Enquanto a forma evoluída é conhecida por sua beleza e elegância, aliada ao seu poder e ferocidade, os filhotes são conhecidos por serem bastante desengonçados, necessitando de cuidados e supervisão constante pelas mães até que evoluam.\n\nApesar disso, ou talvez por conta disso, Raiohs são uma das espécies de monstro mais populares da Região, sendo adorados por crianças desde a época da colonização.\n\nEles eram comumente dados como presentes para jovens garotas nobres, filhas de mercadores ricos, ou como parte de um dote de casamento dentro das famílias aristocratas. Hoje em dia, ainda são bastante populares, mas mais presentes em parques, onde podem ser acariciados e montados por crianças.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "067",
    "number": 67,
    "name": "Azulla",
    "subtitle": "Tempestade Azul",
    "gender": "M/F",
    "types": [
      "Elétrico",
      "Gelo"
    ],
    "stats": {
      "hp": 92,
      "atk": 90,
      "def": 103,
      "spAtk": 110,
      "spDef": 53,
      "spd": 118
    },
    "abilities": [
      "Stamina",
      "Lightning Rod",
      "Thermal Exchange"
    ],
    "artwork": "./artworks/067.png",
    "lore": {
      "title": "Tempestade Azul",
      "description": "Os rebanhos desses monstros habitam as vastas planícies aos pés das gélidas montanhas do norte. Sua força e velocidade traem a beleza e elegância dessas criaturas. Conhecidos como as \"tempestades azuis\", quando correm em disparada, deixam para trás vários cristais de gelo. Esses cristais, ao serem magnetizados pela energia elétrica armazenada em seus chifres e dispersada por seu pelo, transformam-se em \"nevascas galopantes\". Essas nevascas acompanham o rebanho, servindo tanto como proteção contra predadores quanto como aliados para treinadores que buscam o poder e a majestade desses seres.\n\nQuando domesticados, são frequentemente utilizados como montarias para deslocamentos de longa distância por treinadores, além de desempenharem papéis em fazendas como produtores de leite e pele. A rara combinação de Gelo e Raio permite que esses monstros sobrevivam em diversas regiões, pois conseguem regular a temperatura ambiente para manter um clima gelado agradável.\n\nEm batalhas, é mais comum ver fêmeas, já que os machos da espécie são extremamente temperamentais, mesmo quando criados desde o nascimento. Portanto, apenas os melhores dos melhores treinadores são vistos com os Machos Azullas em seus times.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "068",
    "number": 68,
    "name": "Buffa",
    "subtitle": "Bisão de Pequenos Chifres",
    "gender": "M/F",
    "types": [
      "Terra"
    ],
    "stats": {
      "hp": 60,
      "atk": 66,
      "def": 68,
      "spAtk": 30,
      "spDef": 35,
      "spd": 40
    },
    "abilities": [
      "Sap Sipper",
      "Anger Point",
      "Bulletproof"
    ],
    "artwork": "./artworks/068.png",
    "lore": {
      "title": "Bisão de Pequenos Chifres",
      "description": "Uma das primeiras espécies de monstros domesticados pelos colonizadores iniciais da região, juntamente com as Azullas e Boltz, são os Buffas, encontrados nas grandes planícies e savanas locais. Sempre acompanhados e protegidos por seus pais, esses monstros aprendem, desde bebês, a lutar e a proteger seu território e uns aos outros, ao assistirem seus pais enfrentarem predadores muitas vezes maiores e mais fortes. Isso proporciona aos filhotes uma compreensão precoce da importância do trabalho em equipe e da unidade familiar (ou manada).\n\nQuando domesticados, eles são mantidos em fazendas, sendo utilizados principalmente na produção de pele, carne e leite, constituindo uma das fontes mais importantes de laticínios e outros alimentos na Região Joia.\n\nAo serem inseridos nesse ambiente controlado, os Buffas passam a considerar os outros monstros da fazenda como parte de seu rebanho e tentam protegê-los de ataques de monstros selvagens. Além disso, intercedem em brigas entre os demais monstros, desempenhando papéis tanto de protetores quanto de supervisores dos outros animais.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "069",
    "number": 69,
    "name": "Tohro",
    "subtitle": "Poderoso Bisão Terremoto",
    "gender": "M/F",
    "types": [
      "Terra"
    ],
    "stats": {
      "hp": 116,
      "atk": 120,
      "def": 112,
      "spAtk": 40,
      "spDef": 50,
      "spd": 50
    },
    "abilities": [
      "Sap Sipper",
      "Anger Point",
      "Bulletproof"
    ],
    "artwork": "./artworks/069.png",
    "lore": {
      "title": "Poderoso Bisão Terremoto",
      "description": "Apesar de não serem carnívoros, os Tohros estão entre os Monstros mais perigosos que alguém pode encontrar nas vastas planícies e savanas da Região Jóia. Sua ferocidade e territorialidade são equiparadas apenas pelo seu tamanho, com os machos adultos facilmente ultrapassando uma tonelada. Não é surpreendente que, ao galoparem pela savana, uma manada de Tohros seja mais do que capaz de causar um pequeno terremoto.\n\nUm dos comportamentos mais curiosos que eles exibem é o ato de se chafurdar em poços de lama, um processo que os ajuda a se refrescar e limpar seus grandes casacos de pelo, além de proteger seus filhotes de monstros insetos.\n\nOs Tohros criados em fazendas, quando não destinados à produção de pelo e carne, são utilizados para trabalhos manuais, como arar o campo para plantações, servindo como bestas de carga para carroças ou moinhos de grãos. Além disso, são comumente empregados como meios de transporte devido à sua imensa força e tamanho, permitindo-lhes carregar muitas mercadorias sem temer ataques, uma vez que poucos Monstros se atreveriam a atacar um Tohro adulto.\n\nTreinadores que os utilizam em batalhas preferem capturar Tohros selvagens, pois os criados em fazendas tendem a ter um temperamento mais ameno, não sendo adequados para participar em confrontos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "070",
    "number": 70,
    "name": "Wolly",
    "subtitle": "Ovelha Lã Elétrica",
    "gender": "M/F",
    "types": [
      "Elétrico"
    ],
    "stats": {
      "hp": 50,
      "atk": 45,
      "def": 50,
      "spAtk": 45,
      "spDef": 50,
      "spd": 55
    },
    "abilities": [
      "SteadFast",
      "Fur Coat"
    ],
    "artwork": "./artworks/070.png",
    "lore": {
      "title": "Ovelha Lã Elétrica",
      "description": "Outra espécie de monstro entre as primeiras domesticadas pelos colonos originais, os Woolys são Monstros extremamente dóceis, exibindo uma energia e disposição que contradizem o seu tamanho. Eles só param de brincar com outros Woolys quando interrompem para comer ou dormir. Não possuindo muita noção de sua força quando filhotes, não é incomum ver um Wooly derrubar uma árvore ou destruir uma rocha \"sem querer\" ao errar uma cabeçada. Esse comportamento persiste mesmo quando domesticados, causando sérios estragos em fazendas onde não são disciplinados durante a infância.\n\nNas fazendas, os Woolys são muito valiosos devido à sua lã, que, devido aos seus poderes elétricos, é um excelente isolante utilizado em construções e roupas pesadas para o inverno, além de ser empregada na fabricação de fios para transmissão de energia elétrica. Quando domesticados, eles se tornam ainda mais sociáveis, frequentemente brincando com Buffas e Raiohs, para o desespero de seus pais e fazendeiros. Trata-se de um monstro raro em times de Treinadores, devido à sua grande força, mas a dificuldade em discipliná-los.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "variants": [
      {
        "id": "070-A",
        "label": "Masculino",
        "gender": "M",
        "subtitle": "Ovelha Lã Elétrica",
        "types": [
          "Elétrico"
        ],
        "artwork": "./artworks/070-A.png",
        "stats": {
          "hp": 50,
          "atk": 45,
          "def": 50,
          "spAtk": 45,
          "spDef": 50,
          "spd": 55
        },
        "abilities": [
          "SteadFast",
          "Fur Coat"
        ],
        "description": "Outra espécie de monstro entre as primeiras domesticadas pelos colonos originais, os Woolys são Monstros extremamente dóceis, exibindo uma energia e disposição que contradizem o seu tamanho. Eles só param de brincar com outros Woolys quando interrompem para comer ou dormir. Não possuindo muita noção de sua força quando filhotes, não é incomum ver um Wooly derrubar uma árvore ou destruir uma rocha \"sem querer\" ao errar uma cabeçada. Esse comportamento persiste mesmo quando domesticados, causando sérios estragos em fazendas onde não são disciplinados durante a infância.\n\nNas fazendas, os Woolys são muito valiosos devido à sua lã, que, devido aos seus poderes elétricos, é um excelente isolante utilizado em construções e roupas pesadas para o inverno, além de ser empregada na fabricação de fios para transmissão de energia elétrica. Quando domesticados, eles se tornam ainda mais sociáveis, frequentemente brincando com Buffas e Raiohs, para o desespero de seus pais e fazendeiros. Trata-se de um monstro raro em times de Treinadores, devido à sua grande força, mas a dificuldade em discipliná-los."
      },
      {
        "id": "070-B",
        "label": "Feminino",
        "gender": "F",
        "subtitle": "Ovelha Lã Elétrica",
        "types": [
          "Elétrico"
        ],
        "artwork": "./artworks/070-B.png",
        "stats": {
          "hp": 50,
          "atk": 45,
          "def": 50,
          "spAtk": 45,
          "spDef": 50,
          "spd": 55
        },
        "abilities": [
          "SteadFast",
          "Fur Coat"
        ],
        "description": "Outra espécie de monstro entre as primeiras domesticadas pelos colonos originais, os Woolys são Monstros extremamente dóceis, exibindo uma energia e disposição que contradizem o seu tamanho. Eles só param de brincar com outros Woolys quando interrompem para comer ou dormir. Não possuindo muita noção de sua força quando filhotes, não é incomum ver um Wooly derrubar uma árvore ou destruir uma rocha \"sem querer\" ao errar uma cabeçada. Esse comportamento persiste mesmo quando domesticados, causando sérios estragos em fazendas onde não são disciplinados durante a infância.\n\nNas fazendas, os Woolys são muito valiosos devido à sua lã, que, devido aos seus poderes elétricos, é um excelente isolante utilizado em construções e roupas pesadas para o inverno, além de ser empregada na fabricação de fios para transmissão de energia elétrica. Quando domesticados, eles se tornam ainda mais sociáveis, frequentemente brincando com Buffas e Raiohs, para o desespero de seus pais e fazendeiros. Trata-se de um monstro raro em times de Treinadores, devido à sua grande força, mas a dificuldade em discipliná-los."
      }
    ]
  },
  {
    "id": "071",
    "number": 71,
    "name": "Boltz",
    "subtitle": "Bode dos Chifres Poderosos",
    "gender": "M",
    "types": [
      "Elétrico",
      "Psíquico"
    ],
    "stats": {
      "hp": 92,
      "atk": 100,
      "def": 90,
      "spAtk": 80,
      "spDef": 50,
      "spd": 80
    },
    "abilities": [
      "SteadFast",
      "Fur Coat",
      "Rock Head"
    ],
    "artwork": "./artworks/071.png",
    "lore": {
      "title": "Bode dos Chifres Poderosos",
      "description": "A evolução dos Woolys é um caso curioso de dimorfismo sexual, onde os chifres dos machos crescem incessantemente, tornando-se cada vez mais espiralados. Além disso, seus casacos de lã assumem a forma e a aparência das jaquetas. Enquanto isso, as fêmeas mantêm chifres menores, porém mais pontiagudos e defensivos, enquanto seus casacos de lã ficam maiores e mais fofos, capazes de abrigar seus filhotes.\n\nOutra transformação que ocorre nos machos é o aumento de sua agressividade e territorialidade. Brigas pela liderança do rebanho entre os machos com os maiores chifres são bastante comuns. Essas lutas representam um dos maiores espetáculos naturais da Região Joia, pois, ao se chocarem com seus enormes chifres, causam raios e ondas de choque psíquicas ao redor, fazendo com que outros Monstros e Boltz mais fracos desmaiem devido à enorme pressão psíquica exercida pelo choque.\n\nOs Boltz domesticados encontrados em fazendas são frequentemente vistos pastando ou dormindo em grandes grupos, utilizando seus poderes psíquicos para dormirem de forma mais relaxada. Sua lã gera energia elétrica estética ao ser raspada entre os indivíduos do bando. Os machos líderes do rebanho são os únicos que permanecem acordados, agindo ainda como protetores.\n\nIsso, no entanto, gera descontentamento entre Azullas e Tohros, pois essas espécies frequentemente lutam pela posição de líder do \"grande rebanho\" que é a fazenda. Os melhores fazendeiros, no entanto, sabem como fazer com que as três espécies aprendam a trabalhar juntas, tornando a fazenda um desafio para qualquer monstro ou ladrão que pense em assaltá-la facilmente.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "072"
  },
  {
    "id": "072",
    "number": 72,
    "name": "Nana",
    "subtitle": "Cabra do Sono",
    "gender": "F",
    "types": [
      "Elétrico",
      "Psíquico"
    ],
    "stats": {
      "hp": 92,
      "atk": 90,
      "def": 100,
      "spAtk": 60,
      "spDef": 100,
      "spd": 70
    },
    "abilities": [
      "SteadFast",
      "Fur Coat",
      "Magic Bounce"
    ],
    "artwork": "./artworks/072.png",
    "lore": {
      "title": "Cabra do Sono",
      "description": "As Nanas, diferentemente dos Boltz, têm os chifres menores, mais pontiagudos e defensivos, enquanto seus casacos de lã são maiores e mais fofos, capazes de abrigar seus filhotes.\n\nSeu temperamento é mais maleável que o dos machos da espécie, preferindo defender seus filhotes com seus poderes psíquicos, deixando os invasores confusos ou sonolentos.\n\nSão facilmente encontradas em planícies, pastando ou dormindo em grandes grupos, utilizando seus poderes psíquicos para dormirem de forma mais relaxada.\n\nOs machos líderes do rebanho são os únicos que permanecem acordados, atuando como protetores.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "071"
  },
  {
    "id": "073",
    "number": 73,
    "name": "Forka",
    "subtitle": "Boneco Amaldiçoado",
    "gender": "M/F",
    "types": [
      "Planta",
      "Fantasma"
    ],
    "stats": {
      "hp": 50,
      "atk": 50,
      "def": 20,
      "spAtk": 70,
      "spDef": 60,
      "spd": 55
    },
    "abilities": [
      "Insomnia",
      "Bad Dreams",
      "Cursed Body"
    ],
    "artwork": "./artworks/073.png",
    "lore": {
      "title": "Boneco Amaldiçoado",
      "description": "Populares das regiões rurais contam lendas sobre os Forkas surgirem de almas maldosas que se depararam com uma encruzilhada e não seguiram em frente para o pós-vida, vagando pelo mundo material até encontrar uma forma parecida com o corpo que possuíam em vida. Até hoje, não se sabe ao certo como um espantalho comum se torna um Forka, mas é comum que agricultores da região espalhem bonecos por suas plantações esperando que alguns deles ganhem vida repentinamente.\n\nSão extremamente arredios, espantando qualquer monstro pequeno que se aproxime de seu território. Apesar de seu temperamento, são covardes e evitam ao máximo um confronto direto, preferindo espreitar e assustar suas vítimas em vez de simplesmente atacá-las. Este hábito os transforma no controle de pragas perfeito para qualquer agricultor que enfrenta uma invasão de Corvins e Corvus.\n\nPor algum motivo, os Forkas das regiões rurais nunca evoluem. Os agricultores parecem entender muito bem essas criaturas e conhecem um método para evitar que se transformem nos perigosos Spantto.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "074",
    "number": 74,
    "name": "Spantto",
    "subtitle": "Fantasma Renegado",
    "gender": "M/F",
    "types": [
      "Planta",
      "Fantasma"
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 20,
      "spAtk": 128,
      "spDef": 100,
      "spd": 93
    },
    "abilities": [
      "Insomnia",
      "Bad Dreams",
      "Cursed Body"
    ],
    "artwork": "./artworks/074.png",
    "lore": {
      "title": "Fantasma Renegado",
      "description": "Diferentes de sua forma anterior, os Spantto são o terror na vida de qualquer um que esteja por perto. Muito mais agressivos que os Forka, eles costumam afugentar suas presas com visões tão aterrorizantes que são capazes de fazer desmaiar até mesmo um ser humano adulto.\n\nPor serem muito raros, pouco se sabe sobre suas reais capacidades e hábitos. Logo, muitas lendas correm acerca destas misteriosas criaturas. Dizem que os Spanttos são um puro aglomerado de energia negativa e que qualquer ser vivo que se aproxime de um terá azar por sete anos. Outra lenda diz que o Forka só evolui para Spantto quando consome as almas das pessoas de uma cidade inteira, permanecendo como o único habitante da cidade que agora é fantasma. Há ainda aqueles que dizem que eles se alimentam do medo e, por isso, aterrorizam tanto aqueles que entram em seu território.\n\nAinda mais raros que os Spantto, são aqueles que se arriscam a capturar e treinar esses monstros. Por serem muito inquietos durante a noite, eles tendem a fugir de suas pedras e aterrorizar aqueles que dormem por perto. Há relatos de treinadores que sofrem com pesadelos terríveis todas as noites por terem esses monstros na equipe.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "075",
    "number": 75,
    "name": "Cloudie",
    "subtitle": "Fada Nuvem de Algodão",
    "gender": "M/F",
    "types": [
      "Fada"
    ],
    "stats": {
      "hp": 100,
      "atk": 50,
      "def": 50,
      "spAtk": 50,
      "spDef": 50,
      "spd": 50
    },
    "abilities": [
      "Imposter"
    ],
    "artwork": "./artworks/075.png",
    "lore": {
      "title": "Fada Nuvem de Algodão",
      "description": "Os Cloudies estão no topo da lista dos monstros mais peculiares da região. Sua composição única permite que eles manipulem sua forma, volume e massa com muita liberdade.\n\nEssa característica especial lhes permite transformar-se em diversos objetos e até mesmo em outros monstros se forem observados por tempo suficiente. Uma maneira simples de detectar um Cloudie transformado é observar que eles não conseguem alterar a cor de seus corpos.\n\nDevido à sua timidez e habilidade de se transformar em objetos, é muito difícil encontrá-los na natureza. Isso dificulta a captura de espécimes para pesquisa e treinamento.\n\nOs pesquisadores debatem sobre as condições que originaram um monstro tão distinto de qualquer outro encontrado na região. A teoria mais aceita é que a capacidade de transformação dos Cloudies não é tão única assim, mas está relacionada à capacidade de evolução que quase todos os outros monstros têm. No entanto, os Cloudies são os únicos que conseguem controlar esse processo.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "076",
    "number": 76,
    "name": "Clocky",
    "subtitle": "Fantasma Saudosista",
    "gender": "M/F",
    "types": [
      "Aço",
      "Fantasma"
    ],
    "stats": {
      "hp": 50,
      "atk": 57,
      "def": 55,
      "spAtk": 55,
      "spDef": 60,
      "spd": 30
    },
    "abilities": [
      "Own Tempo",
      "Synchronize",
      "Rewind"
    ],
    "artwork": "./artworks/076.png",
    "lore": {
      "title": "Fantasma Saudosista",
      "description": "Não se sabe ao certo a real origem dos Clokys, o que temos são apenas crenças populares contadas pelos mais antigos. Nessas lendas, dizem que eles são almas amarguradas, que não conseguiram realizar seus sonhos em vida.\n\nEssas almas vagaram sem rumo, até encontrarem abrigo em pequenos relógios antigos. Ao se fundirem com esses objetos, acabaram dando vida a essa pequena criatura. Também se acredita que elas ainda possuem algumas memórias de suas vidas passadas.\n\nEsses seres são comumente encontrados em uma cidade que foi muito popular por sua fábrica de relógios no passado, mas hoje é praticamente uma cidade para os monstrinhos fantasmas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "077",
    "number": 77,
    "name": "Horloge",
    "subtitle": "Poltergeist do relógio",
    "gender": "M/F",
    "types": [
      "Aço",
      "Fantasma"
    ],
    "stats": {
      "hp": 70,
      "atk": 57,
      "def": 75,
      "spAtk": 75,
      "spDef": 70,
      "spd": 40
    },
    "abilities": [
      "Own Tempo",
      "Synchronize",
      "Rewind"
    ],
    "artwork": "./artworks/077.png",
    "lore": {
      "title": "Poltergeist do relógio",
      "description": "Os Clocky que vagam para fora da fábrica costumam juntar objetos que os lembrem de sua antiga vida. Embora já não tenham tantas memórias, apegam-se a pequenos pedaços de sucata e, assim, evoluem para Horloge.\n\nEsses monstrinhos são um tanto melancólicos, mas ficam muito felizes quando encontram um pedaço de sucata de que gostem, podendo permanecer de ânimo elevado por um bom tempo caso encontrem algum.\n\nNessa forma, são andarilhos e costumam chegar a lugares distantes de sua terra natal, abrigando-se em casas abandonadas durante o dia. A capital tem diversas lendas urbanas sobre fantasmas, que provavelmente têm origem nessas criaturinhas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "078",
    "number": 78,
    "name": "Tempos",
    "subtitle": "Senhor do Tempo",
    "gender": "M/F",
    "types": [
      "Aço",
      "Fantasma"
    ],
    "stats": {
      "hp": 83,
      "atk": 57,
      "def": 110,
      "spAtk": 125,
      "spDef": 110,
      "spd": 55
    },
    "abilities": [
      "Own Tempo",
      "Synchronize",
      "Rewind"
    ],
    "artwork": "./artworks/078.png",
    "lore": {
      "title": "Senhor do Tempo",
      "description": "Quando juntam sucata suficiente, os Horloge evoluem para Tempos, um monstrinho que dizem ter o poder de voltar no tempo, mas que já não tem mais memórias para se lembrar a quais tempos tanto queria retornar.\n\nEles mantêm o costume de vagar sem rumo durante a noite, mas, nessa forma, costumam voltar sempre para a mesma casa. Alguns retornam para Janicha por algum motivo, enquanto outros permanecem em cabanas abandonadas perto das estradas.\n\nPoucos são os treinadores que têm coragem de ir atrás e capturar um desses, mas os que conseguem têm ao seu lado um monstrinho poderoso, resistente e leal.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "079",
    "number": 79,
    "name": "Sandy",
    "subtitle": "Fada Ouro de Tolo",
    "gender": "M/F",
    "types": [
      "Fada",
      "Noturno"
    ],
    "stats": {
      "hp": 60,
      "atk": 40,
      "def": 60,
      "spAtk": 116,
      "spDef": 93,
      "spd": 115
    },
    "abilities": [
      "Run Away",
      "PickPocket",
      "Prankster"
    ],
    "artwork": "./artworks/079.png",
    "lore": {
      "title": "Fada Ouro de Tolo",
      "description": "Dentre os monstros mais raros da região, Sandy se destaca pelo peculiar hábito de guardar objetos que acha interessantes em um saco que carrega a todo momento. Muitas vezes, esses objetos pertencem a outros monstros ou pessoas, mas os Sandy não fazem distinção e simplesmente levam consigo tudo o que desejam.\n\nPor serem comumente atraídos por objetos que brilham, acredita-se que essas criaturas podem acumular grandes fortunas em pedras preciosas dentro de seus sacos. Por esse motivo, muitas pessoas começaram a caçar os Sandy em toda a região, o que os tornou cada vez menos numerosos e mais cautelosos quanto à aproximação de humanos.\n\nO mecanismo de defesa mais conhecido dos Sandy é o famoso pó do sono, que eles usam para desmaiar predadores e caçadores enquanto roubam tudo o que lhes pertence. Mesmo com a má fama, a lenda popular mais conhecida sobre os Sandy diz que eles usam o pó do sono nas pessoas para espiar seus sonhos, levando um objeto como \"pagamento\" para mais tarde trazerem o objeto mais desejado da pessoa.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "080",
    "number": 80,
    "name": "Mask",
    "subtitle": "Espírito Venenoso",
    "gender": "M/F",
    "types": [
      "Fantasma",
      "Venenoso"
    ],
    "stats": {
      "hp": 50,
      "atk": 55,
      "def": 40,
      "spAtk": 50,
      "spDef": 44,
      "spd": 43
    },
    "abilities": [
      "AfertMath",
      "Curious Medicine",
      "Disguise"
    ],
    "artwork": "./artworks/080.png",
    "lore": {
      "title": "Espírito Venenoso",
      "description": "Poucas décadas depois das grandes explorações do continente, as maiores cidades que conhecemos hoje já estavam muito bem estabelecidas. Dentre elas, na parte oeste, havia uma pequena, mas promissora cidadezinha próxima ao pântano, uma região conhecida por ter um solo ruim para o plantio e um ar podre que vinha das profundezas do pântano, mas rica em um mineral único, que os moradores acreditavam ter propriedades mágicas.\n\nPara extraí-lo, os moradores usavam máscaras protetoras e cavavam buracos nas partes rasas do pântano, buscando as pedras com pás e peneiras em mãos. Assim, mantiveram-se durante anos, até que um deles cavou fundo demais.\n\nO incidente conhecido como \"Sopro do Demônio\" foi causado pelo vazamento de uma das inúmeras bolhas de gás venenoso enterradas naquela região e foi responsável por tirar a vida de quase toda a população da cidadezinha, que hoje é conhecida como Vilarejo das Almas.\n\nDizem que os Mask nascem das almas daqueles que sofreram durante esse terrível incidente. Eles ainda vão até o pântano todos os dias para procurar minérios e voltam para o vilarejo à noite, impedidos de ter seu descanso.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "081",
    "number": 81,
    "name": "Peste",
    "subtitle": "Plague Doctor",
    "gender": "M/F",
    "types": [
      "Fantasma",
      "Venenoso"
    ],
    "stats": {
      "hp": 70,
      "atk": 100,
      "def": 90,
      "spAtk": 100,
      "spDef": 104,
      "spd": 80
    },
    "abilities": [
      "AfertMath",
      "Curious Medicine",
      "Disguise"
    ],
    "artwork": "./artworks/081.png",
    "lore": {
      "title": "Plague Doctor",
      "description": "Depois que uma nuvem de gás venenoso se espalhou pelas proximidades, um grande grupo de médicos se deslocou até a região na tentativa de encontrar um antídoto capaz de salvar o máximo de vidas possível. Mas, segundo registros históricos, muitos desses médicos acabaram sofrendo com o veneno, e os que sobreviveram nunca foram capazes de estudar a toxina a fundo. No entanto, descobriram que os mantos usados pelos moradores locais eram uma boa forma de proteção contra a contaminação pela pele. Hoje, dizem que o Mask evolui para Peste quando encontra o manto de proteção que costumava usar em vida.\n\nPor se sentirem mais protegidos, esses monstrinhos podem ser vistos à noite fora do Vilarejo das Almas. São muito atraídos por objetos brilhantes e tendem a passar semanas assombrando viajantes que carreguem algo que lhes chame a atenção.\n\nNa cultura local, os Pestes são fortemente associados ao mau-olhado, e há pessoas que prometem expulsar os monstrinhos que assombram moradores e viajantes. Esse é um serviço muito requisitado e bem pago, embora ninguém saiba ao certo o que esses \"despachantes\" fazem para afastar os pobres espíritos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "082",
    "number": 82,
    "name": "Tintta",
    "subtitle": "Polvo dos Corais",
    "gender": "M/F",
    "types": [
      "Venenoso",
      "Fada"
    ],
    "stats": {
      "hp": 50,
      "atk": 40,
      "def": 60,
      "spAtk": 40,
      "spDef": 63,
      "spd": 43
    },
    "abilities": [
      "Cute Charm",
      "Dazzling",
      "Sticky"
    ],
    "artwork": "./artworks/082.png",
    "lore": {
      "title": "Polvo dos Corais",
      "description": "Os recifes da região abrigam uma variedade gigante de espécies. Dentre elas, uma das mais interessantes é a Tintta. Desde o estágio de ovo, são embaladas pela doce canção de ninar das mães Celpha e lá permanecem até que finalmente nasçam no meio da primavera do quarto ano. Dizem que, quando os ovos eclodem, a mãe já não está mais no ninho e as Tintta devem crescer sem ouvir a voz dela para que possam cantar do seu próprio jeito.\n\nSeus corpos elásticos e viscosos lhes permitem rastejar entre as camadas mais profundas dos corais, onde nem mesmo os menores Murah conseguem entrar. Por terem o corpo muito frágil e precisarem sair das tocas para se alimentar, as Tintta contam com uma incrível habilidade de camuflagem, adaptando as cores de seu corpo a qualquer textura na qual estejam apoiadas. Se, mesmo assim, precisarem entrar em combate, elas expelem tinta na água quando se sentem ameaçadas. Além de camuflá-las, a tinta também contém uma toxina capaz de nocautear até mesmo os maiores Muraenna.\n\nDiferente das Celpha, as Tintta ainda não têm voz e passam por esta fase inteira forçando seus músculos vocais até que consigam cantar sua primeira canção. Neste momento, a pequena Tintta evolui para o próximo estágio.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "083",
    "number": 83,
    "name": "Celpha",
    "subtitle": "Pequena Sereia dos Corais",
    "gender": "M/F",
    "types": [
      "Venenoso",
      "Fada"
    ],
    "stats": {
      "hp": 93,
      "atk": 40,
      "def": 100,
      "spAtk": 40,
      "spDef": 115,
      "spd": 90
    },
    "abilities": [
      "Cute Charm",
      "Dazzling",
      "Sticky"
    ],
    "artwork": "./artworks/083.png",
    "lore": {
      "title": "Pequena Sereia dos Corais",
      "description": "Celpha estão entre os monstrinhos mais inteligentes que existem. Como não são muito fortes nem ágeis, costumam traçar estratégias, tanto para fugir de predadores quanto para caçar suas presas, usando sua tinta venenosa para atordoar, sua voz para confundir predadores ou atrair presas e sua camuflagem para passar despercebidas.\n\nTal qual as marés, as Celpha são fortemente influenciadas pelas fases da lua. São mais pacíficas e suscetíveis à captura durante as luas cheias, quando costumeiramente buscam parceiros para acasalar.\n\nA verdadeira face dessas criaturinhas se revela na escuridão da lua nova, quando elas se tornam mais ariscas e cantam uma bela canção em coro que se assemelha muito à bela voz de uma cantora humana. Nestas mesmas ocasiões, os corais da região liberam seus esporos fotoluminescentes na água a fim de atrair os peixes para que carreguem suas partículas e lhes permitam se expandir pela costa. Este fenômeno é conhecido na região como a canção das profundezas.\n\nHá documentos históricos de marinheiros que se depararam com a canção das profundezas e afirmam ter sido enfeitiçados pela música na região. Segundo eles, as luzes pareciam revelar a figura de lindas mulheres na água que chamavam por eles. As navegações que passaram pela região sempre notificaram baixas durante este trecho.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "084",
    "number": 84,
    "name": "Juvem",
    "subtitle": "Leão Marinho Filhote",
    "gender": "M/F",
    "types": [
      "Água",
      "Voador"
    ],
    "stats": {
      "hp": 50,
      "atk": 45,
      "def": 45,
      "spAtk": 45,
      "spDef": 30,
      "spd": 25
    },
    "abilities": [
      "Thick Fat",
      "Storm Drain",
      "Drizzle"
    ],
    "artwork": "./artworks/084.png",
    "lore": {
      "title": "Leão Marinho Filhote",
      "description": "Juvem são uma espécie bastante numerosa no litoral das montanhas congeladas. Predados principalmente pelos Presa e pelos Wallberg, esses monstrinhos nunca encontraram paz, tanto na água quanto em terra.\n\nDurante a época de acasalamento, o litoral congelado é povoado por milhares dessas criaturinhas, protegidas por seus pais durante as primeiras semanas de vida, até que os pequenos Juvem desenvolvam suas próprias nadadeiras e jubas de nuvem.\n\nNo final de março, seus pais voam de volta para o mar em busca de alimento, levando consigo os Juvem que aprenderam a voar e deixando para trás aqueles que, infelizmente, não conseguiram se desenvolver o suficiente.\n\nPesquisadores suspeitam que, por ser uma espécie de monstrinho muito leve e ter grandes predadores em todos os ambientes onde vivia, ela adquiriu o tipo Voador ao longo da história como uma forma de escapar.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "085",
    "number": 85,
    "name": "Mariem",
    "subtitle": "Leão Marinho Jovem",
    "gender": "M/F",
    "types": [
      "Água",
      "Voador"
    ],
    "stats": {
      "hp": 80,
      "atk": 65,
      "def": 75,
      "spAtk": 75,
      "spDef": 40,
      "spd": 36
    },
    "abilities": [
      "Thick Fat",
      "Storm Drain",
      "Drizzle"
    ],
    "artwork": "./artworks/085.png",
    "lore": {
      "title": "Leão Marinho Jovem",
      "description": "Vivendo a maior parte de suas vidas no mar, os Mariem procuram se alimentar o máximo possível para fortalecer seus corpos para a evolução final, quando estarão finalmente preparados para a época de acasalamento.\n\nMesmo que sejam capazes de voar e mergulhar, se alimentando tanto de pequenos pássaros quanto de peixes, os Mariem precisam parar em alguma ilha ou em algum iceberg para descansar. Na maior parte das vezes, é nesse momento que o iceberg se revela um Wallberg, que aproveita a oportunidade para fazer um lanchinho.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "086",
    "number": 86,
    "name": "Leomar",
    "subtitle": "Leão dos Mares",
    "gender": "M/F",
    "types": [
      "Água",
      "Voador"
    ],
    "stats": {
      "hp": 115,
      "atk": 90,
      "def": 110,
      "spAtk": 110,
      "spDef": 54,
      "spd": 43
    },
    "abilities": [
      "Thick Fat",
      "Storm Drain",
      "Drizzle"
    ],
    "artwork": "./artworks/086.png",
    "lore": {
      "title": "Leão dos Mares",
      "description": "Quando finalmente evoluem para Leomar, esses monstrinhos voltam para a costa do continente, onde permanecem disputando território e comida entre si, até o mês de março, quando se reúnem na praia para ter seus filhotes.\n\nDurante cinco dias no fim do mês, é possível ver milhares de Leomar com seus pequenos Juvem voando para o mar. Um evento que atrai turistas e pesquisadores do mundo todo para vislumbrar uma das cenas mais bonitas de toda a região.\n\nAlguns treinadores gostam de capturar Juvem durante essa época, já que muitos ficam para trás, abandonados nas praias. Existem alguns relatos de treinadores atacados por Presa, que caçavam Juvem capturados.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "087",
    "number": 87,
    "name": "Murah",
    "subtitle": "Peixe Pilha",
    "gender": "M/F",
    "types": [
      "Água",
      "Elétrico"
    ],
    "stats": {
      "hp": 35,
      "atk": 40,
      "def": 35,
      "spAtk": 50,
      "spDef": 38,
      "spd": 45
    },
    "abilities": [
      "Static",
      "Galvanize"
    ],
    "artwork": "./artworks/087.png",
    "lore": {
      "title": "Peixe Pilha",
      "description": "No verão milhares de ovos de Murah eclodem ao longo de todo o recife de corais da região, dando início a mais uma geração destas criaturinhas tão curiosas. Apesar de numerosos, os Murah são monstros solitários que estabelecem seu território entre os irmãos desde cedo.\n\nPor serem muito pequenas e sua carga elétrica ainda ser muito fraca para a defesa contra predadores, estas criaturinhas se escondem entre os corais onde nasceram e se alimentam de tudo aquilo o que é menor que elas. São oportunistas por necessidade.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "088",
    "number": 88,
    "name": "Murenna",
    "subtitle": "Morel Elétrico",
    "gender": "M/F",
    "types": [
      "Água",
      "Elétrico"
    ],
    "stats": {
      "hp": 50,
      "atk": 45,
      "def": 50,
      "spAtk": 45,
      "spDef": 50,
      "spd": 55
    },
    "abilities": [
      "Static",
      "Galvanize"
    ],
    "artwork": "./artworks/088.png",
    "lore": {
      "title": "Morel Elétrico",
      "description": "Em busca de presas mais nutritivas e territórios com menos concorrência, os Muraenna costumeiramente se distanciam um pouco dos recifes de corais. Fato que os torna muito mais fáceis de encontrar e, consequentemente, causam alguns acidentes devido a sua natureza territorialista.\n\nEstas criaturas demonstram uma capacidade incrível de gerar, armazenar e liberar energia elétrica através de um órgão que parte da base da crista até a cauda. Além das perigosas descargas elétricas, descobriu-se recentemente que os Muraenna são capazes de expandir um campo elétrico muito fraco a até alguns metros de distância de seu corpo para detectar possíveis presas e predadores vindos de qualquer direção.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "089",
    "number": 89,
    "name": "Moreha",
    "subtitle": "Terror do Alto Mar",
    "gender": "M/F",
    "types": [
      "Água",
      "Elétrico"
    ],
    "stats": {
      "hp": 65,
      "atk": 115,
      "def": 70,
      "spAtk": 90,
      "spDef": 80,
      "spd": 115
    },
    "abilities": [
      "Static",
      "Galvanize"
    ],
    "artwork": "./artworks/089.png",
    "lore": {
      "title": "Terror do Alto Mar",
      "description": "Moreha são aqueles que se tornaram grandes demais para habitar as redondezas dos recifes. O mar aberto fornece o espaço e a abundância de alimentos que esses monstros do mar precisam para sobreviver. Território que eles deixam apenas para se reproduzir durante a primavera nos recifes de corais.\n\nExtremamente ágeis, atacam com grandes descargas elétricas a longas distâncias, o que os coloca quase no topo da cadeia alimentar marítima da região. Essas criaturas são tão perigosas que se recomenda o acompanhamento de especialistas em vida marinha em qualquer expedição de mergulho em águas mais profundas.\n\nAté hoje, permanece um grande mistério em torno dos Moreha. Aparentemente, não há em seu organismo nenhuma forma de prevenir que se machuquem com o próprio choque, mas mesmo assim, esses incríveis seres seguem disparando suas descargas elétricas ilesas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "090",
    "number": 90,
    "name": "Helmie",
    "subtitle": "Cabeça de Aço",
    "gender": "M/F",
    "types": [
      "Aço",
      "Água"
    ],
    "stats": {
      "hp": 50,
      "atk": 60,
      "def": 50,
      "spAtk": 20,
      "spDef": 20,
      "spd": 32
    },
    "abilities": [
      "Skill Link",
      "Sharpness",
      "Swift Swim"
    ],
    "artwork": "./artworks/090.png",
    "lore": {
      "title": "Cabeça de Aço",
      "description": "Habitantes da grande baía do leste, esses leais e perseverantes monstrinhos preferem viver em águas calmas devido à dificuldade que têm em se mover com suas barbatanas ainda em desenvolvimento.\n\nA grande carapaça metálica em volta de suas cabeças lhes garante a força e a proteção de que precisam enquanto ainda são pequenos, embora a utilizem raramente, já que estão quase sempre sob a proteção dos pais.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "091",
    "number": 91,
    "name": "Cavallera",
    "subtitle": "Cavalarinha Marinha",
    "gender": "M/F",
    "types": [
      "Aço",
      "Água"
    ],
    "stats": {
      "hp": 70,
      "atk": 115,
      "def": 98,
      "spAtk": 40,
      "spDef": 40,
      "spd": 68
    },
    "abilities": [
      "Skill Link",
      "Sharpness",
      "Swift Swim"
    ],
    "artwork": "./artworks/091.png",
    "lore": {
      "title": "Cavalarinha Marinha",
      "description": "Quando atingem a fase adulta, os Cavallera saem da baía e conquistam os mares, afiando suas poderosas barbatanas metálicas para as grandes disputas na época de acasalamento durante a primavera.\n\nNesse evento anual, os machos exibem suas jubas e o brilho de seus capacetes para as fêmeas, e às vezes até se envolvem em lutas físicas por elas.\n\nMesmo com a aparência ameaçadora, eles costumam ser pacíficos e evitam confrontos diretos com predadores, mas são impiedosos quando veem que a ameaça é verdadeira contra aqueles que protegem.\n\nSão excelentes companheiros para treinadores iniciantes por serem cautelosos, leais e confiáveis, além de terem um instinto muito forte de proteger aqueles que consideram amigos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "092",
    "number": 92,
    "name": "Fanthi",
    "subtitle": "Paquiderme de Cristal",
    "gender": "M/F",
    "types": [
      "Psíquico"
    ],
    "stats": {
      "hp": 50,
      "atk": 55,
      "def": 57,
      "spAtk": 51,
      "spDef": 44,
      "spd": 30
    },
    "abilities": [
      "Trace",
      "Levitate",
      "Psychic Surge"
    ],
    "artwork": "./artworks/092.png",
    "lore": {
      "title": "Paquiderme de Cristal",
      "description": "Fanthis possuem uma forte conexão com a mente humana e parecem se sentir bastante atraídos pelos templos da região. É comum ver grupos desses monstrinhos migrando das savanas enquanto acompanham os monges em suas peregrinações. O ambiente de meditação e paz de espírito faz com que eles se mantenham sempre por perto.\n\nHá relatos de treinadores que aprenderam a lidar de maneira mais precisa com os poderes psíquicos dos Fanthis, usando o auxílio da pedra em suas cabeças para encontrar objetos perdidos ou até mesmo prever o futuro.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "093",
    "number": 93,
    "name": "Trumba",
    "subtitle": "Paquiderme Fortaleza",
    "gender": "M/F",
    "types": [
      "Psíquico",
      "Aço"
    ],
    "stats": {
      "hp": 110,
      "atk": 109,
      "def": 114,
      "spAtk": 102,
      "spDef": 80,
      "spd": 40
    },
    "abilities": [
      "Trace",
      "Levitate",
      "Psychic Surge"
    ],
    "artwork": "./artworks/093.png",
    "lore": {
      "title": "Paquiderme Fortaleza",
      "description": "Ao evoluir, o Trumba desenvolve uma carapaça metálica que envolve principalmente a pedra em sua cabeça e a tromba, garantindo proteção extra à parte que lhe confere o poder psíquico. Com as capacidades psíquicas aprimoradas, eles são confirmadamente capazes de prever o futuro em alguns segundos. Pesquisadores acreditam que eles desenvolveram essa habilidade para fugir dos predadores antes mesmo de serem atacados. Além disso, alguns treinadores dizem conseguir compartilhar essa mesma habilidade com seus Trumbas devido ao elo que têm com essas criaturas.\n\nPor algum motivo, as evoluções de Fanthi em Trumba ocorrem apenas próximo às ruínas de um templo de uma civilização antiga localizado na floresta. Este templo hoje é uma reserva onde é permitida a entrada apenas para pesquisadores e pessoal autorizado.\n\nEstudiosos da região tentam resolver o mistério de como os Fanthi migraram para um lugar tão diferente de seu habitat natural e se desenvolveram para evoluir exclusivamente naquela região.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "094",
    "number": 94,
    "name": "Robin",
    "subtitle": "Pequeno Parafuso",
    "gender": "M/F",
    "types": [
      "Aço"
    ],
    "stats": {
      "hp": 50,
      "atk": 56,
      "def": 52,
      "spAtk": 20,
      "spDef": 33,
      "spd": 30
    },
    "abilities": [
      "Clear Body",
      "Iron Fist",
      "Solar Energy"
    ],
    "artwork": "./artworks/094.png",
    "lore": {
      "title": "Pequeno Parafuso",
      "description": "Os Robins são uma verdadeira relíquia de tempos passados, anteriores aos que somos capazes de estudar com precisão. Todo o material encontrado sobre essa espécie, independentemente da idade, mostra-os com as mesmas proporções e formatos dos Robins que vemos atualmente. Esses são monstrinhos que permaneceram intocados pelos milênios de evolução das espécies.\n\nApesar de intrigantes, os Robins são criaturas muito simples, cujo instinto é se alimentar de minérios encontrados em abundância em minas e templos de civilizações antigas, enquanto reconhecem o território onde vivem. Muitos acreditam que os povos antigos os criavam como monstros de guarda para os mais variados propósitos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "095",
    "number": 95,
    "name": "Turbo",
    "subtitle": "Guerreiro de Lata",
    "gender": "M/F",
    "types": [
      "Aço"
    ],
    "stats": {
      "hp": 72,
      "atk": 78,
      "def": 76,
      "spAtk": 34,
      "spDef": 52,
      "spd": 48
    },
    "abilities": [
      "Clear Body",
      "Iron Fist",
      "Solar Energy"
    ],
    "artwork": "./artworks/095.png",
    "lore": {
      "title": "Guerreiro de Lata",
      "description": "Após reconhecerem os arredores de onde nasceram, os Turbo tendem a se apegar muito à sua terra natal e a permanecer nela ao longo de toda a sua vida. Eles têm o peculiar hábito de se reunir em pontos altos durante as manhãs, por algum motivo desconhecido. Muitos acreditam que o sol matinal faz bem para suas articulações, mas, até hoje, isso não passa de pura especulação.\n\nExtremamente fortes para o seu tamanho, eles usam seus poderosos braços para cavar buracos ou revirar escombros em busca de peças metálicas antigas ou minérios que possam consumir para continuar crescendo.\n\nSempre que encontram outros Turbo ou até mesmo Robin, costumam girar a haste na cabeça uns dos outros, como se fosse um cumprimento, dando corda para se manterem sempre funcionando bem.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "096",
    "number": 96,
    "name": "Sucata",
    "subtitle": "Gigante de Ferro",
    "gender": "M/F",
    "types": [
      "Aço"
    ],
    "stats": {
      "hp": 90,
      "atk": 123,
      "def": 116,
      "spAtk": 44,
      "spDef": 70,
      "spd": 63
    },
    "abilities": [
      "Clear Body",
      "Iron Fist",
      "Solar Energy"
    ],
    "artwork": "./artworks/096.png",
    "lore": {
      "title": "Gigante de Ferro",
      "description": "Sucata se tornou um monstrinho muito famoso após suas surpreendentes aparições na liga há muitos anos. Por serem considerados os monstrinhos mais antigos de toda a região, passaram a ser alvo de várias teorias da conspiração. Alguns acreditam que eles sejam a prova de que alienígenas estiveram aqui e deixaram sua tecnologia para trás na forma dos Sucata.\n\nDe qualquer forma, ninguém consegue precisar a origem dessa espécie, mas é inegável seu comportamento social único em seu habitat. Eles costumam vagar pelos corredores e arredores dos templos como se estivessem em uma eterna patrulha, cuidando dos pequenos Robin que encontram e ajudando os Turbo a subirem nos telhados durante as manhãs.\n\nÉ como se ainda fizessem parte de uma sociedade antiga e complexa, mas hoje não passam de monstrinhos caminhando sem rumo, exercendo uma função que já não faz mais sentido algum.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "097",
    "number": 97,
    "name": "Lio",
    "subtitle": "Bebê Leão do Rochedo",
    "gender": "M/F",
    "types": [
      "Pedra",
      "Fogo"
    ],
    "stats": {
      "hp": 60,
      "atk": 50,
      "def": 45,
      "spAtk": 50,
      "spDef": 45,
      "spd": 50
    },
    "abilities": [
      "Defiant",
      "Intimidate"
    ],
    "artwork": "./artworks/097.png",
    "lore": {
      "title": "Bebê Leão do Rochedo",
      "description": "Se os Leonidus são os reis da savana, os Lio são seus príncipes. Nascidos em cavernas subterrâneas e moldados no calor do fogo das mães Leonna, essas criaturinhas são muito ativas e valentes, apesar de estarem sempre sob a proteção dos maiores.\n\nDesde pequenos, são treinados por suas mães para caçar e lutar. Embora sejam bastante competitivos entre si, os Lio possuem um forte senso de companheirismo.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "098",
    "number": 98,
    "name": "Leonna",
    "subtitle": "Leoa Lança do Rochedo",
    "gender": "F",
    "types": [
      "Pedra",
      "Fogo"
    ],
    "stats": {
      "hp": 95,
      "atk": 100,
      "def": 93,
      "spAtk": 81,
      "spDef": 93,
      "spd": 90
    },
    "abilities": [
      "Defiant",
      "Intimidate",
      "Carbonize"
    ],
    "artwork": "./artworks/098.png",
    "lore": {
      "title": "Leoa Lança do Rochedo",
      "description": "As Leonna são as verdadeiras caçadoras implacáveis da savana. Mais ágeis e discretas que os Leonidus, elas se organizam em grupos que agem taticamente juntos, tanto para caçar quanto para proteger os filhotes.\n\nÉ muito difícil se aproximar do território desses monstrinhos sem ser interceptado por uma Leonna. Por isso, o transporte até o pé da montanha de gelo só é possível por poucas rotas autorizadas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "099"
  },
  {
    "id": "099",
    "number": 99,
    "name": "Leonnidus",
    "subtitle": "Leão Escudo do Rochedo",
    "gender": "M",
    "types": [
      "Pedra",
      "Fogo"
    ],
    "stats": {
      "hp": 95,
      "atk": 81,
      "def": 100,
      "spAtk": 90,
      "spDef": 93,
      "spd": 93
    },
    "abilities": [
      "Defiant",
      "Intimidate",
      "Dauntless Shield"
    ],
    "artwork": "./artworks/099.png",
    "lore": {
      "title": "Leão Escudo do Rochedo",
      "description": "Fortes e vigilantes, o papel dos Leonidus no bando é estabelecer a ordem e intimidar os Presas que costumeiramente descem da montanha para caçar. Não é raro ver esses grandes felinos disputando território quanto mais se aproximam da montanha.\n\nQuando jovens, os Leonidus comumente perdem as disputas de liderança para o alfa e ficam relegados a áreas mais afastadas do ninho, onde caçam por conta própria e lutam contra os Presas invasores.\n\nDizem que a força de um Leonidus é percebida pelo desgaste de sua juba. Quanto mais partes quebradas e desgastadas na camada principal, mais experiência o monstro tem em combate e mais próximo ele está de bater de frente com o alfa. Assim se renova o ciclo de cada ninhada.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "098"
  },
  {
    "id": "100",
    "number": 100,
    "name": "Porkie",
    "subtitle": "Cofrinho de Almas",
    "gender": "M/F",
    "types": [
      "Noturno",
      "Fantasma"
    ],
    "stats": {
      "hp": 45,
      "atk": 50,
      "def": 21,
      "spAtk": 40,
      "spDef": 40,
      "spd": 46
    },
    "abilities": [
      "Stalwart",
      "Vital Spirit",
      "Moody"
    ],
    "artwork": "./artworks/100.png",
    "lore": {
      "title": "Cofrinho de Almas",
      "description": "Os pequenos Porkie são derivados de uma espécie originária de outra região, trazidos durante a colonização de Joia. Alguns desses monstrinhos escaparam de seu cativeiro e encontraram, no clima e na ausência de seus predadores naturais, o ambiente perfeito para se procriar e se espalhar pela região, a ponto de se tornarem um grande problema para a fauna e a flora locais, além dos próprios humanos. Após décadas de tentativas de controle dessa espécie por meio da caça, os rangers, em parceria com os moradores locais, conseguiram extinguir a espécie original da região.\n\nRecentemente, das muitas carcaças dessa espécie, começaram a surgir versões fantasma daqueles porquinhos, que hoje se alimentam da força vital de qualquer um que se aproxime. Os Porkie são pequenos e têm poucos ossos ao seu redor para se proteger, preferindo absorver a vitalidade de criaturas pequenas ou até mesmo de monstrinhos do tipo Planta.\n\nSão extremamente covardes e difíceis de encontrar durante o dia, embora possam ser vistos aos montes no Vilarejo das Almas ou escondidos em tocas abandonadas de outros monstrinhos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "101",
    "number": 101,
    "name": "Suidae",
    "subtitle": "Porco do Pântano",
    "gender": "M/F",
    "types": [
      "Noturno",
      "Fantasma"
    ],
    "stats": {
      "hp": 55,
      "atk": 70,
      "def": 40,
      "spAtk": 60,
      "spDef": 50,
      "spd": 62
    },
    "abilities": [
      "Stalwart",
      "Vital Spirit",
      "Moody"
    ],
    "artwork": "./artworks/101.png",
    "lore": {
      "title": "Porco do Pântano",
      "description": "Quando um Porkie junta partes de alma suficientes para formar uma alma completa, ele evolui para Suidae, que continua se alimentando da mesma forma, mas com mais voracidade e escolhendo presas um pouco maiores. Após se alimentar, o Suidae expele o que restou das almas consumidas pela cavidade em suas costas, o que dá um peso mórbido ao ambiente em que vive.\n\nEsses monstrinhos são um verdadeiro pesadelo na vida dos fazendeiros locais. Após tantos anos sem problemas com a espécie original, voltar a ter dificuldades com os Suidae, que apodrecem plantações e roubam a vitalidade dos monstrinhos, traz grandes prejuízos, principalmente para os pequenos agricultores.\n\nA associação de rangers tem incentivado cada vez mais a caça e captura desses monstrinhos para conter novamente o problema, disponibilizando Pointos treinados para rastrear e nocautear fantasmas aos treinadores autorizados que tenham interesse em participar das temporadas de caça.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "102",
    "number": 102,
    "name": "Javardo",
    "subtitle": "Javali Andarilho",
    "gender": "M/F",
    "types": [
      "Noturno",
      "Fantasma"
    ],
    "stats": {
      "hp": 70,
      "atk": 100,
      "def": 60,
      "spAtk": 73,
      "spDef": 100,
      "spd": 80
    },
    "abilities": [
      "Stalwart",
      "Vital Spirit",
      "Moody"
    ],
    "artwork": "./artworks/102.png",
    "lore": {
      "title": "Javali Andarilho",
      "description": "Se os Suidae são um problema para os fazendeiros, ter um Javardo nas proximidades é mil vezes pior. Além de consumirem as plantações e enfraquecerem os animais, eles agem com extrema agressividade ao se depararem com qualquer um que entre em seu território.\n\nPara evitar ataques desses monstros, muitos fazendeiros têm criado Bingos e Pointos em suas propriedades para manter os Javardos longe. Embora os porcos sejam sorrateiros e costumem atacar as plantações durante a noite, os cães conseguem afugentá-los com bastante eficiência.\n\nMesmo assim, Javardos destroem a fauna local por onde passam, consumindo tudo o que veem e atacando as espécies nativas por território, ameaçando de extinção até mesmo alguns predadores locais poderosos. Eliminá-los novamente tem sido uma das maiores prioridades da associação de rangers nos últimos anos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "103",
    "number": 103,
    "name": "Muddya",
    "subtitle": "Tamanduá da Lama",
    "gender": "M/F",
    "types": [
      "Terra",
      "Venenoso"
    ],
    "stats": {
      "hp": 65,
      "atk": 60,
      "def": 50,
      "spAtk": 40,
      "spDef": 60,
      "spd": 30
    },
    "abilities": [
      "Stench",
      "Poison Touch",
      "Poison Heal"
    ],
    "artwork": "./artworks/103.png",
    "lore": {
      "title": "Tamanduá da Lama",
      "description": "Estas desajeitadas criaturas sempre pareceram estranhas comparadas às diferentes formas de vida dos desertos. A teoria mais aceita é a de que os Muddyas descendem de pequenos monstros adaptados à abundância de alimentos da floresta que dominava a região há milhares de anos.\n\nCom a desertificação gradual de seu território, os ancestrais desses monstrinhos tiveram que se adaptar, aos poucos, à escassez de água e alimentos, mudando sua dieta para englobar frutos venenosos dos cactos muito comuns na região e insetos como os Fommy e Savah.\n\nAcredita-se que eles eram originalmente apenas do tipo ground, e, por sua resistência a venenos, conseguiam se alimentar de frutos venenosos. No entanto, esses frutos não forneciam todos os nutrientes necessários para manter os Muddyas saudáveis. Logo, eles se adaptaram para incorporar o veneno dos frutos em suas línguas, proporcionando um poderoso efeito paralisante que os capacitou a predar os insetos mais abundantes do deserto.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "104",
    "number": 104,
    "name": "Terruya",
    "subtitle": "Tamanduá Virulento",
    "gender": "M/F",
    "types": [
      "Terra",
      "Venenoso"
    ],
    "stats": {
      "hp": 105,
      "atk": 100,
      "def": 80,
      "spAtk": 80,
      "spDef": 100,
      "spd": 70
    },
    "abilities": [
      "Stench",
      "Poison Touch",
      "Poison Heal"
    ],
    "artwork": "./artworks/104.png",
    "lore": {
      "title": "Tamanduá Virulento",
      "description": "Terruyas são muito mais despreocupados do que em sua forma anterior. Com mais força em suas garras e a poderosa toxina de suas línguas, eles conseguem atacar os ninhos de Savahs de frente, cavando buracos nas paredes e se alimentando de tudo o que encontram.\n\nEles costumam ser bastante vorazes, mas devido à sua incrível capacidade digestiva, conseguem comer praticamente qualquer coisa fora de seu habitat natural. Nessa forma, a toxina é tão poderosa que é capaz de paralisar completamente um ser humano adulto. No entanto, quando bem treinado, um Terruya consegue utilizar diferentes tipos de veneno em variadas formas de ataques.\n\nAlém disso, por estarem sempre lutando contra muitos Tuccans ao mesmo tempo quando invadem ninhos, eles são bastante inteligentes em combate, o que os torna uma ótima escolha para treinadores iniciantes.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "105",
    "number": 105,
    "name": "Fommy",
    "subtitle": "Larva Faminta",
    "gender": "M/F",
    "types": [
      "Inseto"
    ],
    "stats": {
      "hp": 30,
      "atk": 30,
      "def": 30,
      "spAtk": 30,
      "spDef": 30,
      "spd": 30
    },
    "abilities": [
      "Liquid Ooze"
    ],
    "artwork": "./artworks/105.png",
    "lore": {
      "title": "Larva Faminta",
      "description": "Estes pequenos monstrinhos são considerados os mais fracos em toda a região pelos treinadores. Embora sejam tremendamente numerosos, não é comum ver um treinador na companhia de um deles.\n\nApesar de sua pouca importância nas arenas de batalha, os Fommy são considerados a pedra fundamental do equilíbrio do ecossistema em sua área.\n\nAs Rainhas Tuccan botam milhares de ovos desses monstrinhos a cada ninhada. Dessa ninhada, os Fommy machos com maior potencial são selecionados pelos operários Savah para serem alimentados pela colônia, para aumentar as chances deles virarem futuros soldados em defesa colônia. contra diversas espécies de monstrinhos veem nos Fommy um ótimo complemento às suas dietas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "106",
    "number": 106,
    "name": "Savah",
    "subtitle": "Formiga Operária",
    "gender": "M/F",
    "types": [
      "Inseto"
    ],
    "stats": {
      "hp": 50,
      "atk": 40,
      "def": 40,
      "spAtk": 40,
      "spDef": 40,
      "spd": 30
    },
    "abilities": [
      "Friend Guard"
    ],
    "artwork": "./artworks/106.png",
    "lore": {
      "title": "Formiga Operária",
      "description": "Os Savah Machos são responsáveis por toda a manutenção e desenvolvimento da colônia. Ainda são monstrinhos muito frágeis, mas em grandes números são capazes de feitos incríveis.\n\nGraças a uma incomum concentração de Terruya e outros predadores em algumas áreas, pesquisadores encontraram diversas entradas de colônias de Savah por toda a região das savanas que se conectam a uma única e quilométrica colônia dessas criaturinhas.\n\nSuspeita-se que os Savah das savanas desenvolveram um método único para a coleta de alimentos em uma região tão árida e repleta de predadores. Por isso, expandiram uma única colônia em uma gigantesca área subterrânea.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "variants": [
      {
        "id": "106-A",
        "label": "Masculino",
        "gender": "M",
        "subtitle": "Formiga Operária",
        "types": [
          "Inseto"
        ],
        "artwork": "./artworks/106-A.png",
        "stats": {
          "hp": 50,
          "atk": 40,
          "def": 40,
          "spAtk": 40,
          "spDef": 40,
          "spd": 30
        },
        "abilities": [
          "Friend Guard"
        ],
        "description": "Os Savah Machos são responsáveis por toda a manutenção e desenvolvimento da colônia. Ainda são monstrinhos muito frágeis, mas em grandes números são capazes de feitos incríveis.\n\nGraças a uma incomum concentração de Terruya e outros predadores em algumas áreas, pesquisadores encontraram diversas entradas de colônias de Savah por toda a região das savanas que se conectam a uma única e quilométrica colônia dessas criaturinhas.\n\nSuspeita-se que os Savah das savanas desenvolveram um método único para a coleta de alimentos em uma região tão árida e repleta de predadores. Por isso, expandiram uma única colônia em uma gigantesca área subterrânea."
      },
      {
        "id": "106-B",
        "label": "Feminino",
        "gender": "F",
        "subtitle": "Formiga Operária",
        "types": [
          "Inseto"
        ],
        "artwork": "./artworks/106-B.png",
        "stats": {
          "hp": 50,
          "atk": 40,
          "def": 40,
          "spAtk": 40,
          "spDef": 40,
          "spd": 30
        },
        "abilities": [
          "Friend Guard"
        ],
        "description": "As Savahs fêmeas de primeira geração da colônia assumem a função de governantes oficiais da rainha, permanecendo ao seu lado até o dia de sua morte. Elas ajudam a rainha em todas as suas necessidades durante a etapa inicial da colônia, incluindo a postura de ovos, organização e alimentação das novas larvas.\n\nÀ medida que as gerações passam, novas Savahs fêmeas nascem e começam a assumir papéis mais operacionais, distantes da rainha, juntamente com os Savahs machos que não atuam como guardas no formigueiro.\n\nPara evitar o surgimento de novas rainhas dentro da colônia, a rainha atual emite ondas psíquicas, tornando as novas fêmeas inférteis e impedindo-as de evoluir e desafiar sua autoridade."
      }
    ]
  },
  {
    "id": "107",
    "number": 107,
    "name": "Savah Recruta",
    "subtitle": "Formiga Soldado",
    "gender": "M",
    "types": [
      "Inseto",
      "Lutador"
    ],
    "stats": {
      "hp": 70,
      "atk": 65,
      "def": 65,
      "spAtk": 40,
      "spDef": 40,
      "spd": 40
    },
    "abilities": [
      "Leaf Guard",
      "Long Reach",
      "Scrappy"
    ],
    "artwork": "./artworks/107.png",
    "lore": {
      "title": "Formiga Soldado",
      "description": "Aqueles Fommys escolhidos a dedo, depois de dias comendo os melhores alimentos dados pelos operários, acabam evoluindo rapidamente para os Savahs da classe recruta.\n\nPor consumirem tantos nutrientes desses alimentos, seu status, que originalmente já era superior ao dos demais, ganha um aumento exponencial, conferindo-lhes características distintas da classe operária.\n\nEles crescem de tamanho, desenvolvem presas maiores e mais potentes, e têm um temperamento mais voltado ao confronto, para que possam, desde jovens, assumir a função de soldados, dando a vida para proteger a colônia.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "109"
  },
  {
    "id": "108",
    "number": 108,
    "name": "Tuccan",
    "subtitle": "Formiga Guerreira",
    "gender": "M",
    "types": [
      "Inseto",
      "Lutador"
    ],
    "stats": {
      "hp": 80,
      "atk": 113,
      "def": 120,
      "spAtk": 83,
      "spDef": 84,
      "spd": 78
    },
    "abilities": [
      "Leaf Guard",
      "Long Reach",
      "Scrappy"
    ],
    "artwork": "./artworks/108.png",
    "lore": {
      "title": "Formiga Guerreira",
      "description": "Os Savah que sobrevivem aos conflitos com predadores eventualmente evoluem para Tuccan e se tornam os defensores da colônia. Os mais fortes entre eles são designados para proteger a rainha, enquanto o restante guarda as entradas da colônia. Embora seja raro, é possível que alguns Fommy desgarrados atinjam este estágio evolutivo e vivam por conta própria na natureza.\n\nAssim como os Terruya, os Tuccan se desenvolveram ao longo da história para lidar com os predadores dos Savah. Esta espécie apresenta um comportamento bastante distinto para o tipo inseto, utilizando objetos encontrados em seu habitat para combater as ameaças à colônia. Eles costumam usar cascas de árvore, folhas grandes ou até partes de cacto como escudo para se proteger do veneno dos Terruya, enquanto atacam com pedaços de madeira os pontos sensíveis para afugentar o predador.\n\nMesmo sem o uso dessas ferramentas primitivas, os Tuccan são monstrinhos extremamente fortes, e suas presas, apesar de não conterem veneno, conseguem causar grande estrago até nas carapaças mais resistentes.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "110"
  },
  {
    "id": "109",
    "number": 109,
    "name": "Savah Real",
    "subtitle": "Princesa das Formigas",
    "gender": "F",
    "types": [
      "Inseto",
      "Psíquico"
    ],
    "stats": {
      "hp": 70,
      "atk": 50,
      "def": 50,
      "spAtk": 70,
      "spDef": 70,
      "spd": 40
    },
    "abilities": [
      "Telepathy",
      "Wonder Skin",
      "Queenly Masjesty"
    ],
    "artwork": "./artworks/109.png",
    "lore": {
      "title": "Princesa das Formigas",
      "description": "Com o passar das gerações dentro do formigueiro, algumas larvas fêmeas de Fommys acabam adquirindo certa imunidade às ondas psíquicas da atual rainha, desenvolvendo assim os genes necessários para se tornarem uma delas.\n\nQuando nossa princesa atinge o estágio de Savah, um pequeno chifre aparece em sua testa, conferindo-lhe imunidade às ondas reais. Isso permite que ela emita sua própria frequência real, hipnotizando um pequeno número de operárias e, às vezes, até membros da guarda.\n\nAssim, elas acabam fugindo do formigueiro controlado pela rainha original para criar sua própria colônia. Não são raros os casos de formigueiros inteiros devastados por guerras internas causadas pelo surgimento de uma nova rainha.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "107"
  },
  {
    "id": "110",
    "number": 110,
    "name": "Tuccan Real",
    "subtitle": "Rainha das Formigas",
    "gender": "F",
    "types": [
      "Inseto",
      "Psíquico"
    ],
    "stats": {
      "hp": 130,
      "atk": 70,
      "def": 83,
      "spAtk": 120,
      "spDef": 100,
      "spd": 60
    },
    "abilities": [
      "Telepathy",
      "Wonder Skin",
      "Queenly Masjesty"
    ],
    "artwork": "./artworks/110.png",
    "lore": {
      "title": "Rainha das Formigas",
      "description": "Existe apenas uma Tuccan-Real em cada colônia, e esta é responsável por gerar os ovos e fortalecer a colônia com milhares de novos Fommy todos os anos.\n\nÉ quase impossível encontrar uma Tuccan-Real solta na natureza, pois elas são os pilares principais das colônias e costumam confiar em sua guarda real de Tuccan até o fim. Permanecem dentro de seus aposentos, mesmo sob ataque de predadores, às vezes até ajudando a combatê-los.\n\nTreinadores que se alinham ao tipo inseto costumam procurar fervorosamente por Savah do tipo fêmea para poder treiná-las e evoluí-las para as raríssimas Tuccan-Real, que possuem uma tipagem tão incomum e se destacam bastante em combate quando bem treinadas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ],
    "counterpartId": "108"
  },
  {
    "id": "111",
    "number": 111,
    "name": "Stingy",
    "subtitle": "Escorpião do Pequeno Ferrão",
    "gender": "M/F",
    "types": [
      "Venenoso",
      "Noturno"
    ],
    "stats": {
      "hp": 46,
      "atk": 55,
      "def": 50,
      "spAtk": 20,
      "spDef": 28,
      "spd": 30
    },
    "abilities": [
      "Limber",
      "Poison Point",
      "Toxic Chain"
    ],
    "artwork": "./artworks/111.png",
    "lore": {
      "title": "Escorpião do Pequeno Ferrão",
      "description": "Originários da região da savana, os Stingy têm preocupado ambientalistas por toda a região devido à sua recente migração para as cidades e até mesmo florestas. Estas criaturinhas costumam passar o dia todo enterradas na areia, sob pedras ou sob o lixo nas grandes cidades, aguardando pacientemente a aproximação de alguma presa.\n\nApesar de serem pequenos em seu primeiro estágio evolutivo, os Stingy já possuem um veneno poderoso o suficiente para adoecer até mesmo seres humanos adultos. O convívio com eles em áreas urbanas só é possível porque os Stingy preferem usar o veneno em suas presas, já que ainda gastam muita energia para produzi-lo. Por isso, eles optam por fugir sempre que encontram uma ameaça ou algum predador.\n\nGraças aos esforços de inúmeros pesquisadores e treinadores, a captura desses monstrinhos em aterros, lixões e florestas tem controlado rigorosamente sua população fora de seu habitat natural, além de contribuir para as pesquisas de antídotos e remédios devido às propriedades únicas do veneno destas criaturinhas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "112",
    "number": 112,
    "name": "Darthy",
    "subtitle": "Escorpião Rosê",
    "gender": "M/F",
    "types": [
      "Venenoso",
      "Noturno"
    ],
    "stats": {
      "hp": 92,
      "atk": 106,
      "def": 95,
      "spAtk": 40,
      "spDef": 48,
      "spd": 70
    },
    "abilities": [
      "Limber",
      "Poison Point",
      "Toxic Chain"
    ],
    "artwork": "./artworks/112.png",
    "lore": {
      "title": "Escorpião Rosê",
      "description": "Quando atingem esta forma, os Darthy se tornam realmente um problema por conta de seu poderoso veneno de efeito rápido. Armazenada no grande bolsão de veneno junto ao ferrão, esta toxina causa dor, inchaço e febre, além de ser letal até mesmo para grandes monstros se não for tratada devidamente. Por conta de sua coloração e letalidade, foram conhecidos por muito tempo como \"Morte Rosa\".\n\nEles são bem resistentes, fortes e possuem apenas fraqueza ao tipo ground, mas não são muito rápidos e têm uma péssima visão. Eles conseguem se localizar e sentir a presença de outros seres vivos principalmente pelas vibrações no ar e pelas alterações químicas detectadas pelo chifre rosado na frente da boca. Por sorte, eles não veem humanos ou criaturas maiores como presas, atacando apenas quando se sentem ameaçados.\n\nEm regiões urbanas, costuma-se vê-los apenas nas áreas próximas a aterros sanitários, onde eles se escondem em segurança durante o dia, mas à noite é comum vê-los revirando o lixo ou até mesmo caçando monstrinhos menores que vivem por ali. Em alguns lugares, onde a situação é mais crítica, existem placas e cartazes avisando sobre a presença de Darthy e como agir caso uma pessoa encontre algum deles na rua.\n\nSão poucos os treinadores que se atrevem a capturar um Darthy neste estágio, mas estes costumam ser bem reconhecidos e têm a gratidão das vizinhanças que sofrem com estes monstrinhos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "113",
    "number": 113,
    "name": "Nukky",
    "subtitle": "Pequeno Travesso",
    "gender": "M/F",
    "types": [
      "Noturno"
    ],
    "stats": {
      "hp": 87,
      "atk": 85,
      "def": 60,
      "spAtk": 76,
      "spDef": 83,
      "spd": 90
    },
    "abilities": [
      "Illusion"
    ],
    "artwork": "./artworks/113.png",
    "lore": {
      "title": "Pequeno Travesso",
      "description": "Os Nukky são monstrinhos muito comuns nas florestas e em áreas urbanas mais próximas à natureza. Mesmo assim, é muito difícil encontrá-los por conta de sua incrível capacidade de se disfarçar de outros monstrinhos.\n\nMuitos viajantes relatam problemas com esses monstrinhos devido à sua curiosidade e senso de humor questionável. Eles costumam roubar comida com muita frequência e, quando se sentem entediados, se disfarçam de grandes predadores e perseguem viajantes apenas para se divertir.\n\nPesquisadores acreditam que esse comportamento deriva de um mecanismo de defesa dos Nukky, que incomodam excessivamente qualquer um que possa parecer uma ameaça em seu território, espantando possíveis predadores nas proximidades sem precisar entrar em combate.\n\nDiferente dos Caloudie, sua capacidade de transformação se limita unicamente à aparência, mas costumam executá-la com maestria, replicando até mesmo texturas e cores com perfeição. Aparentemente, essa habilidade não é puramente instintiva. Observações de Nukky criados em cativeiro apontam que os pais ensinam os filhotes suas primeiras transformações antes de deixá-los viver por conta própria e que estes podem aprimorar ainda mais essa habilidade com o devido treinamento, conseguindo se transformar em seres humanos e objetos apenas olhando para eles.\n\nOs Nukky só conseguem manter seus hábitos noturnos e sua inigualável capacidade de transformação graças à sua aprimorada visão, que é a melhor já catalogada em toda a região. Essas criaturinhas são capazes de distinguir formas, texturas e cores com o mínimo de luz, além de possuírem uma incrível memória, podendo se transformar em monstrinhos que viram uma única vez depois de muitos anos sem contato com os mesmos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "114",
    "number": 114,
    "name": "Mantus",
    "subtitle": "Larva da Folha",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Planta"
    ],
    "stats": {
      "hp": 35,
      "atk": 32,
      "def": 50,
      "spAtk": 30,
      "spDef": 40,
      "spd": 25
    },
    "abilities": [
      "Compound Eyes",
      "Hypper Cutter",
      "Competitive"
    ],
    "artwork": "./artworks/114.png",
    "lore": {
      "title": "Larva da Folha",
      "description": "As Louva fêmeas costumam botar dezenas de ovos agrupados em bolsões entre os galhos no outono. Durante todo o inverno, esses bolsões protegem os ovos contra alguns predadores e principalmente contra o frio, para que todos possam eclodir na primavera.\n\nPresentes nas florestas de toda a região, os Mantus se afastam uns dos outros logo após o nascimento. Por nascerem sem os cuidados dos pais, eles aprendem a se proteger desde cedo e costumam usar as longas folhas de trepadeiras para se camuflar e regular a temperatura de seus corpos ainda frágeis.\n\nEsses monstrinhos são os verdadeiros protetores das florestas, controlando a população de plantas parasitas e servindo como base da alimentação da maioria dos pássaros da floresta.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "115",
    "number": 115,
    "name": "Mudda",
    "subtitle": "Casulo Enrolado",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Planta"
    ],
    "stats": {
      "hp": 50,
      "atk": 45,
      "def": 50,
      "spAtk": 45,
      "spDef": 50,
      "spd": 55
    },
    "abilities": [
      "Compound Eyes",
      "Hypper Cutter",
      "Competitive"
    ],
    "artwork": "./artworks/115.png",
    "lore": {
      "title": "Casulo Enrolado",
      "description": "Conforme se alimenta, a carapaça do Mantus vai se enrijecendo até o ponto em que ele está pronto para evoluir para Mudda. Neste estágio, ele permanece imóvel debaixo dos galhos, camuflando-se entre as folhas enquanto aguarda o momento de evoluir para Louva.\n\nEmbora ainda utilizem a camuflagem como principal meio de defesa, suas carapaças suportam impactos razoavelmente fortes e eles conseguem atacar com suas garras e outras habilidades caso seja extremamente necessário.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "116",
    "number": 116,
    "name": "Louva",
    "subtitle": "Guerreiro da Floresta",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Planta"
    ],
    "stats": {
      "hp": 80,
      "atk": 116,
      "def": 80,
      "spAtk": 70,
      "spDef": 80,
      "spd": 96
    },
    "abilities": [
      "Compound Eyes",
      "Hypper Cutter",
      "Competitive"
    ],
    "artwork": "./artworks/116.png",
    "lore": {
      "title": "Guerreiro da Floresta",
      "description": "Os Mudda que sobrevivem a todas as provações até sua evolução completa se tornam Louva, a forma na qual permanecerão pela maior parte de suas vidas. Os Louva se alimentam de frutos, folhas e algumas espécies de outros insetos. Eles não costumam ser agressivos com outras espécies, mas são extremamente competitivos entre si.\n\nQuando jovens, eles costumam deixar sua região de origem e vagar por outras áreas, batalhando com outros Louva e treinando suas habilidades de combate por conta própria. Existem relatos de treinadores que foram desafiados por esses monstrinhos e, logo após o duelo, receberam algumas frutas como agradecimento.\n\nO ciclo reprodutivo dos Louva está entre os mais curiosos da região. Todos os anos, eles se reúnem em grandes grupos espalhados pelas florestas para duelar entre si. Fêmeas e machos lutam em pé de igualdade para escolher os parceiros mais fortes e, enfim, recomeçar o ciclo.\n\nPor mais que existam muitos Louva na região, é muito raro um deles vencer um duelo em seus primeiros anos de treinamento. Essas criaturas são admiradas por dedicarem suas vidas ao aprimoramento na arte da batalha e costumam ser excelentes companheiros para qualquer treinador que busca ficar mais forte.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "117",
    "number": 117,
    "name": "Ninfy",
    "subtitle": "Cupim do Deserto",
    "gender": "M/F",
    "types": [
      "Inseto"
    ],
    "stats": {
      "hp": 48,
      "atk": 45,
      "def": 55,
      "spAtk": 20,
      "spDef": 40,
      "spd": 28
    },
    "abilities": [
      "Shed Skin",
      "Sand Stream",
      "Speed Boost"
    ],
    "artwork": "./artworks/117.png",
    "lore": {
      "title": "Cupim do Deserto",
      "description": "Embora o clima não sofra grandes variações nas regiões de savana, os invernos costumam ser a época das grandes tempestades de areia. É nesse período que os poderosos Typhoon realizam sua revoada de acasalamento, deixando cair os Ninfy sobre a areia, que logo os cobrirá e os manterá protegidos até que consigam se alimentar sozinhos.\n\nFrequentemente confundidos com pedras no meio do deserto, os Ninfy são as larvas dos poderosos Typhoon. Passam a maior parte do tempo parcialmente enterrados na areia, locomovendo-se lentamente apenas para se alimentar da escassa vegetação das savanas.\n\nSua mandíbula, apesar de assustadora, é usada apenas para romper as secas fibras das plantas, enquanto a rígida carapaça faz a maior parte do trabalho na proteção desses pequenos monstrinhos. Apesar de serem diminutos, são extremamente resilientes e especialistas em camuflagem quando se sentem ameaçados.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "118",
    "number": 118,
    "name": "Cazulla",
    "subtitle": "Casulo do Deserto",
    "gender": "M/F",
    "types": [
      "Inseto"
    ],
    "stats": {
      "hp": 60,
      "atk": 46,
      "def": 100,
      "spAtk": 32,
      "spDef": 100,
      "spd": 32
    },
    "abilities": [
      "Shed Skin",
      "Sand Stream",
      "Speed Boost"
    ],
    "artwork": "./artworks/118.png",
    "lore": {
      "title": "Casulo do Deserto",
      "description": "Quando acumulam energia suficiente, os Ninfy se recolhem para algum lugar seguro ou se enterram na areia para se transformar em Cazulla, permanecendo ali até o fim de seu estágio de casulo.\n\nO tempo necessário para a transformação completa em Typhoon ainda é um mistério, pois há Cazullas que evoluem em poucos meses, enquanto outros passam anos nessa forma até completarem sua metamorfose. O Centro de Pesquisas do Deserto e das Savanas tem um espécime que já está há 15 anos em forma de Cazulla, apelidado pela equipe de \"Vovô Cazulla\".\n\nMesmo sendo pouco ativos, os Cazullas ainda são capazes de se defender, caso tenham aprendido algum ataque enquanto estavam na fase de larva. Alimentar-se dessas criaturas não é uma tarefa fácil nem nutritiva, razão pela qual passam a maior parte dessa fase imóveis no mesmo lugar.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "119",
    "number": 119,
    "name": "Typhoon",
    "subtitle": "Tufão do Deserto",
    "gender": "M/F",
    "types": [
      "Inseto",
      "Dragão"
    ],
    "stats": {
      "hp": 90,
      "atk": 112,
      "def": 70,
      "spAtk": 60,
      "spDef": 70,
      "spd": 122
    },
    "abilities": [
      "Shed Skin",
      "Sand Stream",
      "Speed Boost"
    ],
    "artwork": "./artworks/119.png",
    "lore": {
      "title": "Tufão do Deserto",
      "description": "Muito associados às tempestades de areia e ventanias devido à sua época de acasalamento, os Typhoon são conhecidos por gerar poderosas rajadas de vento quando voam em grandes grupos, sendo capazes até de formar pequenos tornados no deserto.\n\nPor serem parcialmente dragões, seu instinto de caça se aflora nessa forma, e eles finalmente deixam de ser presas para se tornarem um dos predadores mais versáteis de toda a região. Como são capazes de voar e possuem braços, pernas e cauda muito fortes, conseguem se alimentar de qualquer monstrinho menor em seu habitat, às vezes arriscando lutas até mesmo contra outras espécies predadoras.\n\nCoincidentemente, as revoadas de Typhoon ocorrem na mesma época das chuvas na região da savana. Para os povos locais, os Typhoon são símbolos de fertilidade e boa sorte, pois, segundo as crenças, suas asas trazem o vento, o vento traz as nuvens, as nuvens trazem as águas e, com as águas, a vida corre.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "120",
    "number": 120,
    "name": "Crabby",
    "subtitle": "Caranguejo do Deserto",
    "gender": "M/F",
    "types": [
      "Pedra",
      "Planta"
    ],
    "stats": {
      "hp": 58,
      "atk": 52,
      "def": 56,
      "spAtk": 30,
      "spDef": 40,
      "spd": 45
    },
    "abilities": [
      "Ripen",
      "Grass Pelt",
      "Tough Claws"
    ],
    "artwork": "./artworks/120.png",
    "lore": {
      "title": "Caranguejo do Deserto",
      "description": "O deserto é cruel e impiedoso para qualquer ser vivo que nele pise. Para sobreviver nesse ambiente hostil, os Crabby desenvolveram métodos únicos de proteção e busca por recursos escassos.\n\nPacíficos, esses pequenos seres passam a maior parte do tempo imóveis, parcialmente enterrados na areia para absorver minerais necessários ao crescimento de suas carapaças, enquanto aguardam a aproximação de monstrinhos menores que comumente se atraem pelas folhagens em suas costas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "121",
    "number": 121,
    "name": "Hamma",
    "subtitle": "Oásis do Deserto",
    "gender": "M/F",
    "types": [
      "Pedra",
      "Planta"
    ],
    "stats": {
      "hp": 120,
      "atk": 90,
      "def": 111,
      "spAtk": 60,
      "spDef": 60,
      "spd": 60
    },
    "abilities": [
      "Ripen",
      "Grass Pelt",
      "Tough Claws"
    ],
    "artwork": "./artworks/121.png",
    "lore": {
      "title": "Oásis do Deserto",
      "description": "Conhecidos como os oásis do deserto, os Hamma estão longe de ser tão bons quanto aparentam. Quando atingem essa forma, os arbustos que crescem em sua carapaça atingem a maturidade, dando frutos que variam de acordo com a alimentação do Hamma.\n\nAo contrário do que se acreditava, os arbustos não fazem parte do corpo dos Hamma, mas se enraízam em sua carapaça e são usados como chamariz pelo monstrinho para atrair suas presas. Assim, parte da água proveniente da presa é absorvida pelas raízes dos arbustos, que crescem mais saudáveis e abundantes. Um perfeito caso de simbiose.\n\nApesar de sua força e de seu método eficiente de caça, os Hamma disputam presas e territórios com os Darthy, que costumam roubar as presas atraídas pelos frutos dos Hamma. Como se isso não fosse problema suficiente, os Guttatus conseguem lidar facilmente com os ataques dos Hamma e acabam roubando todas as suas frutas quando os encontram.\n\nEmbora as informações sobre esses monstrinhos estejam presentes em diversos guias de sobrevivência da região, ainda é comum ver treinadores que foram atacados por Hamma por se atraírem pelos frutos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "122",
    "number": 122,
    "name": "Genki",
    "subtitle": "Lagarto da Areia",
    "gender": "M/F",
    "types": [
      "Elétrico"
    ],
    "stats": {
      "hp": 42,
      "atk": 55,
      "def": 50,
      "spAtk": 40,
      "spDef": 47,
      "spd": 66
    },
    "abilities": [
      "Dry Skin",
      "Multiscale",
      "Electromorphosis"
    ],
    "artwork": "./artworks/122.png",
    "lore": {
      "title": "Lagarto da Areia",
      "description": "Logo após nascerem, os Genki saem de baixo das pedras para abastecer seus corpos com a primeira carga de energia solar. Devido à escassez de alimentos disponíveis no deserto, eles usam as listras pretas de seus corpos para absorver e converter energia solar em energia elétrica, que utilizam para mover seus músculos com maior velocidade e para se proteger de predadores.\n\nNesse estágio, eles ainda são muito fracos para caçar, então se alimentam basicamente dos Fommy que encontram e de ovos de outros monstrinhos. Eles usam este alimento para abastecer suas funções vitais e estimular seu próprio crescimento, enquanto aproveitam suas cargas elétricas para mover seus corpos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "123",
    "number": 123,
    "name": "Velloz",
    "subtitle": "Lagarto de Esma Elétrica",
    "gender": "M/F",
    "types": [
      "Elétrico",
      "Dragão"
    ],
    "stats": {
      "hp": 70,
      "atk": 80,
      "def": 75,
      "spAtk": 50,
      "spDef": 60,
      "spd": 72
    },
    "abilities": [
      "Dry Skin",
      "Multiscale",
      "Electromorphosis"
    ],
    "artwork": "./artworks/123.png",
    "lore": {
      "title": "Lagarto de Esma Elétrica",
      "description": "Quando evoluem, os Velloz diminuem significativamente as listras pretas no corpo, concentrando a absorção de energia na cabeça e na cauda. Com maior autonomia, conseguem obter uma variedade maior de alimentos e desenvolvem muito seus músculos, deixando a carga elétrica armazenada para quando precisarem batalhar.\n\nMais fortes e velozes, eles são conhecidos por suas poderosas cabeçadas, que causam grande dano até mesmo nos Hamma, seus predadores. Embora muitas vezes percam a luta, nunca o fazem sem causar problemas ao seu predador.\n\nOutra tática muito comum aos Velloz é andar e caçar em pequenos grupos para se alimentar de monstros maiores. Nesta etapa, eles desenvolvem muito sua comunicação com os da mesma espécie, além de aguçar a inteligência para se coordenarem com táticas de caça.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "124",
    "number": 124,
    "name": "Ryptor",
    "subtitle": "Predador do Deserto",
    "gender": "M/F",
    "types": [
      "Elétrico",
      "Dragão"
    ],
    "stats": {
      "hp": 100,
      "atk": 122,
      "def": 95,
      "spAtk": 80,
      "spDef": 80,
      "spd": 92
    },
    "abilities": [
      "Dry Skin",
      "Multiscale",
      "Electromorphosis"
    ],
    "artwork": "./artworks/124.png",
    "lore": {
      "title": "Predador do Deserto",
      "description": "Os poucos que chegam ao estágio de Ryptor não dependem mais do sol ou das descargas elétricas, sobrepujando qualquer adversário dos desertos apenas com suas táticas de ataque em bando e sua força física. São os maiores predadores do deserto, caçando principalmente os Darthy e evitando seus ferrões com pura agilidade e técnica.\n\nComo são predadores de topo de cadeia, os Ryptor encontram verdadeiros desafios apenas em disputas de território contra outros grupos de Ryptor ou contra monstros maiores que eventualmente descem das montanhas. Nessas batalhas, costumam envolver-se em energia elétrica para potencializar sua força e velocidade e, se mesmo isso não bastar, têm acesso a poderosas baforadas e golpes de garras do tipo dragão.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "125",
    "number": 125,
    "name": "Tuttu",
    "subtitle": "Tatu Bola",
    "gender": "M/F",
    "types": [
      "Aço",
      "Terra"
    ],
    "stats": {
      "hp": 54,
      "atk": 52,
      "def": 67,
      "spAtk": 20,
      "spDef": 35,
      "spd": 33
    },
    "abilities": [
      "Heavy Metal",
      "Battle Armor",
      "Sand Force"
    ],
    "artwork": "./artworks/125.png",
    "lore": {
      "title": "Tatu Bola",
      "description": "Apesar de habitarem grande parte da região, é muito raro encontrar um Tuttu fora de cavernas subterrâneas, pois eles passam a maior parte do tempo em suas tocas. Saem apenas uma vez durante a noite para buscar frutos, insetos e carniça para se alimentar. Se encontrarem qualquer ameaça pelo caminho, retraem-se em formato de bola, deixando que a armadura natural os proteja.\n\nMuitos acreditam que a maior capacidade dos Tuttu está em sua carapaça extremamente resistente, tanto a danos físicos quanto a variações de temperatura, mas esses monstrinhos têm um dos melhores olfatos de toda a região, competindo de igual para igual com os Pointo. Por conta disso, os Tuttu de treinadores costumam encontrar objetos com cheiros peculiares pelo caminho e trazê-los como presente para seus treinadores.\n\nPor possuírem tantas características únicas e pelo seu tamanho reduzido, os Tuttu costumam ser treinados por forças de resgate para encontrar sobreviventes de desastres naturais, como terremotos e deslizamentos de terra.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "126",
    "number": 126,
    "name": "Tanki",
    "subtitle": "Tatu Armadura",
    "gender": "M/F",
    "types": [
      "Aço",
      "Terra"
    ],
    "stats": {
      "hp": 50,
      "atk": 45,
      "def": 50,
      "spAtk": 45,
      "spDef": 50,
      "spd": 55
    },
    "abilities": [
      "Heavy Metal",
      "Battle Armor",
      "Sand Force"
    ],
    "artwork": "./artworks/126.png",
    "lore": {
      "title": "Tatu Armadura",
      "description": "Nesse estágio, os Tanki são mais confiantes e passam mais tempo fora das tocas. A dieta e os hábitos não mudam muito em relação à sua forma anterior, mas se encontrarem uma ameaça, estarão dispostos a lutar.\n\nAs placas de armadura natural dos Tanki têm diversas propriedades únicas e costumavam ser usadas como armaduras por povos antigos da região. Hoje, os Tanki são protegidos por ambientalistas por serem alvo de caça para o comércio de suas valiosas carapaças no mercado ilegal.\n\nNas forças de resgate, os Tanki ocupam uma posição peculiar. Não são pequenos o suficiente para entrar em escombros e não são fortes o suficiente para resgatar pessoas sozinhos, então permanecem no centro de treinamento, fazendo companhia para os bombeiros e ajudando no treinamento dos novos Tuttus.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "127",
    "number": 127,
    "name": "Warmadillo",
    "subtitle": "Muralha de Ferro",
    "gender": "M/F",
    "types": [
      "Aço",
      "Terra"
    ],
    "stats": {
      "hp": 90,
      "atk": 116,
      "def": 150,
      "spAtk": 45,
      "spDef": 60,
      "spd": 60
    },
    "abilities": [
      "Heavy Metal",
      "Battle Armor",
      "Sand Force"
    ],
    "artwork": "./artworks/127.png",
    "lore": {
      "title": "Muralha de Ferro",
      "description": "Warmadillo são conhecidos nos campos de batalha como “Muralha de Ferro” por conta de sua armadura impenetrável. Além de resistentes, são extremamente fortes e compensam a falta de velocidade com poderosos ataques de perto e à distância.\n\nEm seu Habitat natural, costumam cavar imensas tocas profundas para proteger os Tanki e os Tuttu próximos, enquanto ficam mais próximos da entrada caso alguma ameaça apareça. Pesquisadores acreditam que os Warmadillo e suas formas menores só não estão em ameaça de extinção por conta desse hábito, visto que os caçadores não conhecem uma arma potente o suficiente para caçar um monstro tão resistente.\n\nNas forças de resgate, os Warmadillo representam a força máxima de resgate. Por seu instinto protetor, eles sabem cavar sem prejudicar a estrutura do solo ou dos escombros e são fortes o suficiente para tirar humanos dos lugares mais difíceis.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "128",
    "number": 128,
    "name": "Kaje",
    "subtitle": "Olho Encarcerado",
    "gender": "M/F",
    "types": [
      "Fantasma",
      "Terra"
    ],
    "stats": {
      "hp": 35,
      "atk": 10,
      "def": 33,
      "spAtk": 20,
      "spDef": 45,
      "spd": 22
    },
    "abilities": [
      "Sand Veil",
      "Mold Breaker",
      "Shadow Tag"
    ],
    "artwork": "./artworks/128.png",
    "lore": {
      "title": "Olho Encarcerado",
      "description": "Em uma pequena cidade de comerciantes da região, existe uma estranha incidência de monstrinhos do tipo fantasma que nascem apenas dentro de vasos de barro antigos. Os moradores criaram uma cultura e folclores próprios em torno destas criaturinhas, que hoje atraem visitas de muitos treinadores e entusiastas de fenômenos paranormais. De acordo com a lenda local, os vasos são habitados por antepassados dos comerciantes que voltaram para supervisionar seus descendentes e proteger a loja de energias ruins.\n\nÉ comum que estes monstrinhos passem anos entre os vasos comuns sem serem identificados, já que passam o tempo todo quase imóveis e de olhos fechados. A única forma de identificar qual jarro se tornou um Kaje apenas olhando é o fato de que a pintura no jarro do Kaje tem a textura de pequenas mãos e tende a se mover lentamente com o tempo. Quando são descobertos, os Kaje são colocados em um lugar de destaque na loja para absorver as energias ruins e trazer boa sorte.\n\nOs pesquisadores locais ainda não chegaram a uma conclusão sobre como se originaram estes monstrinhos, mas há investigações em andamento por toda a região, e muitos estudiosos acreditam que a cidade natal desta espécie pode estar acima de uma antiga cidade soterrada que guarda muitos segredos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "129",
    "number": 129,
    "name": "Enjar",
    "subtitle": "Jarro Fantasma",
    "gender": "M/F",
    "types": [
      "Fantasma",
      "Terra"
    ],
    "stats": {
      "hp": 50,
      "atk": 30,
      "def": 75,
      "spAtk": 42,
      "spDef": 75,
      "spd": 35
    },
    "abilities": [
      "Sand Veil",
      "Mold Breaker",
      "Shadow Tag"
    ],
    "artwork": "./artworks/129.png",
    "lore": {
      "title": "Jarro Fantasma",
      "description": "Quando um Kaje absorve energia espiritual suficiente, ele evolui para Enjar. Nesta forma, o jarro se quebra em partes específicas, formando uma espécie de boca na frente e um pequeno braço a partir da alça. As pinturas de mãos em seu corpo passam a se mover rapidamente, tornando-se muito mais difícil para eles se disfarçarem de simples jarros sem se concentrar.\n\nQuando evoluem, os Enjar costumam deixar a cidade e viver nos desertos, disfarçando-se de jarros durante o dia e se movendo durante a noite. Eles não se afastam muito da cidade e sempre parecem estar procurando algo.\n\nSegundo estudos, esses monstrinhos não possuem predadores, e os únicos que os retiram de seu habitat são os treinadores que eventualmente os capturam. No entanto, estranhamente, eles não são tão comuns na região como deveriam. Por algum motivo, muitos deles simplesmente desaparecem.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "130",
    "number": 130,
    "name": "Moldoom",
    "subtitle": "Arfila Amaldiçoada",
    "gender": "M/F",
    "types": [
      "Fantasma",
      "Terra"
    ],
    "stats": {
      "hp": 70,
      "atk": 100,
      "def": 135,
      "spAtk": 60,
      "spDef": 135,
      "spd": 35
    },
    "abilities": [
      "Sand Veil",
      "Mold Breaker",
      "Shadow Tag"
    ],
    "artwork": "./artworks/130.png",
    "lore": {
      "title": "Arfila Amaldiçoada",
      "description": "Quando um Enjar passa muito tempo vagando pelo deserto, ele armazena em si toda a energia espiritual que encontra pelo caminho e eventualmente evolui para Moldoom. Ao chegar ao último estágio evolutivo, ele perde a capacidade de se disfarçar de jarro, pois as pinturas de mãos se tornam incontrolavelmente caóticas.\n\nA cultura local diz que o Moldoom é o resultado de uma alma que passou tempo demais procurando seu caminho de volta para casa e, com o tempo, se esqueceu das próprias origens, tornando-se apenas um recipiente de energia espiritual sem memórias.\n\nApesar de se originarem de simples jarros de barro, os Moldoom são bastante resistentes e possuem ataques fantasma e elementais surpreendentemente poderosos, sendo considerados entre os mais fortes da região.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "131",
    "number": 131,
    "name": "Raebu",
    "subtitle": "Pequeno Comilão",
    "gender": "M/F",
    "types": [
      "Venenoso"
    ],
    "stats": {
      "hp": 65,
      "atk": 70,
      "def": 60,
      "spAtk": 45,
      "spDef": 52,
      "spd": 43
    },
    "abilities": [
      "Gluttony",
      "Unnerver",
      "Simple"
    ],
    "artwork": "./artworks/131.png",
    "lore": {
      "title": "Pequeno Comilão",
      "description": "Os Raebu são conhecidos em toda a região pelo seu apetite insaciável. Por muito tempo, o sistema  digestivo dessas criaturas foi um mistério para os pesquisadores, pois, apesar de terem uma boca enorme, não possuem um estômago tão grande. Os Raebu utilizam um poderoso ácido gástrico para digerir tudo o que entra na sua boca faminta.\n\nEles são a verdadeira definição de monstros onívoros. Passam o tempo todo comendo insetos, frutas, folhas, animais menores e, às vezes, até terra. Isso ocorre porque seus corpos precisam de uma variedade de substâncias para formar músculos tão elásticos e resistentes. Como resultado, seu metabolismo é rápido e seu sistema digestivo é extremamente eficiente para processar e extrair os diferentes compostos que formam essa criatura tão única.\n\nRecomenda-se aos treinadores que capturem apenas os Raebu mais velhos, porque poucos são capazes de lidar com o apetite de um desses em fase de crescimento. Para resolver esse problema, alguns criadores dizem ter desenvolvido a ração perfeita, que promete conter todos os nutrientes de que um Raebu precisa e ainda se expande em seu estômago, garantindo a saciedade da fome.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "132",
    "number": 132,
    "name": "Guttatus",
    "subtitle": "Grande Glutão",
    "gender": "M/F",
    "types": [
      "Venenoso"
    ],
    "stats": {
      "hp": 80,
      "atk": 100,
      "def": 80,
      "spAtk": 60,
      "spDef": 80,
      "spd": 65
    },
    "abilities": [
      "Gluttony",
      "Unnerver",
      "Simple"
    ],
    "artwork": "./artworks/132.png",
    "lore": {
      "title": "Grande Glutão",
      "description": "Os Guttatus são conhecidos como os valentões da natureza. Originários da região do deserto, quando chegam a essa forma, começam a andar por toda a região à procura de alimentos variados. Por esse motivo, são responsáveis por dar muita dor de cabeça aos Rangers da região, afinal, estão constantemente invadindo reservas, comendo equipamentos de pesquisa e arrumando briga com as equipes de patrulha.\n\nCom todos os espinhos do corpo totalmente desenvolvidos, os Guttatus não precisam mais depender tanto do ferrão na cauda e são muito bons em combate físico, além de possuírem toxinas poderosas produzidas na pele para o caso de serem mordidos. Se bem treinados, alguns são até capazes de cuspir o poderoso ácido gástrico que produzem no estômago.\n\nEmbora estejam na fase adulta, os Guttatus não têm menos apetite do que um Raebu e, por serem maiores e mais fortes, conseguem se alimentar de uma variedade maior de criaturas. Nesta fase, são confiantes o suficiente para desafiar monstros maiores a fim de devorá-los. Mesmo que percam a maioria dessas batalhas, parecem achar que o risco vale a pena por uma boa refeição. Há relatos de Guttatus engasgados enquanto tentavam engolir monstros maiores do que eles mesmos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "133",
    "number": 133,
    "name": "Rhino",
    "subtitle": "Prototipo Vivo",
    "gender": "M/F",
    "types": [
      "Aço",
      "Elétrico"
    ],
    "stats": {
      "hp": 56,
      "atk": 63,
      "def": 50,
      "spAtk": 63,
      "spDef": 50,
      "spd": 52
    },
    "abilities": [
      "Analytic",
      "Magnet Pull",
      "Mega Laucher"
    ],
    "artwork": "./artworks/133.png",
    "lore": {
      "title": "Prototipo Vivo",
      "description": "Uma das visões mais comuns das savanas é um Rhino acompanhado de sua mãe. Como nasce apenas um desses monstrinhos por ninhada, as mães Hormachia costumam ser superprotetoras com seus filhotes.\n\nEsses monstrinhos são muito ativos e gostam de correr para acumular energia em suas pequenas baterias internas. Seus chifres servem tanto para absorver quanto para descarregar energia elétrica, embora ainda não tenham muita capacidade.\n\nApesar da aparência intimidadora, são monstrinhos bem dóceis e se apegam facilmente a seus treinadores. Alguns criadores autorizados começaram recentemente a ter suas primeiras ninhadas de Rhino.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "134",
    "number": 134,
    "name": "Hormachia",
    "subtitle": "Canhão Vivo",
    "gender": "M/F",
    "types": [
      "Aço",
      "Elétrico"
    ],
    "stats": {
      "hp": 90,
      "atk": 114,
      "def": 95,
      "spAtk": 114,
      "spDef": 95,
      "spd": 80
    },
    "abilities": [
      "Analytic",
      "Magnet Pull",
      "Mega Laucher"
    ],
    "artwork": "./artworks/134.png",
    "lore": {
      "title": "Canhão Vivo",
      "description": "Existe um ditado famoso nas savanas: \"Se vir um Hormachia sozinho, é sinal de boa sorte; se vir dois deles, é melhor correr ou enfrentar a morte.\" Esses poderosos monstros elétricos passam a maior parte de suas vidas vagando sozinhos. Geralmente, são inofensivos tanto para humanos quanto para outros monstros, atacando apenas quando se sentem ameaçados.\n\nÀs vezes, os Hormachia se reúnem em pequenos grupos perto de lagos e rios para beber água. Nessas ocasiões, é aconselhável manter distância, pois eles têm um forte instinto de proteger uns aos outros, especialmente quando têm filhotes.\n\nNa fase adulta, os Hormachia têm um chifre que pode causar danos físicos significativos e são capazes de disparar grandes descargas elétricas, conectadas diretamente ao núcleo de armazenamento de energia em seus peitos.\n\nNa natureza, são conhecidos como para-raios naturais, atraindo raios para recarregar suas energias e ajudando a prevenir incêndios nas savanas. Infelizmente, sua incrível capacidade de armazenamento os torna alvos de caça ilegal. Por isso, muitos rangers são designados para observar, catalogar e proteger os Hormachia selvagens da região.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "135",
    "number": 135,
    "name": "Floki",
    "subtitle": "Bola de Neve",
    "gender": "M/F",
    "types": [
      "Gelo",
      "Fada"
    ],
    "stats": {
      "hp": 45,
      "atk": 50,
      "def": 40,
      "spAtk": 30,
      "spDef": 40,
      "spd": 28
    },
    "abilities": [
      "Ice Body",
      "Super Luck",
      "Friend Guard"
    ],
    "artwork": "./artworks/135.png",
    "lore": {
      "title": "Bola de Neve",
      "description": "As montanhas da região são geladas e impiedosas com todos os que moram nelas. Durante a maior parte do ano, as famílias costumam ficar em suas casas, saindo apenas para cumprir suas obrigações. Mas com as crianças é diferente. Elas estão dispostas a passar um bom tempo se agasalhando se puderem sair para brincar com as outras crianças da vila pelo resto do dia. Neste ambiente, surgem os Floki.\n\nDesde cedo, as crianças aprendem a criar bonequinhos de neve redondos que, segundo a cultura local, são totens de boa sorte, evitando que acidentes aconteçam durante as brincadeiras. É comum que algumas crianças fiquem com dó de seus protetores e deixem algumas peças de agasalho protegendo os pobres montes de neve. Assim, em um fenômeno que intriga pesquisadores até os dias de hoje, o monte de neve começa a se mover e passa a brincar junto com as crianças até a chegada do verão.\n\nOs Floki não são muito numerosos, aparecendo apenas próximos às vilas das montanhas. Costumam ser cautelosos na presença de estranhos e tentam proteger as crianças de outros monstrinhos a qualquer custo. Não se sabe como funciona seu metabolismo, e sua dieta consiste apenas de neve, gelo e água. A maioria dos treinadores das montanhas quase sempre têm um Floki como seu monstrinho inicial devido à proximidade dessas criaturinhas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "136",
    "number": 136,
    "name": "Frosty",
    "subtitle": "Boneco de Neve",
    "gender": "M/F",
    "types": [
      "Gelo",
      "Fada"
    ],
    "stats": {
      "hp": 65,
      "atk": 70,
      "def": 55,
      "spAtk": 50,
      "spDef": 55,
      "spd": 48
    },
    "abilities": [
      "Ice Body",
      "Super Luck",
      "Friend Guard"
    ],
    "artwork": "./artworks/136.png",
    "lore": {
      "title": "Boneco de Neve",
      "description": "Se um Floki nasce dos bons sentimentos e da necessidade de proteção das crianças, um Frosty se molda com brincadeiras e risadas. Com o tempo, essas criaturinhas ficam mais espertas, aprendendo a correr, pular, se esconder e fazer guerras de bolas de neve.\n\nOs Frosty protegem os grupos de crianças com mais astúcia também. Em vez de confrontar diretamente os monstros da região, eles os confundem e desviam sua atenção para longe da vila. Eles alisam os morros de neve para que os Sabby e Presa escorreguem, enchem os ninhos de aves perigosas com neve e provocam os Pooh-chan para que persigam os humanos de quem não gostam.\n\nNessa forma, eles costumam dormir na frente da casa do seu humano favorito e frequentemente se tornam amigos deles, acompanhando-os para onde quer que vão. Ter um Frosty ao lado é muito bem visto pela vila, embora muitas crianças costumem andar com eles.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "137",
    "number": 137,
    "name": "Yokki",
    "subtitle": "Gentil das Neves",
    "gender": "M/F",
    "types": [
      "Gelo",
      "Fada"
    ],
    "stats": {
      "hp": 110,
      "atk": 100,
      "def": 80,
      "spAtk": 62,
      "spDef": 80,
      "spd": 70
    },
    "abilities": [
      "Ice Body",
      "Super Luck",
      "Friend Guard"
    ],
    "artwork": "./artworks/137.png",
    "lore": {
      "title": "Gentil das Neves",
      "description": "Quando um Frosty se torna o melhor amigo de um humano, ele finalmente se transforma em um Yokki, o Gentil das Neves. Os Yokki são fortes e conhecem as redondezas dos vilarejos bem o suficiente para fazer longas caminhadas, certificando-se de que não há nenhum perigo por perto.\n\nEles ajudam os perdidos a encontrar o caminho de volta, resgatam aqueles que se acidentaram e desfazem as peraltices dos Frosty. Quando voltam para a vila, costumam ajudar as pessoas em suas tarefas cotidianas, tirando neve das estradas, carregando objetos pesados e transportando lenha para as casas. Enquanto os Floki cuidam das crianças, os Yokki cuidam dos mais velhos.\n\nApesar de sua gentileza, os Yokki são bastante poderosos em combate, e muitos treinadores das montanhas são temidos por sua conexão extraordinária com esses monstrinhos. Quando bem treinados, eles conseguem manipular a quantidade de neve em cada parte do corpo, dando socos poderosos como avalanches ou se transformando em bolas para rolar e se mover mais rápido.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "138",
    "number": 138,
    "name": "Manta",
    "subtitle": "Coruja Coberta",
    "gender": "M/F",
    "types": [
      "Gelo"
    ],
    "stats": {
      "hp": 48,
      "atk": 56,
      "def": 42,
      "spAtk": 20,
      "spDef": 42,
      "spd": 33
    },
    "abilities": [
      "Overcoat",
      "Cloud Nine",
      "Drought"
    ],
    "artwork": "./artworks/138.png",
    "lore": {
      "title": "Coruja Coberta",
      "description": "As montanhas congeladas do leste guardam muitos segredos ainda não descobertos pela ciência. Um desses segredos é o misterioso ciclo de vida dos Mantas, monstrinhos originalmente do tipo gelo puro que, mesmo assim, precisam se proteger do frio.\n\nNascidos de ovos soterrados na neve, é surpreendente que essas criaturinhas consigam se desenvolver sob uma temperatura tão baixa, especialmente para uma espécie tão ligada ao fogo. Inicialmente, seguem seus pais para onde quer que vão, enrolando suas longas asas em volta do corpo para se protegerem do frio intenso. Nesta fase, é comum que alguns deles se percam do bando e acabem tendo que aprender a sobreviver sozinhos.\n\nÀ noite, os Elderdrons adultos ensinam os filhotes a dança do fogo, o que parece garantir calor aos seus corpos. Assim como o frio intenso pode prejudicar os pequenos Mantas, o fogo também não parece fazer totalmente parte de sua natureza.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "139",
    "number": 139,
    "name": "Koru",
    "subtitle": "Coruja das Neves",
    "gender": "M/F",
    "types": [
      "Gelo",
      "Fogo"
    ],
    "stats": {
      "hp": 70,
      "atk": 73,
      "def": 50,
      "spAtk": 30,
      "spDef": 50,
      "spd": 50
    },
    "abilities": [
      "Overcoat",
      "Cloud Nine",
      "Drought"
    ],
    "artwork": "./artworks/139.png",
    "lore": {
      "title": "Coruja das Neves",
      "description": "Por serem incapazes de voar, os Koru acabaram desenvolvendo braços fortes o suficiente para suportar muito mais do que seu próprio peso. Eles têm o hábito de escalar os platôs das montanhas durante a noite e ficar observando a neve lá de cima, em busca de monstrinhos menores que possam ser suas presas. Quando encontram algo se mexendo na neve, usam suas asas para planar até o alvo com grande precisão.\n\nOs primeiros exploradores da região viam os reflexos dos olhos redondos dos Koru observando-os de cima e, sem entender do que se tratava, corriam de medo. Eles os chamavam de perseguidores das neves (snow stalkers).\n\nDurante o inverno, o frio nas montanhas torna-se insuportável e é nessa época que os Koru se reúnem novamente com o bando para fazer a grande dança do fogo, que mantém uma fogueira enorme queimando nas áreas mais baixas da montanha para proteger a todos do congelamento. Dos vilarejos, é possível ver os pontos de luz distribuídos ao longo das montanhas, como se formassem constelações de fogo.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "140",
    "number": 140,
    "name": "Elderdron",
    "subtitle": "Chefe das Montanhas",
    "gender": "M/F",
    "types": [
      "Gelo",
      "Fogo"
    ],
    "stats": {
      "hp": 100,
      "atk": 125,
      "def": 65,
      "spAtk": 45,
      "spDef": 65,
      "spd": 70
    },
    "abilities": [
      "Overcoat",
      "Cloud Nine",
      "Drought"
    ],
    "artwork": "./artworks/140.png",
    "lore": {
      "title": "Chefe das Montanhas",
      "description": "Os Elderdrons são considerados os reis absolutos das montanhas congeladas. Sua anatomia curiosa permite-lhes manipular o gelo e o fogo com tal perfeição que são os únicos capazes de vagar pelas montanhas à noite, mesmo em pleno inverno.\n\nCom o bater de suas asas, espalham o gelo acumulado pelo ambiente e podem disparar rajadas congelantes contra qualquer ameaça. Seus corações flamejantes pulsam ao ritmo da dança do fogo, inflamando seus músculos para desferir golpes poderosos e incandescentes.\n\nEmbora sejam criaturas aparentemente inadequadas para seu ambiente, a força dos Elderdrons prova que a vida sempre encontra um caminho para persistir, por mais adversas que sejam as condições.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "141",
    "number": 141,
    "name": "Sabby",
    "subtitle": "Filhote de Tigre",
    "gender": "M/F",
    "types": [
      "Gelo"
    ],
    "stats": {
      "hp": 54,
      "atk": 60,
      "def": 40,
      "spAtk": 25,
      "spDef": 40,
      "spd": 50
    },
    "abilities": [
      "Hustle",
      "Stakeout",
      "Ice Fang"
    ],
    "artwork": "./artworks/141.png",
    "lore": {
      "title": "Filhote de Tigre",
      "description": "Dentre os poucos monstrinhos que podem nascer em todas as estações do ano, alguns dos mais impressionantes são os Sabby. Criados desde pequenos pelos pais para serem perfeitos caçadores, eles desenvolvem a capacidade de acumular gelo em suas presas superiores, embora ainda não sejam muito perigosos neste estágio.\n\nPassam boa parte do tempo brincando com os irmãos e explorando as proximidades do território dos pais. Mesmo frágeis na forma de filhote, eles têm bastante liberdade para caçar pequenos animais sozinhos, pois esta espécie molda sua força através da caça e do combate.\n\nHá indícios de que os povos antigos da região montanhosa conseguiam viver em harmonia com estes monstrinhos, cultuando-os como espíritos de força e perseverança, símbolos da vida difícil nas montanhas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "142",
    "number": 142,
    "name": "Presa",
    "subtitle": "Sabre de Gelo",
    "gender": "M/F",
    "types": [
      "Gelo"
    ],
    "stats": {
      "hp": 80,
      "atk": 113,
      "def": 65,
      "spAtk": 45,
      "spDef": 65,
      "spd": 113
    },
    "abilities": [
      "Hustle",
      "Stakeout",
      "Ice Fang"
    ],
    "artwork": "./artworks/142.png",
    "lore": {
      "title": "Sabre de Gelo",
      "description": "Vistos por toda a extensão da cadeia de montanhas, os Presa são os grandes predadores mais numerosos de toda a região. Como são caçadores solitários, precisam de uma grande área como seu território, e os que perdem as disputas nas montanhas costumam descer para as savanas ou invadir as termas dos Pooh-chan.\n\nO metabolismo dos Presas é diferente da grande maioria dos monstrinhos. Eles parecem não precisar de calor para sobreviver, e por isso o gelo se acumula ao longo de todo o seu corpo, principalmente no peito, nos bigodes e nos dentes, como se a água escorresse e congelasse na forma de estalactites. Eles costumam raspar o gelo dos dentes nas pedras para afiá-los e moldá-los para a caça.\n\nHá pouco tempo foram encontradas ossadas enterradas no permafrost das montanhas que indicam que os Presas das lendas antigas, na verdade, pertenciam a uma subespécie extinta há centenas de anos. Pesquisadores suspeitam que eles tenham sido extintos durante o evento cataclísmico que baixou drasticamente a temperatura das montanhas congeladas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "143",
    "number": 143,
    "name": "Pingim",
    "subtitle": "Pequeno Encrenqueiro",
    "gender": "M/F",
    "types": [
      "Gelo",
      "Lutador"
    ],
    "stats": {
      "hp": 50,
      "atk": 60,
      "def": 50,
      "spAtk": 30,
      "spDef": 40,
      "spd": 42
    },
    "abilities": [
      "Technician",
      "Weak Armor",
      "Slush Rush"
    ],
    "artwork": "./artworks/143.png",
    "lore": {
      "title": "Pequeno Encrenqueiro",
      "description": "A cada ciclo reprodutivo, as fêmeas de Imperator botam apenas um ovo, enterrando-o em um buraco na neve, onde permanecem durante todo o inverno para cuidar do único e precioso filhote que nascerá.\n\nPor serem sempre filhos únicos, os Pingim costumam se achar muito mais fortes do que realmente são, agindo com agressividade e imprudência, pois sabem que seus pais sempre aparecerão para salvá-los.\n\nNessa fase, eles são o alvo mais fácil para os ataques dos Leomar, que aguardam pacientemente o momento em que os Pingim se afastam dos pais.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "144",
    "number": 144,
    "name": "Maverick",
    "subtitle": "Pinguim Soldado",
    "gender": "M/F",
    "types": [
      "Gelo",
      "Lutador"
    ],
    "stats": {
      "hp": 67,
      "atk": 75,
      "def": 60,
      "spAtk": 40,
      "spDef": 50,
      "spd": 54
    },
    "abilities": [
      "Technician",
      "Weak Armor",
      "Slush Rush"
    ],
    "artwork": "./artworks/144.png",
    "lore": {
      "title": "Pinguim Soldado",
      "description": "Quando crescem o suficiente para se tornarem Maverick, eles deixam o ninho e começam a explorar a costa montanhosa em busca de águas com mais peixes. Desde cedo, aprendem a revestir suas asas com gelo, uma habilidade que usam para quase tudo – desde se defender de predadores até cavar buracos para dormir ou aumentar a área de contato com a água quando precisam nadar mais rápido.\n\nAlguns acabam indo muito longe, chegando a ilhas mais afastadas ou até a outros continentes quando as correntes marítimas são favoráveis. Por isso, não se sabe ao certo qual é sua região de origem, mas sabe-se que o ambiente local se adaptou muito bem a eles, já que são a presa favorita dos Leomar.\n\nPescadores da região sempre alertam para que ninguém passe com barcos pequenos perto das praias onde há Maverick, pois eles aprenderam a furar os cascos das embarcações com suas asas para roubar os peixes dos desavisados.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "145",
    "number": 145,
    "name": "Imperator",
    "subtitle": "Pinguim Imperador",
    "gender": "M/F",
    "types": [
      "Gelo",
      "Lutador"
    ],
    "stats": {
      "hp": 100,
      "atk": 104,
      "def": 80,
      "spAtk": 60,
      "spDef": 70,
      "spd": 80
    },
    "abilities": [
      "Technician",
      "Weak Armor",
      "Slush Rush"
    ],
    "artwork": "./artworks/145.png",
    "lore": {
      "title": "Pinguim Imperador",
      "description": "Quando um grupo de Maverick se estabelece em um local favorável para seu desenvolvimento, ele permanece lá até evoluir para Imperator. Geralmente, aproveitam a abundância de alimentos para acumular energia para a época de acasalamento. Então, os machos duelam pelas fêmeas e pelos melhores espaços para construir seus ninhos. Os Imperator mais fortes ficam mais distantes da água, enquanto os mais fracos acabam mais expostos aos ataques de predadores.\n\nMesmo os Imperator mais fracos conseguem se proteger bem da maioria das ameaças, pois viveram tempo suficiente como Maverick para aprender a lidar com espécies mais fortes.\n\nSe os Maverick são um perigo para barcos pequenos, os Imperator causam prejuízos imensos aos grandes barcos de pesca. Quando são capturados acidentalmente nas redes, eles as destroem facilmente, libertando tudo o que foi pescado. Existem relatos de Imperator que arrebentam as redes simplesmente para comer alguns peixes fáceis.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "146",
    "number": 146,
    "name": "Poppo",
    "subtitle": "Hipopótamo Bebê",
    "gender": "M/F",
    "types": [
      "Gelo",
      "Planta"
    ],
    "stats": {
      "hp": 60,
      "atk": 55,
      "def": 62,
      "spAtk": 55,
      "spDef": 62,
      "spd": 36
    },
    "abilities": [
      "Cud Chew",
      "Snow Cloak",
      "Strong Jaw"
    ],
    "artwork": "./artworks/146.png",
    "lore": {
      "title": "Hipopótamo Bebê",
      "description": "Poppo são muito comuns nas áreas geladas da região. Nascidos sob a terra, passam a maior parte do dia dormindo, à espera de que a mãe os alimente.\n\nEssas criaturinhas são pequenas, frágeis e lentas, dependendo totalmente da proteção dos pais para garantir sua sobrevivência. O que, devido ao temperamento dos Begemotto, geralmente é mais do que suficiente.\n\nAlgumas cidades locais criam esses monstrinhos para atrair turistas, pois os Poppo são muito populares entre as crianças. Com seu temperamento dócil e aparência fofa, eles conquistam facilmente o coração das pessoas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "147",
    "number": 147,
    "name": "Kaba",
    "subtitle": "Arbusto das Neves",
    "gender": "M/F",
    "types": [
      "Gelo",
      "Planta"
    ],
    "stats": {
      "hp": 74,
      "atk": 70,
      "def": 75,
      "spAtk": 70,
      "spDef": 75,
      "spd": 42
    },
    "abilities": [
      "Cud Chew",
      "Snow Cloak",
      "Strong Jaw"
    ],
    "artwork": "./artworks/147.png",
    "lore": {
      "title": "Arbusto das Neves",
      "description": "Quando crescem, os Poppo se tornam Kaba. Monstrinhos de temperamento mais agressivo quando estão acordados, eles tendem a se separar dos pais e viver longe do território dos Begemotto, que não hesitariam em atacá-los, mesmo pertencendo à mesma espécie.\n\nOs Kaba se alimentam de frutas silvestres e grandes arbustos quase o dia todo e param de caminhar somente quando encontram neve fofa o suficiente para se enterrar e dormir, camuflados pela folhagem na cabeça e nas costas.\n\nMuitos viajantes têm problemas com essa espécie e, por isso, os Rangers distribuem placas que indicam as áreas onde os Kaba vivem e ensinam como identificar os sinais territoriais dos Begemotto.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "148",
    "number": 148,
    "name": "Begemotto",
    "subtitle": "Grande Carvalho",
    "gender": "M/F",
    "types": [
      "Gelo",
      "Planta"
    ],
    "stats": {
      "hp": 90,
      "atk": 116,
      "def": 95,
      "spAtk": 116,
      "spDef": 95,
      "spd": 64
    },
    "abilities": [
      "Cud Chew",
      "Snow Cloak",
      "Strong Jaw"
    ],
    "artwork": "./artworks/148.png",
    "lore": {
      "title": "Grande Carvalho",
      "description": "Embora não pareça, os Begemotto são as criaturas mais perigosas de toda a região. Seu comportamento territorialista e temperamento agressivo os levam ao posto de monstrinhos com o maior número de ataques a humanos todos os anos.\n\nA folhagem em suas costas se assemelha a um pinheiro pequeno, ajudando-os a se camuflar quando estão descansando. Uma proteção que não serve somente a esta espécie, mas também a pássaros pequenos que fogem dos predadores nas costas dos grandes Begemotto.\n\nQuando bem treinados, esses monstrinhos conseguem abandonar seus instintos agressivos e até se tornam criaturas bem dóceis, desde que sejam sempre bem alimentados e estejam acostumados com o contato humano. Em parceria com os Rangers, algumas instituições vêm criando paraísos de Begemotto, onde o público pode interagir com esses monstrinhos e aprender a evitar seus ataques durante as trilhas nas montanhas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "149",
    "number": 149,
    "name": "Ballice",
    "subtitle": "Baleia do Pequeno Chifre",
    "gender": "M/F",
    "types": [
      "Água",
      "Gelo"
    ],
    "stats": {
      "hp": 66,
      "atk": 65,
      "def": 50,
      "spAtk": 45,
      "spDef": 60,
      "spd": 82
    },
    "abilities": [
      "Oblivious",
      "Pressure",
      "Snow Warnig"
    ],
    "artwork": "./artworks/149.png",
    "lore": {
      "title": "Baleia do Pequeno Chifre",
      "description": "Além das montanhas congeladas do leste, próximo à costa rochosa do cemitério de navios, fica o labirinto submerso de pedra e gelo onde as Wallberg dão à luz aos seus filhotes Ballice. Apenas uma nasce por ninhada e costumam ser protegidas pelas mães ao longo dos primeiros anos de vida. São bastante ativas e brincalhonas, demasiado ousadas para uma espécie ameaçada até pouco tempo atrás.\n\nOs poucos pescadores que vivem no lado costeiro das montanhas dizem que sabem quando as Ballice nascem pelas bolas de gelo que flutuam entre as formações rochosas pontiagudas. Os monstrinhos recém-nascidos adoram brincar de fazê-las e empurrá-las em malabarismos que entretêm até os barqueiros mais carrancudos.\n\nHistoriadores e pesquisadores dizem que nem sempre foi assim. No passado, as Ballice nasciam em pleno mar aberto e suas mães eram a única proteção de que precisavam para se desenvolver. Com a chegada dos navios de pesca e de caça há algumas centenas de anos, o número de Wallberg se reduziu até que elas encontrassem um lugar onde nenhum navio conseguisse pegar seus filhotes.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "150",
    "number": 150,
    "name": "Ballenia",
    "subtitle": "Chifre Gélido",
    "gender": "M/F",
    "types": [
      "Água",
      "Gelo"
    ],
    "stats": {
      "hp": 78,
      "atk": 73,
      "def": 70,
      "spAtk": 54,
      "spDef": 76,
      "spd": 70
    },
    "abilities": [
      "Oblivious",
      "Pressure",
      "Snow Warnig"
    ],
    "artwork": "./artworks/150.png",
    "lore": {
      "title": "Chifre Gélido",
      "description": "As Ballenia já são grandes, fortes e espertas o suficiente para nadar sozinhas no mar. Costumam ser vistas nas proximidades da costa leste, onde o mar é gelado e seus possíveis predadores não são capazes de chegar. Pelas pesadas leis de proteção ambiental vigentes, poucos ousam pescá-las em seu habitat, então podem ser vistas nadando próximas aos navios cargueiros, aproveitando-se da hidrodinâmica dos mesmos para nadar mais rápido.\n\nNeste processo, muitas Ballenia acabam se perdendo em mar aberto, onde podem encontrar outros bandos de Wallberg ou então permanecer nadando solitárias por anos. Nesta situação, elas são mais vulneráveis à caça ilegal.\n\nAquelas que aprendem a se livrar da camada de gelo acima de suas cabeças conseguem submergir para as profundezas e têm mais chances de sobreviver sozinhas. Lá embaixo, elas refazem a camada de gelo para flutuar de volta à superfície para respirar. É um processo difícil e requer tempo para que as jovens Ballenia o aprendam, mas é essencial para sua sobrevivência quando evoluem.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "151",
    "number": 151,
    "name": "Wallberg",
    "subtitle": "Iceberg Vivo",
    "gender": "M/F",
    "types": [
      "Água",
      "Gelo"
    ],
    "stats": {
      "hp": 200,
      "atk": 100,
      "def": 84,
      "spAtk": 70,
      "spDef": 133,
      "spd": 55
    },
    "abilities": [
      "Oblivious",
      "Pressure",
      "Snow Warnig"
    ],
    "artwork": "./artworks/151.png",
    "lore": {
      "title": "Iceberg Vivo",
      "description": "“Se você encontrar um iceberg que não esteja apontado para cima, desvie. Porque provavelmente é um Wallberg nadando.” Este é um ditado conhecido por qualquer capitão que conduza seu navio por águas geladas.\n\nEstas majestosas criaturas são consideradas as maiores do mundo. Seus enormes corpos são tão gelados que afetam as águas ao seu redor, congelando os peixes próximos que servem de alimento para esses monstros colossais.\n\nApesar do tamanho e do chifre ameaçador, os Wallberg são pacíficos e preferem se camuflar entre os icebergs quando sobem para respirar. Passam a maior parte de suas vidas nadando nas grandes profundezas, que, apesar de distantes, ainda permitem que seus estrondosos sonares possam ser ouvidos da superfície. Uma experiência que soa aterrorizante para qualquer marinheiro de primeira viagem, mas os velhos capitães dizem ser até reconfortante.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "152",
    "number": 152,
    "name": "Rugga",
    "subtitle": "Tartaruga Carvão",
    "gender": "M/F",
    "types": [
      "Fogo",
      "Água"
    ],
    "stats": {
      "hp": 55,
      "atk": 36,
      "def": 62,
      "spAtk": 55,
      "spDef": 60,
      "spd": 38
    },
    "abilities": [
      "White Smoke",
      "Steam Engine",
      "Shell Armor"
    ],
    "artwork": "./artworks/152.png",
    "lore": {
      "title": "Tartaruga Carvão",
      "description": "Ao contrário da maioria das espécies que habitam as montanhas, os Rugga se adaptaram ao frio e às grandes altitudes criando seu próprio ambiente favorável. Nascidos entre os platôs, em termas formadas por neve derretida e lagos naturais, os pequenos Rugga crescem sem grandes ameaças enquanto são filhotes.\n\nGraças à exposição constante ao vapor de água e ao calor gerado por essas criaturinhas, a área ao redor de seu território desenvolve uma vegetação única, que serve de alimento para a espécie durante toda a sua vida, criando verdadeiros paraísos no ambiente adverso das montanhas. Muitos Pooh-chan adotam essas termas como suas casas e protegem os pequenos Rugga dos predadores.\n\nNo passado, essas áreas eram bastante exploradas por famílias que queriam construir pousadas nas montanhas. Isso quase causou um grande desequilíbrio ecológico nas montanhas, o que obrigou os rangers a designar os grandes platôs das montanhas como reservas de preservação ambiental.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "153",
    "number": 153,
    "name": "Tortto",
    "subtitle": "Tartaruga Fornalha",
    "gender": "M/F",
    "types": [
      "Fogo",
      "Água"
    ],
    "stats": {
      "hp": 72,
      "atk": 65,
      "def": 76,
      "spAtk": 85,
      "spDef": 70,
      "spd": 53
    },
    "abilities": [
      "White Smoke",
      "Steam Engine",
      "Shell Armor"
    ],
    "artwork": "./artworks/153.png",
    "lore": {
      "title": "Tartaruga Fornalha",
      "description": "Os Torttos são os principais responsáveis por cavar os lagos na neve com seus narizes e transformar a neve em água para acolher os pequenos Rugga. Como são numerosos, conseguem formar grandes áreas de termas, limitadas apenas pelas partes íngremes da montanha. Graças à grande quantidade de vapor liberada nas montanhas, o ciclo de nevascas continua, sempre reabastecendo as montanhas com mais neve e as regiões centrais com chuva.\n\nA importância ambiental das termas de Torttos para a região não se limita apenas à sobrevivência das espécies nas montanhas, mas também a todo o ecossistema na região central e nas savanas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "154",
    "number": 154,
    "name": "Vurucana",
    "subtitle": "Tartaruga Gêiser",
    "gender": "M/F",
    "types": [
      "Fogo",
      "Água"
    ],
    "stats": {
      "hp": 80,
      "atk": 80,
      "def": 114,
      "spAtk": 118,
      "spDef": 100,
      "spd": 70
    },
    "abilities": [
      "White Smoke",
      "Steam Engine",
      "Shell Armor"
    ],
    "artwork": "./artworks/154.png",
    "lore": {
      "title": "Tartaruga Gêiser",
      "description": "Os poucos Torttos que evoluem para Vurucana são responsáveis por migrar pelas montanhas e botar os ovos em novas áreas, que futuramente se tornarão termas. Eles são surpreendentemente rápidos para o seu tamanho e conseguem se defender da grande maioria dos predadores da região, tornando-se páreo até mesmo para os perigosos Presa, embora ambos evitem batalhar entre si a todo custo.\n\nOs platôs não são os únicos destinos desses monstrinhos enquanto buscam por seus novos lares. Há relatos de termas dentro de cavernas, que se repõem pela infiltração da neve aquecida pelo solo da montanha, enquanto algumas formam grandes fontes de água termal nos extensos lagos naturais da região.\n\nEm geral, os Vurucana vivem por mais de uma centena de anos e cuidam do seu novo lar pelo resto de suas vidas, liderando as novas gerações e ensinando os pequenos a sobreviver com alimentos escassos, caso algum dia precisem migrar.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "155",
    "number": 155,
    "name": "Amberie",
    "subtitle": "Pássaro de Cristal",
    "gender": "M/F",
    "types": [
      "Voador",
      "Pedra"
    ],
    "stats": {
      "hp": 55,
      "atk": 60,
      "def": 45,
      "spAtk": 30,
      "spDef": 35,
      "spd": 60
    },
    "abilities": [
      "Mirror Armor",
      "Opportunist",
      "Infiltrator"
    ],
    "artwork": "./artworks/155.png",
    "lore": {
      "title": "Pássaro de Cristal",
      "description": "A grande maioria das espécies passa por mudanças e se adapta ao ambiente em que vive ao longo dos milênios. Pequenos monstrinhos podem se transformar em vorazes predadores, criaturas herbívoras podem precisar se tornar carnívoras, e aqueles que são grandes demais podem ter de diminuir com o tempo. Mas existe uma espécie na região que se manteve imutável por milhares de gerações. Amberie e Dacterror são conhecidos como fósseis vivos e predadores absolutos dos céus.\n\nApesar da alcunha, muitos estudiosos acreditam que os Amberie só permaneceram imutáveis durante tantos milênios por conta da restrita área que habitam e, por este motivo, estão adaptados a dominar apenas o vale dos dragões. Os Dacterror precisam das estruturas rochosas largas e inacessíveis do vale para montar seus ninhos, que precisam manter os filhotes Amberie seguros por meses até que desenvolvam asas grandes o suficiente para suportar seu peso em voo.\n\nAssim que aprendem a voar, os Amberie desenvolvem o instinto predador inerente de sua espécie. Aproveitam-se de sua velocidade e peso para nocautear suas presas na aterrissagem, porque neste estágio não são resistentes o suficiente para sustentar longos combates. Com o tempo, eles ganham mais peso, ficam mais ousados e passam a disputar territórios com outros Amberie e até com os Dacterror mais velhos, que já não caçam tão bem.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "156",
    "number": 156,
    "name": "Dacterror",
    "subtitle": "Terror dos Céus",
    "gender": "M/F",
    "types": [
      "Voador",
      "Pedra"
    ],
    "stats": {
      "hp": 80,
      "atk": 100,
      "def": 70,
      "spAtk": 40,
      "spDef": 45,
      "spd": 115
    },
    "abilities": [
      "Mirror Armor",
      "Opportunist",
      "Infiltrator"
    ],
    "artwork": "./artworks/156.png",
    "lore": {
      "title": "Terror dos Céus",
      "description": "As formações geográficas e os vestígios de civilizações antigas indicam que uma grande catástrofe atingiu a região há poucos milhares de anos. Uma catástrofe tão grande que suas consequências são visíveis até hoje nos biomas e na formação do ecossistema local como o conhecemos.\n\nOs Dacterror, diferentemente da maioria das espécies, mantiveram as mesmas características e hábitos dos tempos anteriores à catástrofe. Muito se especula a esse respeito, visto que ainda não há um consenso sobre o que exatamente ocorreu na região há milhares de anos, mas seja o que for, esta espécie estava preparada para enfrentar.\n\nSão criaturas encontradas naturalmente apenas no vale dos dragões e caçam qualquer outro monstrinho que consigam derrubar com seus poderosos rasantes, utilizando o peso de seus corpos aliado à alta aerodinâmica para desferir um golpe inicial avassalador.\n\nEmbora sejam muito conhecidos pela caça, eles também se alimentam de frutos e de alguns minerais específicos para manter a estrutura cristalina rígida do bico e das penas. Esse material é leve e resistente o suficiente para que possam levantar voo e aterrissar sem se quebrar significativamente.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "157",
    "number": 157,
    "name": "Bursty",
    "subtitle": "Pequeno Forno",
    "gender": "M/F",
    "types": [
      "Aço",
      "Fogo"
    ],
    "stats": {
      "hp": 56,
      "atk": 40,
      "def": 50,
      "spAtk": 54,
      "spDef": 40,
      "spd": 32
    },
    "abilities": [
      "Flash Fire",
      "Magma Armor",
      "Flare Boost"
    ],
    "artwork": "./artworks/157.png",
    "lore": {
      "title": "Pequeno Forno",
      "description": "Os pequenos Bursty são criaturas extremamente resilientes desde o nascimento. Esse processo já começa de maneira desafiadora. Os ovos metálicos são colocados a uma boa distância dos poços de lava pelas mães Fornalha, onde é difícil que outro Fornalha adulto os encontre e os destrua.\n\nQuando a superfície dos ovos fica vermelha, sinalizando que o filhote está prestes a nascer, a mãe empurra a ninhada em direção ao poço de lava para que os filhotes tomem seu primeiro \"banho\" e se livrem do metal dos ovos, que poderia soldar suas juntas. Nem todos os filhotes conseguem retornar à superfície, mas esse é o processo pelo qual os mais saudáveis são selecionados para se tornarem adultos fortes.\n\nDurante essa fase da vida, os Bursty passam o dia fuçando a terra em busca de materiais ricos em ferro e carbono, necessários para expandir suas carapaças e fortalecer o calor interno. Isso torna o aço de seus corpos maleável o suficiente para acompanhar seu crescimento. As mães Fornalha observam atentamente seus filhotes, pois outros Fornalhas ou até os poucos predadores da espécie podem visar suas preciosas crias.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "158",
    "number": 158,
    "name": "Boiller",
    "subtitle": "Réptil do Magma",
    "gender": "M/F",
    "types": [
      "Aço",
      "Fogo"
    ],
    "stats": {
      "hp": 73,
      "atk": 65,
      "def": 70,
      "spAtk": 75,
      "spDef": 66,
      "spd": 55
    },
    "abilities": [
      "Flash Fire",
      "Magma Armor",
      "Flare Boost"
    ],
    "artwork": "./artworks/158.png",
    "lore": {
      "title": "Réptil do Magma",
      "description": "Os Boillers têm a capacidade de submergir na lava por horas e se movem nela com muito mais velocidade do que em terra firme. Quando comem demais ou se esforçam excessivamente, emitem tanto calor que sua carapaça chega a ficar vermelha devido à ação da alta temperatura no metal.\n\nAlguns Boillers acabam se afastando bastante de seu habitat devido às constantes disputas de território com monstros maiores, o que causa problemas para as florestas ao redor. Isso acontece porque, por não serem muito bons em cavar buracos para encontrar minerais na natureza, acabam queimando árvores e consumindo carvão.\n\nHá registros de aparições desses monstrinhos causando grandes queimadas desde a época dos povos originários. Eles acreditavam que os Boillers carregavam a fúria das montanhas consigo quando desciam para as florestas.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "159",
    "number": 159,
    "name": "Fornalha",
    "subtitle": "Rei dos Vulcões",
    "gender": "M/F",
    "types": [
      "Aço",
      "Fogo"
    ],
    "stats": {
      "hp": 90,
      "atk": 80,
      "def": 100,
      "spAtk": 115,
      "spDef": 80,
      "spd": 75
    },
    "abilities": [
      "Flash Fire",
      "Magma Armor",
      "Flare Boost"
    ],
    "artwork": "./artworks/159.png",
    "lore": {
      "title": "Rei dos Vulcões",
      "description": "Poucas são as pessoas que conseguem ver um Fornalha em seu habitat natural. Cavernas profundas e vulcões são de difícil acesso, até mesmo para os rangers mais bem treinados. Por isso, sabe-se pouco sobre a vida desses monstros do magma.\n\nOs Fornalhas são extremamente territorialistas e predatórios, atacando até mesmo filhotes de outros Fornalhas. Nas disputas de território, eles superaquecem seus corpos para distribuir mais força entre os músculos, empurrando uns aos outros até que um Fornalha saia vitorioso. Quando se sentem ameaçados, erguem-se sobre as patas traseiras e liberam grandes labaredas pelos chifres em suas cabeças. Essa intimidação raramente falha.\n\nEstudos indicam que os povos originários da região aprenderam a fabricar ferramentas e armas de metal observando essa espécie de monstrinho.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "160",
    "number": 160,
    "name": "Sharpie",
    "subtitle": "Minério de Dragão",
    "gender": "M/F",
    "types": [
      "Aço",
      "Dragão"
    ],
    "stats": {
      "hp": 50,
      "atk": 50,
      "def": 40,
      "spAtk": 20,
      "spDef": 30,
      "spd": 30
    },
    "abilities": [
      "Light Metal",
      "Iron Barbs",
      "Fullmetal Body"
    ],
    "artwork": "./artworks/160.png",
    "lore": {
      "title": "Minério de Dragão",
      "description": "Há alguns anos, os deslizamentos nas cavernas naturais do leste abriram entradas para uma área completamente desconhecida sob formações rochosas há muito tempo esquecidas. Aos poucos, dessas novas cavernas, uma nova espécie começou a emergir e interagir com o ecossistema local, causando um pequeno caos.\n\nEsta espécie estranha se movimentava de maneira completamente incomum e sua pele metálica reluzia com as cores de um material desconhecido. Foram nomeados como Sharppie por conta da lâmina que carregam ao lado do núcleo e permanecem sendo estudados até hoje.\n\nEspecialistas em monstros do tipo pedra acreditam que esta espécie deriva de alguns tipos de pedra que migraram para esta caverna há centenas de anos e, em contato com este ambiente único e isolado, acabaram se desenvolvendo de maneira completamente incomum.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "161",
    "number": 161,
    "name": "Gallopo",
    "subtitle": "Minério Galopante",
    "gender": "M/F",
    "types": [
      "Aço",
      "Dragão"
    ],
    "stats": {
      "hp": 75,
      "atk": 80,
      "def": 70,
      "spAtk": 46,
      "spDef": 60,
      "spd": 45
    },
    "abilities": [
      "Light Metal",
      "Iron Barbs",
      "Fullmetal Body"
    ],
    "artwork": "./artworks/161.png",
    "lore": {
      "title": "Minério Galopante",
      "description": "Como resquício de seus ancestrais, os Gallopo têm uma forma mais esguia, com pernas alongadas, características de monstros que vivem em áreas espaçosas e precisam de velocidade para escapar dos predadores. Misteriosamente, sua evolução natural em uma caverna não os levaria a adquirir tais características, mas as têm por algum motivo ainda não descoberto.\n\nPelo contato com um mineral magnético muito potente, único em suas cavernas, eles possuem corpos mais pesados e resistentes, capazes de absorver a energia do ambiente e guardar para si. Essas criaturas nunca foram vistas se alimentando de outros monstrinhos, musgo ou cogumelos que crescem na região. Assim, alguns estudiosos assumem que sua pele, em contato com os minerais da caverna, absorve matéria e energia suficientes para sustentar essas criaturas e fazê-las crescer, embora muitos se recusem a acreditar em uma hipótese tão maluca.\n\nNas raras ocasiões em que os Gallopos são vistos batalhando, eles usam o chifre na cabeça para se impor perante os outros e raramente disparam energia pelas gemas em seu corpo. São monstros muito solitários e bastante territorialistas, visto que podem roubar energia uns dos outros quando estão muito próximos.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "162",
    "number": 162,
    "name": "Obsidrome",
    "subtitle": "Aço Negro",
    "gender": "M/F",
    "types": [
      "Aço",
      "Dragão"
    ],
    "stats": {
      "hp": 110,
      "atk": 125,
      "def": 118,
      "spAtk": 70,
      "spDef": 85,
      "spd": 65
    },
    "abilities": [
      "Light Metal",
      "Iron Barbs",
      "Fullmetal Body"
    ],
    "artwork": "./artworks/162.png",
    "lore": {
      "title": "Aço Negro",
      "description": "Conforme crescem, os Gallopo precisam de cada vez menos energia para se manter e, por fim, evoluem para Obsidrome quando atingem a estabilidade plena. Como não dependem tanto da energia das cavernas, esses monstros desenvolvem instintos mais agressivos e dão trabalho aos rangers e pesquisadores que cuidam da área, pois têm o instinto de sair para lutar.\n\nEnquanto os pesquisadores estudam a melhor maneira de lidar com os Obsidrome agressivos, os rangers os capturam e treinam, para que possam ajudar a controlar os outros. Apesar de serem criaturas difíceis de lidar e ainda mais difíceis de entender, os Obsidrome costumam se comportar bem quando extravasam sua energia de sobra durante o dia.\n\nPor isso, é comum ver os rangers montados em suas costas enquanto correm pelos perímetros da reserva, fazendo a patrulha e dando utilidade à energia de seus monstrinhos ao mesmo tempo.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "163",
    "number": 163,
    "name": "Hebbi",
    "subtitle": "Filhote de Dragão",
    "gender": "M/F",
    "types": [
      "Dragão",
      "Venenoso"
    ],
    "stats": {
      "hp": 65,
      "atk": 50,
      "def": 55,
      "spAtk": 62,
      "spDef": 50,
      "spd": 55
    },
    "abilities": [
      "Corrosion",
      "Marvel Scale",
      "Contrary"
    ],
    "artwork": "./artworks/163.png",
    "lore": {
      "title": "Filhote de Dragão",
      "description": "Há aqueles que dizem que os dragões originais foram apagados da existência há muitos anos e que o que temos hoje é apenas um resquício das majestosas criaturas que habitavam este mundo. Recentemente, uma espécie muito rara foi descoberta vivendo no Vale dos Dragões, algo tão impressionante que pode romper com a crença do desaparecimento dos verdadeiros dragões.\n\nHebbi nada mais são do que filhotes e, mesmo assim, possuem o veneno mais poderoso de toda a região, capaz de corroer até mesmo tecidos externos como carapaças rígidas de outros monstros. Eles são pacíficos e muito bons em se esconder de qualquer um que julguem ser uma ameaça. Alimentam-se de frutos e de outros animais pequenos, atacando sorrateiramente na maioria das vezes.\n\nAs informações sobre esta espécie são muito escassas e, até hoje, nunca foi encontrado um ninho deles na natureza. Aparentemente, os filhotes não acompanham os pais em seu desenvolvimento. Equipes de rangers têm se especializado na coleta de informações furtivas para melhor entender esses monstros, mas tem sido um trabalho muito difícil, até mesmo para os pesquisadores mais experientes.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "164",
    "number": 164,
    "name": "Taipan",
    "subtitle": "Dragão Grande Escama",
    "gender": "M/F",
    "types": [
      "Dragão",
      "Venenoso"
    ],
    "stats": {
      "hp": 80,
      "atk": 70,
      "def": 60,
      "spAtk": 72,
      "spDef": 65,
      "spd": 70
    },
    "abilities": [
      "Corrosion",
      "Marvel Scale",
      "Contrary"
    ],
    "artwork": "./artworks/164.png",
    "lore": {
      "title": "Dragão Grande Escama",
      "description": "Os Taipan são caçadores extremamente ardilosos. Com seus corpos esguios, eles conseguem se mover entre as formações rochosas do vale, tendo acesso livre a praticamente toda a área sem serem vistos. Quando se sentem ameaçados, tentam esconder-se deixando apenas o chocalho de sua cauda à mostra, para que consigam dar um bote limpo com a presa distraída.\n\nHá relatos de treinadores que viram serpentes voadoras pela região, mas isso é um engano comum para os desavisados. Quando caçam presas voadoras, esses monstrinhos enrolam seus corpos sobre uma superfície inclinada e subitamente se esticam como uma mola para se aproximar em alta velocidade do alvo.\n\nOs poucos que são mantidos em cativeiro têm o seu poderoso veneno extraído para pesquisas medicinais, algo que vem contribuindo muito para o desenvolvimento de vários medicamentos poderosos e únicos da região.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "165",
    "number": 165,
    "name": "Nadragon",
    "subtitle": "Dragão Real",
    "gender": "M/F",
    "types": [
      "Dragão",
      "Venenoso"
    ],
    "stats": {
      "hp": 100,
      "atk": 94,
      "def": 80,
      "spAtk": 132,
      "spDef": 90,
      "spd": 95
    },
    "abilities": [
      "Corrosion",
      "Marvel Scale",
      "Contrary"
    ],
    "artwork": "./artworks/165.png",
    "lore": {
      "title": "Dragão Real",
      "description": "Estas são as verdadeiras lendas vivas do mundo moderno. Grandes e poderosos, de presença forte e personalidade arredia, os Nadragon não são apenas as criaturas mais difíceis de capturar em toda a região, mas também quase impossíveis de se treinar.\n\nSão orgulhosos demais para aceitar ordens de treinadores, e ganhar sua confiança é uma tarefa árdua demais para muitos.\n\nPor viverem isolados no Vale dos Dragões, adaptaram-se a condições extremas, com pouco alimento, temperaturas severas e monstros poderosos disputando cada canto de seu território.\n\nForam essas condições que forjaram uma das criaturas mais resilientes e imponentes de toda a região, dando-lhes a alcunha de \"Dragões Reais\", \"Soberanos dos Monstros\" e até mesmo \"Lendas Vivas\".",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "166",
    "number": 166,
    "name": "Jeannie",
    "subtitle": "Fada dos Desejos",
    "gender": "M/F",
    "types": [
      "Fada",
      "Psíquico"
    ],
    "stats": {
      "hp": 90,
      "atk": 100,
      "def": 100,
      "spAtk": 155,
      "spDef": 110,
      "spd": 80
    },
    "abilities": [
      "Wish"
    ],
    "artwork": "./artworks/166.png",
    "lore": {
      "title": "Fada dos Desejos",
      "description": "Lendas antigas da região contam histórias de homens comuns que, como por um passe de mágica, se tornaram reis, heróis e comerciantes poderosos no passado. Acredita-se que muitas dessas lendas foram herdadas dos povos originários de Joia e que explicam, de forma fantasiosa, a origem de espécies estranhas, como os Sucata e os Sandy.\n\nO mais interessante dessas histórias tão diversas é que todas convergem para um ponto comum que, de uma forma ou de outra, aparece em todas elas: a existência de uma lâmpada mágica capaz de realizar desejos. Algumas versões dizem que o artefato concede três desejos; outras afirmam que é apenas um. Em algumas delas, conta-se que, dentro da lâmpada, habita Jeannie, uma entidade de boa sorte que abençoa seus portadores com sucesso em tudo o que fazem.\n\nHá registros históricos de exploradores que afirmam ter encontrado essas lâmpadas vivas. Acreditando nas lendas dos nativos, muitos homens gananciosos passaram a caçar as Jeannies e a saquear os templos onde elas viviam, até que não sobrasse mais nenhuma. Até hoje, não se sabe a extensão dos poderes dessas criaturas nem quantas delas existiam na época. O que se sabe é que há evidências concretas de que esses seres existiram, mas hoje são considerados extintos pela academia de pesquisa da fauna de Joia.\n\nAlguns viajantes, pesquisadores e rangers de diferentes lugares afirmam ter visto um ser dourado e cintilante flutuando e se escondendo entre as matas, algo diferente de tudo o que já viram na vida. É como se todos soubessem, de alguma maneira inexplicável, que estiveram em contato com um ser muito especial.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "167",
    "number": 167,
    "name": "Atrox",
    "subtitle": "Devorador de Dragões",
    "gender": "M",
    "types": [
      "Dragão",
      "Venenoso"
    ],
    "stats": {
      "hp": 0,
      "atk": 0,
      "def": 0,
      "spAtk": 0,
      "spDef": 0,
      "spd": 0
    },
    "abilities": [],
    "artwork": "./artworks/167.png",
    "lore": {
      "title": "Devorador de Dragões",
      "description": "Uma criatura nascida e guiada por um forte desejo de ganância e poder, percebendo que era apenas um ser fraco, acabou descobrindo que poderia armazenar mais e mais energia em seu corpo ao consumir outros seres vivos.Sua ganância era tão grande que almejava, a cada dia mais, ser o novo \"Deus\" deste mundo.\n\nMas algo o impedia de conquistar seus objetivos: outros seres mais fortes do que ele naquele momento. Passou anos consumindo mais e mais seres, a ponto de se equiparar aos seus supostos rivais.\n\nEssa antiga criatura viveu nos primórdios da região, onde foi responsável por trazer anos de trevas para todos que ali habitavam. Temida por todos, recebeu a alcunha de prenunciador da calamidade, trazendo apenas guerra e dor a todos os seres daquela época.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  },
  {
    "id": "168",
    "number": 168,
    "name": "Siren",
    "subtitle": "Devorador de Almas",
    "gender": "M",
    "types": [
      "Fantasma",
      "Dragão"
    ],
    "stats": {
      "hp": 0,
      "atk": 0,
      "def": 0,
      "spAtk": 0,
      "spDef": 0,
      "spd": 0
    },
    "abilities": [],
    "artwork": "./artworks/168.png",
    "lore": {
      "title": "Devorador de Almas",
      "description": "Uma criatura nascida e guiada por um forte desejo de ganância e poder, percebendo que era apenas um ser fraco, acabou descobrindo que poderia armazenar mais e mais energia em seu corpo ao consumir outros seres vivos.Sua ganância era tão grande que almejava, a cada dia mais, ser o novo \"Deus\" deste mundo.\n\nMas algo o impedia de conquistar seus objetivos: outros seres mais fortes do que ele naquele momento. Passou anos consumindo mais e mais seres, a ponto de se equiparar aos seus supostos rivais.\n\nEssa antiga criatura viveu nos primórdios da região, onde foi responsável por trazer anos de trevas para todos que ali habitavam. Temida por todos, recebeu a alcunha de prenunciador da calamidade, trazendo apenas guerra e dor a todos os seres daquela época.",
      "curiosities": []
    },
    "habitats": [
      "cidade-fazenda"
    ]
  }
];
