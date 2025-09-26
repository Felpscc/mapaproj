
import { initializeMap, iconesPorTipo } from './mapInitializer.js';
import { adicionarMarcadorAoMapa, setupDynamicMarkerControls, atualizarFiltros } from './markerManager.js';
import { setupTimeControls, avancarTempo, adicionarMensagemChat, inicializarEventos } from './timeAndChat.js';
import { pontosDeInteresseIniciais } from '../data/mapData.js';


const MAP_ID = 'mapa';
const MAP_IMAGE_NAME = 'Mapa_Mundi_1.jpg';
const MAP_BOUNDS = [[-80.5, -150.2], [90.1, 170.8]];
const MAP_INITIAL_CENTER = [0, 0];
const MAP_INITIAL_ZOOM = 2;


document.addEventListener('DOMContentLoaded', () => {
    
    const meuMapa = initializeMap(MAP_ID, MAP_IMAGE_NAME, MAP_BOUNDS, MAP_INITIAL_CENTER, MAP_INITIAL_ZOOM);

    
    inicializarEventos(); 

   
    pontosDeInteresseIniciais.forEach(ponto => {
        adicionarMarcadorAoMapa(ponto);
    });


    setupDynamicMarkerControls();


    setupTimeControls();

    atualizarFiltros();

   
    adicionarMensagemChat("Sistema de mapa carregado com sucesso!");
    avancarTempo(0); 
}); 