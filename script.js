(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuButton && nav) {
    const closeMenu = () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open navigation'); };
    menuButton.addEventListener('click', () => { const open = !nav.classList.contains('open'); nav.classList.toggle('open', open); menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => { if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu(); });
  }
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const glow = document.querySelector('.cursor-glow');
  if (finePointer && !reducedMotion && glow) { window.addEventListener('pointermove', event => { glow.style.transform = 'translate3d(' + (event.clientX - 180) + 'px,' + (event.clientY - 180) + 'px,0)'; }, { passive: true }); } else if (glow) { glow.hidden = true; }
  const art = document.querySelector('.hero-art'); const orb = document.querySelector('.orb-core');
  if (finePointer && !reducedMotion && art && orb) {
    art.addEventListener('pointermove', event => { const rect = art.getBoundingClientRect(); const x = (event.clientX - rect.left) / rect.width - 0.5; const y = (event.clientY - rect.top) / rect.height - 0.5; orb.style.transform = 'translate3d(' + (x * 12) + 'px,' + (y * 12) + 'px,0) rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 10) + 'deg)'; }, { passive: true });
    art.addEventListener('pointerleave', () => { orb.style.transform = ''; });
  }
  const revealItems = document.querySelectorAll('.project-card, .approach-list > div, .about-grid, .skills-grid');
  if ('IntersectionObserver' in window && !reducedMotion) { const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }); }, { threshold: 0.08, rootMargin: '0px 0px 40px 0px' }); revealItems.forEach(item => observer.observe(item)); }
})();