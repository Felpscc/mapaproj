

import { iconesPorTipo, getMapInstance } from './mapInitializer.js';

let marcadoresAtivosPorTipo = {}; 
let marcadoresAtivosPorSetor = {}; 

const historicoMarcadoresAdicionados = []; 

export const getMarcadoresAtivosPorTipo = () => marcadoresAtivosPorTipo;
export const getHistoricoMarcadoresAdicionados = () => historicoMarcadoresAdicionados;
export const getMarcadoresNoMapa = () => marcadoresAtivosPorTipo

// --- Função para Adicionar um Marcador ao Mapa ---
export function adicionarMarcadorAoMapa(ponto, idGerado = null) {
    const meuMapa = getMapInstance(); 
    if (!meuMapa) {
        console.error("Erro: Mapa não inicializado ao tentar adicionar marcador!");
        return null;
    }

    const id = ponto.id || idGerado || `dinamico_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

    const iconeParaUsar = iconesPorTipo[ponto.tipo] || L.Marker.prototype.options.icon;

    const marcador = L.marker(ponto.coordenadas, { 
        icon: iconeParaUsar,
        draggable: true,
        id: id 
    }).addTo(meuMapa);

    const conteudoPopup = `
        <strong style="color:#a3be8c;">${ponto.nome}</strong><br>
        <em style="color:#b48ead;">Tipo: ${ponto.tipo}</em><br>
        <em style="color:#81a1c1;">Setor: ${ponto.setor || 'N/A'}</em><br>
        ${ponto.descricao}<br>
        <button class="remover-marcador-btn" data-marker-id="${id}">Remover Marcador</button>
    `;
    
    marcador.bindPopup(conteudoPopup);

    marcador.on('dragend', function(event) {
        const marcadorArrastado = event.target;
        let novaPosicao = marcadorArrastado.getLatLng();

        const imageOverlayLayer = meuMapa.eachLayer(function(layer) {
            if (layer instanceof L.ImageOverlay) {
                return layer;
            }
        });
        const boundsLayer = imageOverlayLayer ? imageOverlayLayer.getBounds() : meuMapa.getBounds();
        
        const latMin = boundsLayer.getSouth();
        const latMax = boundsLayer.getNorth();
        const lngMin = boundsLayer.getWest();
        const lngMax = boundsLayer.getEast();

        let lat = Math.max(latMin, Math.min(latMax, novaPosicao.lat));
        let lng = Math.max(lngMin, Math.min(lngMax, novaPosicao.lng));
        
        if (lat !== novaPosicao.lat || lng !== novaPosicao.lng) {
            marcadorArrastado.setLatLng([lat, lng]);
            novaPosicao = L.latLng(lat, lng);
            console.log(`Marcador "${ponto.nome}" (ID: ${marcador.options.id}) ajustado e arrastado para: [Lat: ${novaPosicao.lat.toFixed(3)}, Lng: ${novaPosicao.lng.toFixed(3)}]`);
        } else {
            console.log(`Marcador "${ponto.nome}" (ID: ${marcador.options.id}) arrastado para: [Lat: ${novaPosicao.lat.toFixed(3)}, Lng: ${novaPosicao.lng.toFixed(3)}]`);
        }
    });


    if (!marcadoresAtivosPorTipo[ponto.tipo]) {
        marcadoresAtivosPorTipo[ponto.tipo] = [];
    }
    marcadoresAtivosPorTipo[ponto.tipo].push(marcador);


    const setor = ponto.setor || 'N/A'; 
    if (!marcadoresAtivosPorSetor[setor]) {
        marcadoresAtivosPorSetor[setor] = [];
    }
    marcadoresAtivosPorSetor[setor].push(marcador);


    historicoMarcadoresAdicionados.push({
        marcador: marcador, 
        tipo: ponto.tipo,   
        setor: setor        
    });

    marcador.on('popupopen', function() {
        const btn = document.querySelector(`.remover-marcador-btn[data-marker-id="${id}"]`);
        if (btn) {
            btn.onclick = () => {
                removerMarcador(marcador);
            };
        }
    });

    return marcador;
}


export function removerMarcador(marcadorParaRemover) {
    const meuMapa = getMapInstance();
    if (!meuMapa) {
        console.error("Erro: Mapa não inicializado ao tentar remover marcador!");
        return;
    }

    meuMapa.removeLayer(marcadorParaRemover);


    for (const tipo in marcadoresAtivosPorTipo) {
        marcadoresAtivosPorTipo[tipo] = marcadoresAtivosPorTipo[tipo].filter(m => m !== marcadorParaRemover);
    }


    for (const setor in marcadoresAtivosPorSetor) {
        marcadoresAtivosPorSetor[setor] = marcadoresAtivosPorSetor[setor].filter(m => m !== marcadorParaRemover);
    }


    const indexNoHistorico = historicoMarcadoresAdicionados.findIndex(item => item.marcador === marcadorParaRemover);
    if (indexNoHistorico > -1) {
        historicoMarcadoresAdicionados.splice(indexNoHistorico, 1);
    }
    
    atualizarFiltros(); 
}


export function buscarMarcadorPorId(id) {
    const foundItem = historicoMarcadoresAdicionados.find(item => item.marcador.options.id === id);
    return foundItem ? foundItem.marcador : null;
}


export function atualizarFiltros() {
    const meuMapa = getMapInstance();
    if (!meuMapa) {
        console.error("Erro: Mapa não inicializado ao tentar atualizar filtros!");
        return;
    }


    const filtrosTipo = {};
    document.querySelectorAll('.controles-mapa input[type="checkbox"]').forEach(checkbox => {
        filtrosTipo[checkbox.value] = checkbox.checked;
    });


    const filtrosSetor = {};
    document.querySelectorAll('.filter-section input[type="checkbox"]').forEach(checkbox => {
        filtrosSetor[checkbox.value] = checkbox.checked;
    });


    historicoMarcadoresAdicionados.forEach(item => {
        if (meuMapa.hasLayer(item.marcador)) {
            meuMapa.removeLayer(item.marcador);
        }
    });


    historicoMarcadoresAdicionados.forEach(item => {
        const tipoPermitido = filtrosTipo[item.tipo] || false;
        const setorPermitido = filtrosSetor[item.setor] || false; 

        if (tipoPermitido && setorPermitido) {
            item.marcador.addTo(meuMapa);
        }
    });
}


export function setupDynamicMarkerControls() {

    document.getElementById('adicionarMarcadorBtn').addEventListener('click', function() {
        const lat = parseFloat(document.getElementById('novaLat').value);
        const lng = parseFloat(document.getElementById('novaLng').value);
        const nome = document.getElementById('novoNome').value.trim();
        const tipo = document.getElementById('novoTipo').value;
        const setor = document.getElementById('novoSetor').value; 

        if (isNaN(lat) || isNaN(lng) || nome === '') {
            alert("Por favor, preencha Latitude, Longitude e Nome corretamente para o novo marcador.");
            return;
        }

        const novoPonto = {
            "nome": nome,
            "tipo": tipo,
            "descricao": "Marcador adicionado dinamicamente. Clique para editar ou remover.",
            "coordenadas": [lat, lng],
            "setor": setor 
        };

        adicionarMarcadorAoMapa(novoPonto);
        document.getElementById('novaLat').value = '';
        document.getElementById('novaLng').value = '';
        document.getElementById('novoNome').value = '';
        document.getElementById('novoTipo').value = 'Evento';
        document.getElementById('novoSetor').value = 'Terra'; 
        atualizarFiltros(); 
    });


    document.getElementById('removerUltimoBtn').addEventListener('click', function() {
        if (historicoMarcadoresAdicionados.length > 0) {
            const ultimoMarcador = historicoMarcadoresAdicionados[historicoMarcadoresAdicionados.length - 1].marcador; 
            removerMarcador(ultimoMarcador); 
        } else {
            alert("Não há marcadores adicionados dinamicamente para remover.");
        }
    });


    document.querySelectorAll('.controles-mapa input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', atualizarFiltros);
    });

   
    document.querySelectorAll('.filter-section input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', atualizarFiltros);
    });
}