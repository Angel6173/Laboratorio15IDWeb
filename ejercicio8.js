  // 8. Cambiar color fondo de cada div
  const colores = ['#ffdede', '#deffd8', '#dee8ff', '#fff3cc', '#e8def5'];
  document.querySelectorAll('div.caja, #contenido > div, section > div').forEach((d, i) => {
    d.style.backgroundColor = colores[i % colores.length];
    d.style.padding = '6px';
  });
