
  // 15. Clonar primer article y añadirlo al final del main
  const primerArticle = document.querySelector('article');
  const main = document.querySelector('main');
  if (primerArticle && main) {
    const clon = primerArticle.cloneNode(true);
    main.appendChild(clon);
  }
