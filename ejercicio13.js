
  // 13. Seleccionar el último p y eliminarlo
  const todosP = document.querySelectorAll('p');
  if (todosP.length) {
    const ultimo = todosP[todosP.length - 1];
    ultimo.remove();
  }
