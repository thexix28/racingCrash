//FUNCIONES

const mostrarMapa = ()=>
{
    const map = L.map('mapa').setView([10.436779362378417, -66.84193627558709], 16);
    const enlaceMapa = '<a href="http://openstreetmap.org">OpenStreetMap</a>';
    L.tileLayer(
        'http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; ' + enlaceMapa + ' Contributors',
        maxZoom: 18,
        }).addTo(map);
    
    const markers = new L.layerGroup();
    
    const opcionesPopUp = L.popup()
    .setContent("<p>Universidad Nueva Esparta</p>")
    const marker_ES = new L.marker([
        parseFloat(10.437979161685352),
        parseFloat(-66.84188500442332)
    ]).bindPopup(opcionesPopUp);
    
    markers.addLayer(marker_ES);
    markers.addTo(map);
}



document.addEventListener("DOMContentLoaded", mostrarMapa);




