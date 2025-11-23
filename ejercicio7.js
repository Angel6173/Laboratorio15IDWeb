
// 7. Seleccionar ul por id y mostrar texto de cada li
const lista7 = document.getElementById('lista7');
if (lista7) {
let texto = '';
for (const li of lista7.children) {
    texto += li.textContent + '\n';
}
document.getElementById('salida7').textContent = texto;
console.log('Ejercicio 7 ->\n' + texto);
}
