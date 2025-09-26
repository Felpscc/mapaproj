// MeuMundoRPG/data/mapData.js

// --- Dados dos Pontos de Interesse (pré-definidos no código) ---
export const pontosDeInteresseIniciais = [
    {
        "id": "festival_lumina", // ID único para cada ponto inicial, útil para referência futura
        "nome": "Festival da Colheita de Lumina",
        "tipo": "Evento",
        "descricao": "Uma celebração anual de fartura e amizade. Há feiras, jogos e torneios de arremesso de tortas.",
        "coordenadas": [-5, 15],
        "setor": "Terra" // Adicionado setor
    },
    {
        "id": "covil_goblins",
        "nome": "Covil dos Goblins da Garra Vermelha",
        "tipo": "Monstro/Perigo",
        "descricao": "Um grupo agressivo de goblins tem atacado caravanas na Estrada Velha. Dizem que um Xamã os lidera.",
        "coordenadas": [20, -30],
        "setor": "Terra"
    },
    {
        "id": "conflito_oeste",
        "nome": "Conflito na Fronteira Oeste",
        "tipo": "Conflito",
        "descricao": "Tensão crescente entre o Reino de Eldoria e as tribos bárbaras da Montanha Cinzenta. Possível batalha iminente.",
        "coordenadas": [35, -10],
        "setor": "Terra"
    },
    {
        "id": "forte_vigilia",
        "nome": "Cidade de Forte Vigília",
        "tipo": "Cidade/Local",
        "descricao": "Uma cidade-fortaleza vital para a defesa do reino. Mercado movimentado e guilda de aventureiros ativa.",
        "coordenadas": [-25, -50],
        "setor": "Terra"
    },
    {
        "id": "ruinas_templo",
        "nome": "Ruínas do Templo Esquecido",
        "tipo": "Local Misterioso",
        "descricao": "Antigo templo de uma divindade desconhecida. Lendas falam de magia poderosa ou uma maldição antiga.",
        "coordenadas": [10, 40],
        "setor": "Terra"
    },
    {
        "id": "necromante",
        "nome": "Necromante Errante",
        "tipo": "Vilão",
        "descricao": "Um necromante recluso foi avistado nas proximidades do Pântano Sombrio, reanimando mortos. Precisa ser detido!",
        "coordenadas": [-40, 20],
        "setor": "Terra"
    },
    {
        "id": "comerciante_viajante",
        "nome": "Comerciante Viajante",
        "tipo": "Local Misterioso",
        "descricao": "Um mercador misterioso com itens raros. Aparece e desaparece sem aviso.",
        "coordenadas": [50, 10],
        "setor": "Terra"
    },
    {
        "id": "gruta_dragao",
        "nome": "Gruta do Dragão",
        "tipo": "Monstro/Perigo",
        "descricao": "Lair de um jovem dragão verde que está aterrorizando a região.",
        "coordenadas": [-70, -80],
        "setor": "Subterrâneo" // Exemplo de setor subterrâneo
    }
];

