  // 6. Agregar clase resaltado a todos los li y quitar oculto
  document.querySelectorAll('li').forEach(li => {
    li.classList.add('resaltado');
    li.classList.remove('oculto');
  });