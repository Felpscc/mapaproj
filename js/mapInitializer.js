
let meuMapa; 

export function initializeMap(mapId, mapImageName, mapBounds, initialCenter, initialZoom) {
    meuMapa = L.map(mapId).setView(initialCenter, initialZoom);
    L.imageOverlay(mapImageName, mapBounds).addTo(meuMapa);
    meuMapa.scrollWheelZoom.disable();

    meuMapa.on('click', function(e) {
        console.log("COORDENADAS (Lat, Lng): [" + e.latlng.lat.toFixed(3) + ", " + e.latlng.lng.toFixed(3) + "]");
        document.getElementById('novaLat').value = e.latlng.lat.toFixed(3);
        document.getElementById('novaLng').value = e.latlng.lng.toFixed(3);
    });

    return meuMapa;
}


export const IconeCidade = L.icon({ iconUrl: 'icones/cidade.png', iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -36] });
export const IconeMonstro = L.icon({ iconUrl: 'icones/monstro.png', iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -36] });
export const IconeEvento = L.icon({ iconUrl: 'icones/evento.png', iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -36] });
export const IconeConflito = L.icon({ iconUrl: 'icones/conflito.png', iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -36] });
export const IconeLocalMisterioso = L.icon({ iconUrl: 'icones/misterio.png', iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -36] });
export const IconeVilao = L.icon({ iconUrl: 'icones/vilao.png', iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -36] });


export const iconesPorTipo = {
    "Evento": IconeEvento,
    "Monstro/Perigo": IconeMonstro,
    "Conflito": IconeConflito,
    "Cidade/Local": IconeCidade,
    "Local Misterioso": IconeLocalMisterioso,
    "Vilão": IconeVilao
};

export const getMapInstance = () => meuMapa;