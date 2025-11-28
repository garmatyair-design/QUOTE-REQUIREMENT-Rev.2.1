document.getElementById("agregarTarima").addEventListener("click", agregarTarima);

let contadorTarimas = 0;
function agregarTarima() {
  if (contadorTarimas >= 20) return;
  contadorTarimas++;
  const cont = document.getElementById("contenedorTarimas");

  const div = document.createElement("div");
  div.className = "tarima-item";
  div.innerHTML = `
      <h4>Tarima ${contadorTarimas}</h4>
      <input type="text" placeholder="Dimensiones" class="tarima-dim" />
      <input type="file" accept="image/*" class="tarima-img" />
  `;
  cont.appendChild(div);
}

// GPS
const btnGPS = document.getElementById("btnGPS");
btnGPS.onclick = () => {
  navigator.geolocation.getCurrentPosition((pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;
    document.getElementById("ubicacionManual").value = `Lat:${lat}, Lon:${lon}`;
  });
};

// MAPA
let mapaVisible = false;
const btnMapa = document.getElementById("btnMapa");
const divMapa = document.getElementById("mapa");
let map;

btnMapa.onclick = () => {
  mapaVisible = !mapaVisible;
  divMapa.style.display = mapaVisible ? "block" : "none";
  if (mapaVisible && !map) inicializarMapa();
};

function inicializarMapa() {
  map = new google.maps.Map(divMapa, {
    center: { lat: 20.67, lng: -103.35 },
    zoom: 12,
  });

  new google.maps.places.Autocomplete(document.getElementById("ubicacionManual"));
}
