

// 12. Reemplazar párrafo por div
const p12 = document.getElementById('p12');
if (p12) {
const div = document.createElement('div');
div.textContent = 'Párrafo reemplazado';
p12.replaceWith(div);
}
