  // 21. Crear 3 p y borrar el segundo
  const cont21 = document.getElementById('contenedor21');
  if (cont21) {
    for (let i = 1; i <= 3; i++) {
      const px = document.createElement('p');
      px.textContent = 'Párrafo ' + i;
      cont21.appendChild(px);
    }
    const segundo = cont21.querySelectorAll('p')[1];
    if (segundo) segundo.remove();
  }
