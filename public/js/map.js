// Initialize the map
var map = new maplibregl.Map({
    container: 'map',
    style: 'https://tiles.stadiamaps.com/styles/outdoors.json', // High-quality OSM street map
    center: [coordinates[1], coordinates[0]], 
    zoom: 8
});

// Add zoom and rotation controls
map.addControl(new maplibregl.NavigationControl());

console.log(coordinates);
var marker = new maplibregl.Marker({ color: "red" }) // Red marker
    .setLngLat([coordinates[1], coordinates[0]]) // Longitude, Latitude
    .setPopup(new maplibregl.Popup().setHTML(`<b>${title}</b><br>Location: ${coordinates[1]}, ${coordinates[0]}`)) // Popup on click
    .addTo(map);
