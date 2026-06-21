document.addEventListener('DOMContentLoaded', () => {
  // ano no rodapé
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // elementos
  const toolButtons = Array.from(document.querySelectorAll('.tool-btn'));
  const infoCards = {
    html: document.getElementById('info-html'),
    css:  document.getElementById('info-css'),
    js:   document.getElementById('info-js')
  };

  // garante que todos os cards comecem ocultos
  function closeAllCards() {
    Object.values(infoCards).forEach(card => {
      if (card) {
        card.classList.remove('active');
        card.setAttribute('aria-hidden', 'true');
      }
    });
    document.body.classList.remove('no-scroll');
  }
  closeAllCards(); // esconde tudo ao carregar

  // abre apenas o card da tecnologia clicada
  toolButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const tool = btn.dataset.tool;
      const target = infoCards[tool];
      if (!target) return;

      const alreadyOpen = target.classList.contains('active');
      closeAllCards();
      if (!alreadyOpen) {
        target.classList.add('active');
        target.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
        const closeBtn = target.querySelector('.close-card');
        if (closeBtn) closeBtn.focus();
      }
    });
  });

  // fechar ao clicar no X
  document.querySelectorAll('.close-card').forEach(cb => {
    cb.addEventListener('click', (e) => {
      e.preventDefault();
      closeAllCards();
    });
  });

  // fechar com ESC
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllCards();
  });

  // fechar clicando no overlay (fora do conteúdo)
  Object.values(infoCards).forEach(card => {
    if (!card) return;
    card.addEventListener('click', (e) => {
      if (e.target === card) closeAllCards();
    });
  });
});