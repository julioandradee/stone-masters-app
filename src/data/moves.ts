import { MonsterMove } from '../types';

export const MONSTER_MOVES: Record<string, MonsterMove[]> = {
  "100": [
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
  ],
  "101": [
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
  ],
  "102": [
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
  ],
  "103": [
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
  ],
  "104": [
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
  ],
  "106": [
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
  ],
  "107": [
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
  ],
  "108": [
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
  ],
  "109": [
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
  ],
  "110": [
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
  ],
  "111": [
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
  ],
  "112": [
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
  ],
  "113": [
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
  ],
  "114": [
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
  ],
  "115": [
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
  ],
  "116": [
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
  ],
  "117": [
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
  ],
  "118": [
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
  ],
  "119": [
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
  ],
  "120": [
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
  ],
  "121": [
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
  ],
  "122": [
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
  ],
  "123": [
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
  ],
  "124": [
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
  ],
  "125": [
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
  ],
  "126": [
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
  ],
  "127": [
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
  ],
  "128": [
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
  ],
  "129": [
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
  ],
  "130": [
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
  ],
  "131": [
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
  ],
  "132": [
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
  ],
  "133": [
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
  ],
  "134": [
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
  ],
  "135": [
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
  ],
  "136": [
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
  ],
  "137": [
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
  ],
  "138": [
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
  ],
  "139": [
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
  ],
  "140": [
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
  ],
  "141": [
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
  ],
  "142": [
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
  ],
  "143": [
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
  ],
  "144": [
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
  ],
  "145": [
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
  ],
  "146": [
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
  ],
  "147": [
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
  ],
  "148": [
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
  ],
  "149": [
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
  ],
  "150": [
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
  ],
  "151": [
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
  ],
  "152": [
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
  ],
  "153": [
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
  ],
  "154": [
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
  ],
  "155": [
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
  ],
  "156": [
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
  ],
  "158": [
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
  ],
  "159": [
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
  ],
  "160": [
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
  ],
  "161": [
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
  ],
  "162": [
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
  ],
  "163": [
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
  ],
  "164": [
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
  ],
  "001": [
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
  ],
  "002": [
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
  ],
  "003": [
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
  ],
  "004": [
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
  ],
  "005": [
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
  ],
  "006": [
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
  ],
  "007": [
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
  ],
  "008": [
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
  ],
  "009": [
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
  ],
  "010": [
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
  ],
  "011": [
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
  ],
  "012": [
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
  ],
  "013": [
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
  ],
  "014": [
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
  ],
  "015": [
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
  ],
  "016": [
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
  ],
  "017": [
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
  ],
  "018": [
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
  ],
  "019": [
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
  ],
  "020": [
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
  ],
  "021": [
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
  ],
  "022": [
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
  ],
  "023": [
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
  ],
  "024": [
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
  ],
  "025": [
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
  ],
  "026": [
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
  ],
  "027": [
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
  ],
  "028": [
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
  ],
  "028f": [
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
  ],
  "029": [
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
  ],
  "030": [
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
  ],
  "031": [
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
  ],
  "031f": [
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
  ],
  "032": [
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
  ],
  "033": [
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
  ],
  "034": [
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
  ],
  "035": [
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
  ],
  "036A": [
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
  ],
  "036B": [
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
  ],
  "037": [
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
  ],
  "038": [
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
  ],
  "039": [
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
  ],
  "040": [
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
  ],
  "041": [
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
  ],
  "042": [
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
  ],
  "043": [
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
  ],
  "044": [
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
  ],
  "045": [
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
  ],
  "046": [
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
  ],
  "047": [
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
  ],
  "048": [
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
  ],
  "049": [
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
  ],
  "050": [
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
  ],
  "051": [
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
  ],
  "052": [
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
  ],
  "053": [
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
  ],
  "054": [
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
  ],
  "055": [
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
  ],
  "056": [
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
  ],
  "057": [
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
  ],
  "058": [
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
  ],
  "059": [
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
  ],
  "060": [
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
  ],
  "061": [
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
  ],
  "062": [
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
  ],
  "063": [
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
  ],
  "064": [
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
  ],
  "065": [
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
  ],
  "066": [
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
  ],
  "067": [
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
  ],
  "068": [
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
  ],
  "069": [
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
  ],
  "070F": [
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
  ],
  "070M": [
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
  ],
  "071F": [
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
  ],
  "071M": [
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
  ],
  "072": [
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
  ],
  "073": [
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
  ],
  "074": [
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
  ],
  "075": [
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
  ],
  "076": [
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
  ],
  "077": [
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
  ],
  "078": [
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
  ],
  "079": [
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
  ],
  "080": [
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
  ],
  "081": [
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
  ],
  "082": [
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
  ],
  "083": [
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
  ],
  "084": [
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
  ],
  "085": [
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
  ],
  "086": [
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
  ],
  "087": [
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
  ],
  "088": [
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
  ],
  "089": [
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
  ],
  "090": [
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
  ],
  "091": [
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
  ],
  "092": [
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
  ],
  "093": [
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
  ],
  "094": [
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
  ],
  "095": [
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
  ],
  "096": [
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
  ],
  "097": [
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
  ],
  "098F": [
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
  ],
  "098M": [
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
  ],
  "099": [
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
  ],
  "105A": [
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
  ],
  "105B": [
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
  ],
  "105C": [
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
  ],
  "105D": [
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
  ],
  "164OF": [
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
};

export const getMonsterMoves = (monsterId: string): MonsterMove[] => {
  return MONSTER_MOVES[monsterId] || [
    {
      name: 'Investida Telúrica',
      type: 'Terra',
      category: 'Físico',
      power: 45,
      accuracy: 100,
      pp: 30,
      description: 'Um golpe corporal direto e firme contra o oponente.',
    },
    {
      name: 'Brisa Protetora',
      type: 'Fada',
      category: 'Suporte',
      accuracy: 100,
      pp: 20,
      description: 'Uma brisa sutil que revigora e protege o usuário.',
    },
    {
      name: 'Golpe Veloz',
      type: 'Lutador',
      category: 'Físico',
      power: 50,
      accuracy: 100,
      pp: 25,
      description: 'Ataque veloz com os punhos ou garras.',
    },
    {
      name: 'Centelha Elemental',
      type: 'Elétrico',
      category: 'Especial',
      power: 50,
      accuracy: 100,
      pp: 20,
      description: 'Dispara uma descarga de energia condensada.',
    },
  ];
};
