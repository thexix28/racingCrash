 /*class UI {
    constructor() {

      // Iniciar el mapa
      this.mapa = this.inicializarMapa();
    }
  
    inicializarMapa() {
      // Inicializar y obtener la propiedad del mapa
      const map_CP = L.map("mapa").setView([19.390519, -99.3739778], 6);
      const enlaceMapa_CP = '<a href="http://openstreetmap.org">OpenStreetMap</a>';
      L.tileLayer("http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; " + enlaceMapa_CP + " Contributors",
        maxZoom: 18,
      }).addTo(map_CP);
      return map_CP;
    }
}*/