// --- Eventos Fixos (Ocorrem em dias específicos, podem se repetir em intervalos fixos) ---
export const eventosFixos = [
    {
        nome: "Festival da Colheita",
        diaDeOcorrencia: 15, // Por exemplo, dia 15 do ano
        mensagem: "É o Festival Anual da Colheita! Cidades e vilarejos em festa, com banquetes e jogos.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("O Festival da Colheita alegra o reino!", "event");
        },
        repetir: true,
        intervaloRepeticaoDias: 365, // Repete a cada ano
        setor: "Global" // Adicionado setor
    },
    {
        nome: "Solstício de Inverno",
        diaDeOcorrencia: 90, // Por exemplo, dia 90 do ano
        mensagem: "O Solstício de Inverno traz o dia mais curto e a noite mais longa. Lendas e rituais ancestrais ganham força.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("A longa noite do Solstício de Inverno chegou.", "event");
        },
        repetir: true,
        intervaloRepeticaoDias: 365,
        setor: "Global"
    },
    {
        nome: "Festival da Primavera",
        diaDeOcorrencia: 180, // Por exemplo, dia 180 do ano
        mensagem: "Os dias ficam mais longos e a vida ressurge. É tempo de Festival da Primavera, com danças e rituais de fertilidade.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("Alegria e renovação com o Festival da Primavera!", "event");
        },
        repetir: true,
        intervaloRepeticaoDias: 365,
        setor: "Global"
    },
    {
        nome: "Equinócio de Outono",
        diaDeOcorrencia: 270, // Por exemplo, dia 270 do ano
        mensagem: "As folhas caem e o ar fica mais frio. O Equinócio de Outono marca a preparação para o inverno rigoroso.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("O Equinócio de Outono traz consigo o presságio do inverno.", "event");
        },
        repetir: true,
        intervaloRepeticaoDias: 365,
        setor: "Global"
    },
    {
        nome: "Dia dos Amantes",
        diaDeOcorrencia: 45, // Por exemplo, dia 45 do ano
        mensagem: "O Dia dos Amantes é celebrado com trocas de presentes e declarações de afeto por todo o reino.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("O amor está no ar neste Dia dos Amantes!", "event");
        },
        repetir: true,
        intervaloRepeticaoDias: 365,
        setor: "Global"
    },
    {
        nome: "Festa de Ano Novo",
        diaDeOcorrencia: 365, // Último dia do ano
        mensagem: "Fogos de artifício e grandes festas marcam a virada do ano em todas as grandes cidades.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("Feliz Ano Novo em Eldoria!", "event");
        },
        repetir: true,
        intervaloRepeticaoDias: 365,
        setor: "Global"
    },
    {
        nome: "Tempestade Marinha Sazonal",
        diaDeOcorrencia: 100, // Exemplo de evento fixo mas localizado
        mensagem: "Uma forte tempestade atinge a costa leste. Navegação perigosa!",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("A costa leste está sob forte tempestade!", "event");
            adicionarMarcador({ 
                "id": `tempestade_marinha_${Date.now()}`, 
                "nome": "Tempestade Marinha", 
                "tipo": "Evento", 
                "descricao": "Forte tempestade marítima, perigo para embarcações.", 
                "coordenadas": [10, 80], // Coordenada no mar
                "setor": "Mar" 
            });
        },
        repetir: true,
        intervaloRepeticaoDias: 180, // Repete a cada 6 meses
        setor: "Mar"
    }
];


