
  // 10. Crear h3 y colocarlo antes del primer p existente
  const primerP = document.querySelector('p');
  const h3 = document.createElement('h3');
  h3.textContent = 'Nuevo H3 insertado';
  if (primerP) primerP.parentNode.insertBefore(h3, primerP);
