

import { adicionarMarcadorAoMapa, removerMarcador, buscarMarcadorPorId, getMarcadoresAtivosPorTipo, atualizarFiltros } from './markerManager.js';

import { pontosDeInteresseIniciais, eventosFixos, eventosAleatorios, CHANCE_DE_TENTAR_EVENTO_ALEATORIO_POR_DIA } from '../data/mapData.js'; 

import { getMapInstance } from './mapInitializer.js';

let diaAtual = 1; 
const chatMessagesDiv = document.getElementById('chat-messages'); 
const displayDiaAtualSpan = document.getElementById('displayDiaAtual'); 


let eventosFixosAtivos = [];
let eventosAleatoriosAtivos = [];


function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


export function inicializarEventos() {

    eventosFixosAtivos = eventosFixos.map(eventoOriginal => {
        const eventoCopia = { ...eventoOriginal, ocorreu: false };
        if (typeof eventoCopia.diaDeOcorrencia === 'number') {
            eventoCopia.diaAlvo = eventoCopia.diaDeOcorrencia;
        } else {
            console.warn(`Evento fixo "${eventoCopia.nome}" não tem 'diaDeOcorrencia' e não será agendado.`);
            eventoCopia.diaAlvo = Infinity; 
        }
        return eventoCopia;
    });
    eventosFixosAtivos.sort((a, b) => a.diaAlvo - b.diaAlvo);


    eventosAleatoriosAtivos = eventosAleatorios.map(eventoOriginal => {
        const eventoCopia = { ...eventoOriginal, ocorreu: false }; 
        return eventoCopia;
    });
}


export function adicionarMensagemChat(mensagem, tipo = "normal") {
    const p = document.createElement('p');
    const spanTime = document.createElement('span');
    spanTime.classList.add('chat-message-time');
    spanTime.textContent = `[Dia ${diaAtual}] `;
    p.appendChild(spanTime);

    const spanMessage = document.createElement('span');
    spanMessage.textContent = mensagem;
    if (tipo === "event") {
        spanMessage.classList.add('chat-message-event');
    }
    p.appendChild(spanMessage);
    
    if (chatMessagesDiv) {
        chatMessagesDiv.appendChild(p);
        chatMessagesDiv.scrollTop = chatMessagesDiv.scrollHeight;
    } else {
        console.error("Elemento 'chat-messages' não encontrado! Verifique o HTML.");
    }
}


function atualizarDisplayDia() {
    if (displayDiaAtualSpan) {
        displayDiaAtualSpan.textContent = diaAtual;
    } else {
        console.error("Elemento 'displayDiaAtualSpan' não encontrado! Verifique o HTML.");
    }
}