// --- Eventos Aleatórios (Ocorrem com base em uma chance, podem se repetir aleatoriamente) ---
export const eventosAleatorios = [
    {
        nome: "Caravana Desaparecida",
        mensagem: "Rumores de uma caravana desaparecida na Floresta Sombria. Guardas locais suspeitam de Goblins.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMarcador({
                "id": `caravana_desaparecida_${Date.now()}`, // Gerar ID dinâmico para repetições
                "nome": "Caravana Desaparecida",
                "tipo": "Monstro/Perigo",
                "descricao": "Caravana de mercadores sumiu na estrada. Restos espalhados indicam ataque de criaturas. Ajuda necessária.",
                "coordenadas": [15, -40]
            });
        },
        probabilidade: 0.15, // 15% de chance de ocorrer quando "sorteado"
        repetir: true,
        minDiasAteProximaOcorrencia: 30, // Repete entre 30 e 60 dias
        maxDiasAteProximaOcorrencia: 60,
        setor: "Terra" // Adicionado setor
    },
    {
        nome: "Nuvem Sinistra no Pântano",
        mensagem: "Uma nuvem escura e sinistra paira sobre a região pantanosa. Alguns dizem ter visto vultos e ouvido lamentos.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMarcador({
                "id": `ninho_espectros_${Date.now()}`,
                "nome": "Ninho de Espectros",
                "tipo": "Monstro/Perigo",
                "descricao": "Energias necromânticas emanam do pântano. Espectros e mortos-vivos estão se aglomerando.",
                "coordenadas": [-50, 25]
            });
        },
        probabilidade: 0.1, // 10% de chance
        repetir: false, // Não se repete
        setor: "Terra"
    },
    {
        nome: "Descoberta Mineral",
        mensagem: "Um novo recurso mineral foi descoberto nas Montanhas Uivantes, atraindo mineradores e aventureiros.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("Corrida do ouro nas Montanhas Uivantes!", "event");
            adicionarMarcador({
                "id": `mina_nova_${Date.now()}`,
                "nome": "Mina de Cristal de Éter",
                "tipo": "Cidade/Local",
                "descricao": "Uma nova mina rica em cristais de éter, mas com perigos desconhecidos.",
                "coordenadas": [60, 50],
                "setor": "Terra"
            });
        },
        probabilidade: 0.08, // 8% de chance
        repetir: false,
        setor: "Terra"
    },
    {
        nome: "Praga de Ratos",
        mensagem: "Uma praga de ratos gigantes assola os campos de trigo ao sul da capital, ameaçando a colheita!",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMarcador({
                "id": `praga_ratos_${Date.now()}`,
                "nome": "Praga de Ratos Gigantes",
                "tipo": "Monstro/Perigo",
                "descricao": "Campos infestados por ratos mutantes. Necessário extermínio urgente.",
                "coordenadas": [-35, -10],
                "setor": "Terra"
            });
        },
        probabilidade: 0.12, // 12% de chance
        repetir: true,
        minDiasAteProximaOcorrencia: 90,
        maxDiasAteProximaOcorrencia: 120,
        setor: "Terra"
    },
    {
        nome: "Comerciante Mágico Raro",
        mensagem: "Um comerciante excêntrico, vendendo artefatos mágicos raros, é avistado nas vilas.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("Um mercador com itens exóticos chegou!", "event");
            adicionarMarcador({
                "id": `comerciante_raro_${Date.now()}`,
                "nome": "Comerciante Mágico Errante",
                "tipo": "Local Misterioso",
                "descricao": "Oferece itens mágicos únicos em troca de favores ou grandes somas de ouro.",
                "coordenadas": [10, -10],
                "setor": "Terra"
            });
        },
        probabilidade: 0.05, // 5% de chance
        repetir: true,
        minDiasAteProximaOcorrencia: 45,
        maxDiasAteProximaOcorrencia: 75,
        setor: "Terra"
    },
    {
        nome: "Boato de Criatura Lendária",
        mensagem: "Boatos sobre a aparição de uma criatura lendária e antiga circulam nas tavernas.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("Criatura lendária avistada!", "event");
        },
        probabilidade: 0.03, // 3% de chance (evento mais raro)
        repetir: false,
        setor: "Global" // Este boato pode surgir em qualquer lugar
    },
    {
        nome: "Chamado da Guarda Local",
        mensagem: "Um vilarejo próximo emite um chamado urgente por ajuda contra bandidos que aterrorizam a região.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMarcador({
                "id": `bandidos_vilarejo_${Date.now()}`,
                "nome": "Problema com Bandidos",
                "tipo": "Conflito",
                "descricao": "Vilarejo sendo saqueado por uma gangue de bandidos locais.",
                "coordenadas": [-15, 40],
                "setor": "Terra"
            });
        },
        probabilidade: 0.18, // 18% de chance
        repetir: true,
        minDiasAteProximaOcorrencia: 20,
        maxDiasAteProximaOcorrencia: 40,
        setor: "Terra"
    },
    {
        nome: "Avistamento de Serpente Marinha",
        mensagem: "Marinheiros relatam o avistamento de uma gigantesca serpente marinha nas rotas comerciais do leste!",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("Serpente Marinha avistada! Rotas marítimas em perigo!", "event");
            adicionarMarcador({
                "id": `serpente_marinha_${Date.now()}`,
                "nome": "Serpente Marinha",
                "tipo": "Monstro/Perigo",
                "descricao": "Uma criatura colossal ameaça a navegação. Seu rastro de destruição é visível.",
                "coordenadas": [20, 70], // Coordenadas no mar
                "setor": "Mar"
            });
        },
        probabilidade: 0.07, // 7% de chance
        repetir: false,
        setor: "Mar"
    },
    {
        nome: "Ruínas Subterrâneas Descobertas",
        mensagem: "Um grupo de mineradores encontra a entrada para ruínas antigas e misteriosas abaixo da superfície.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("Antigas ruínas subterrâneas descobertas!", "event");
            adicionarMarcador({
                "id": `ruinas_sub_descobertas_${Date.now()}`,
                "nome": "Ruínas Subterrâneas",
                "tipo": "Local Misterioso",
                "descricao": "Labirintos escuros e perigosos, com sussurros de uma magia esquecida.",
                "coordenadas": [-60, 0], // Coordenadas no subsolo (exemplo)
                "setor": "Subterrâneo"
            });
        },
        probabilidade: 0.04, // 4% de chance
        repetir: false,
        setor: "Subterrâneo"
    },
    {
        nome: "Ventos Uivantes",
        mensagem: "Ventos estranhos e uivantes sopram das Montanhas Sombrias, trazendo uma sensação de pavor.",
        acao: (adicionarMarcador, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat) => {
            adicionarMensagemChat("Ventos estranhos vindos das montanhas!", "event");
            // Pode não adicionar marcador, apenas efeito narrativo
        },
        probabilidade: 0.09, // 9% de chance
        repetir: true,
        minDiasAteProximaOcorrencia: 25,
        maxDiasAteProximaOcorrencia: 50,
        setor: "Ar" // Evento relacionado ao ar/atmosfera
    }
];

export const CHANCE_DE_TENTAR_EVENTO_ALEATORIO_POR_DIA = 0.5;