  // 20. Crear ul con li y span interno
  const ul20 = document.createElement('ul');
  for (let i = 0; i < 4; i++) {
    const li = document.createElement('li');
    const sp = document.createElement('span');
    sp.textContent = 'Nivel interno';
    li.appendChild(sp);
    ul20.appendChild(li);
  }
  document.getElementById('dest20').appendChild(ul20);
