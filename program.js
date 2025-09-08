var map = L.map('map').setView([4.614203423275542, -74.14992845100168], 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
var marker = L.marker([4.614203423275542, -74.14992845100168]).addTo(map);