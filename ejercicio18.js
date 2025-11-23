
  // 18. Agregar data-index a sections directas del body
  const secciones = document.querySelectorAll('body > section');
  secciones.forEach((s, i) => s.setAttribute('data-index', i + 1));