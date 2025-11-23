
  // 16. Mover último li al principio del ul
  const ul16 = document.getElementById('lista16');
  if (ul16) {
    const items = ul16.querySelectorAll('li');
    if (items.length > 1) {
      const last = items[items.length - 1];
      ul16.insertBefore(last, items[0]);
    }
  }
