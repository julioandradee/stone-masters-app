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
    "artwork": "./artworks/028-A.png",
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
        "label": "Macho",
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
        "label": "Fêmea",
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
  }
];
