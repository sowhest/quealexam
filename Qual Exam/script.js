const params = new URLSearchParams(window.location.search);
const id = params.get('id') || '1';
const names = {'1':'стул','2':'стол','3':'кп11'};
const name = names[id] || 'стул';

const viewer = document.getElementById('m');
if (viewer) {
    viewer.src = `models/${name}.glb`,
    document.getElementById(`dl`).href = `models/${name}.glb`;
}