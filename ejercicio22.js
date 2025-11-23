
  // 22. Crear h2, p y ul y eliminar h2 original
  const sec22 = document.getElementById('sec22');
  if (sec22) {
    const h2nuevo = document.createElement('h2');
    h2nuevo.textContent = 'Título nuevo';
    const p22 = document.createElement('p');
    p22.textContent = 'Descripción generada';
    const ul22 = document.createElement('ul');

    ['Ítem 1', 'Ítem 2', 'Ítem 3'].forEach(t => {
      const li = document.createElement('li');
      li.textContent = t;
      ul22.appendChild(li);
    });

    sec22.appendChild(h2nuevo);
    sec22.appendChild(p22);
    sec22.appendChild(ul22);

    const h2orig = document.getElementById('h2orig');
    if (h2orig) h2orig.remove();
  }
