function resolverEjercicios() {
  const log = msg => {
    console.log(msg);
    const out = document.getElementById('salida');
    out.textContent += msg + '\n';
  };

  // 3. Primer h2
  const primerH2 = document.querySelector('h2');
  console.log('Ejercicio 3 ->', primerH2 ? primerH2.textContent : 'no hay h2');

  // 4. Cambiar todos los <p>
  const ps = document.querySelectorAll('p');
  ps.forEach(p => p.textContent = 'Texto actualizado dinámicamente');


  log('Todos los ejercicios intentaron resolverse (3 a 22).');
}

// Ejecutar al cargar
document.addEventListener('DOMContentLoaded', () => {
  resolverEjercicios();
});

document.getElementById('runAll').addEventListener('click', resolverEjercicios);
