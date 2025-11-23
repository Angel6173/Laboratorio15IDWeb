
  // 19. Contar cuantos div hay
  const divs = document.querySelectorAll('div');
  const pRes19 = document.createElement('p');
  pRes19.textContent = 'Número de <div> en el documento: ' + divs.length;
  document.getElementById('resultado19').appendChild(pRes19);
