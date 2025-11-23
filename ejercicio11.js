
// 11. Crear ul con 5 li e insertarlo en section destino11
  const ul11 = document.createElement('ul');
  for (let i = 1; i <= 5; i++) {
    const li = document.createElement('li');
    li.textContent = 'Elemento ' + i;
    ul11.appendChild(li);
    document.getElementById('destino11').appendChild(ul11);
  }