function verificarEventos() {

    const eventosFixosParaDisparar = eventosFixosAtivos.filter(e => e.diaAlvo <= diaAtual && !e.ocorreu);
    
    eventosFixosParaDisparar.forEach(evento => {
        adicionarMensagemChat(evento.mensagem, "event");
        evento.acao(adicionarMarcadorAoMapa, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat); 
        
        if (evento.repetir) {

            if (typeof evento.intervaloRepeticaoDias === 'number' && evento.intervaloRepeticaoDias > 0) {
                const proximoDiaAlvo = diaAtual + evento.intervaloRepeticaoDias;
                evento.diaAlvo = proximoDiaAlvo;
                evento.ocorreu = false; 
                adicionarMensagemChat(`O evento fixo "${evento.nome}" reagendado para o Dia ${proximoDiaAlvo}.`, "normal");
            } else {
                console.warn(`Evento fixo repetitivo "${evento.nome}" não tem 'intervaloRepeticaoDias' válido e não será reagendado.`);
                evento.ocorreu = true;
            }
        } else {
            evento.ocorreu = true; 
        }
    });


    eventosFixosAtivos.sort((a, b) => a.diaAlvo - b.diaAlvo);



    if (Math.random() < CHANCE_DE_TENTAR_EVENTO_ALEATORIO_POR_DIA) { 
        const eventosDisponiveis = eventosAleatoriosAtivos.filter(e => !e.ocorreu || e.repetir);
        
        if (eventosDisponiveis.length > 0) {

            const eventosQuePodemOcorrer = eventosDisponiveis.filter(e => {

                if (e.repetir && typeof e.diaAlvo === 'number' && e.diaAlvo > diaAtual) {
                    return false; 
                }
                return Math.random() < (e.probabilidade || 0.1); 
            });

            if (eventosQuePodemOcorrer.length > 0) {

                const eventoAleatorioEscolhido = eventosQuePodemOcorrer[getRandomInt(0, eventosQuePodemOcorrer.length - 1)];
                
                adicionarMensagemChat(eventoAleatorioEscolhido.mensagem, "event");
                eventoAleatorioEscolhido.acao(adicionarMarcadorAoMapa, removerMarcador, buscarMarcadorPorId, adicionarMensagemChat);


                if (eventoAleatorioEscolhido.repetir) {
                    if (typeof eventoAleatorioEscolhido.minDiasAteProximaOcorrencia === 'number' && typeof eventoAleatorioEscolhido.maxDiasAteProximaOcorrencia === 'number') {
                        const proximoDiaAlvo = diaAtual + getRandomInt(eventoAleatorioEscolhido.minDiasAteProximaOcorrencia, eventoAleatorioEscolhido.maxDiasAteProximaOcorrencia);
                        eventoAleatorioEscolhido.diaAlvo = proximoDiaAlvo;
                        eventoAleatorioEscolhido.ocorreu = false;
                        adicionarMensagemChat(`O evento aleatório "${eventoAleatorioEscolhido.nome}" reagendado para ocorrer a partir do Dia ${proximoDiaAlvo}.`, "normal");
                    } else {
                        console.warn(`Evento aleatório repetitivo "${eventoAleatorioEscolhido.nome}" não tem intervalos de repetição válidos e não será reagendado.`);
                        eventoAleatorioEscolhido.ocorreu = true;
                    }
                } else {
                    eventoAleatorioEscolhido.ocorreu = true; 
                }
            }
        }
    }
}


export function avancarTempo(dias) {
    const diaAnterior = diaAtual;
    diaAtual += dias;
    atualizarDisplayDia();
    

    if (diaAtual > diaAnterior) {
        verificarEventos();
    }
}


export function setupTimeControls() {
    document.getElementById('avancarDiaBtn').addEventListener('click', () => avancarTempo(1));
    document.getElementById('avancarSemanaBtn').addEventListener('click', () => avancarTempo(7));
    document.getElementById('avancarMesBtn').addEventListener('click', () => avancarTempo(30));

    document.getElementById('reiniciarTempoBtn').addEventListener('click', () => {
        if (confirm("Tem certeza que deseja reiniciar o tempo? Isso removerá todos os marcadores dinâmicos do mapa.")) {
            const meuMapa = getMapInstance();
            if (!meuMapa) return;

            diaAtual = 1;
            atualizarDisplayDia();
            if (chatMessagesDiv) chatMessagesDiv.innerHTML = '';
            adicionarMensagemChat("O tempo foi reiniciado no Dia 1.", "event");
            

            const allCurrentMarkers = [];
            for (const type in getMarcadoresAtivosPorTipo()) { 
                allCurrentMarkers.push(...getMarcadoresAtivosPorTipo()[type]);
            }
            allCurrentMarkers.forEach(marcador => {
                meuMapa.removeLayer(marcador);
            });

            for (const tipo in getMarcadoresAtivosPorTipo()) {
                delete getMarcadoresAtivosPorTipo()[tipo];
            }

            getHistoricoMarcadoresAdicionados().length = 0; 
            

            inicializarEventos();

       
            pontosDeInteresseIniciais.forEach(ponto => {
                adicionarMarcadorAoMapa(ponto);
            });
            atualizarFiltros();
            verificarEventos();
        }
    });


    atualizarDisplayDia();
    adicionarMensagemChat("Bem-vindos às Crônicas de Eldoria! Que suas jornadas sejam épicas.");
    adicionarMensagemChat("O dia 1 marca o início da sua aventura.", "event");
}