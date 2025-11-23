  // 17. Reordenar p alfabéticamente dentro del contenedor
  const cont17 = document.getElementById('contenedor17');
  if (cont17) {
    const arr = Array.from(cont17.querySelectorAll('p'));
    arr.sort((a, b) => a.textContent.localeCompare(b.textContent));
    arr.forEach(p => cont17.appendChild(p));
  }
