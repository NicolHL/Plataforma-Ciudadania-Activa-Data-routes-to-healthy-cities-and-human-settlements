// recurso3.js
// Inicializar mapa Leaflet
const map = L.map('map').setView([-16.5, -68.15], 6);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18,
}).addTo(map);

// Datos simulados de NASA
const nasaData = [
  { lat: -16.45, lng: -68.12, tipo: "Calor superficial (LST)", valor: "34°C" },
  { lat: -17.38, lng: -66.16, tipo: "Concentración de NO₂", valor: "Moderada" },
  { lat: -14.83, lng: -64.90, tipo: "Índice de vegetación NDVI", valor: "0.78" },
];

// Mostrar datos NASA
nasaData.forEach(d => {
  const icon = L.divIcon({ className: 'custom-marker', html: '🛰️' });
  L.marker([d.lat, d.lng], { icon }).addTo(map)
    .bindPopup(`<b>${d.tipo}</b><br>Valor: ${d.valor}<br>Validado por NASA`);
});

// Reportes pendientes
const pendingContainer = document.getElementById('pendingReports');

function mostrarPendientes() {
  const reportes = JSON.parse(localStorage.getItem('reportes') || '[]');
  pendingContainer.innerHTML = '';

  reportes.forEach((r, i) => {
    const div = document.createElement('div');
    div.innerHTML = `
      <strong>${r.nombre || r.author}</strong> (${r.fecha || new Date().toLocaleString()})<br>
      <em>${r.mensaje || r.message}</em><br>
      <button onclick="validar(${i})">✅ Validar y enviar</button>
    `;
    div.style.background = '#e6f4ea';
    div.style.padding = '10px';
    div.style.marginBottom = '8px';
    div.style.borderRadius = '8px';
    pendingContainer.appendChild(div);

    // Marcador en mapa
    L.marker([r.lat || -16.5, r.lng || -68.15])
      .addTo(map)
      .bindPopup(`<strong>${r.author || r.nombre}</strong><br>${r.mensaje || r.message}`);
  });
}

function validar(index) {
  const reportes = JSON.parse(localStorage.getItem('reportes') || '[]');
  const enviado = reportes.splice(index, 1)[0];

  let enviados = JSON.parse(localStorage.getItem('enviados') || '[]');
  enviados.push(enviado);

  localStorage.setItem('enviados', JSON.stringify(enviados));
  localStorage.setItem('reportes', JSON.stringify(reportes));

  alert('✅ Reporte enviado a la Alcaldía');
  mostrarPendientes();
}

// Ejecutar al cargar
mostrarPendientes();

<script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>;
<script src="recurso3.js"></script>;