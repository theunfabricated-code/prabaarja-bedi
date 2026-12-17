/* prabaarja.com: mobile menu, "Work with me" dropdown, and a fallback for press thumbnails that fail to load. */
{
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  for (const btn of document.querySelectorAll('.drop-btn')) {
    btn.addEventListener('click', () => {
      const li = btn.closest('.has-sub');
      const open = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }
  document.addEventListener('click', (e) => {
    for (const li of document.querySelectorAll('.has-sub.open')) {
      if (!li.contains(e.target)) {
        li.classList.remove('open');
        li.querySelector('.drop-btn')?.setAttribute('aria-expanded', 'false');
      }
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    for (const li of document.querySelectorAll('.has-sub.open')) li.classList.remove('open');
  });

  // If an external thumbnail can't load, show the publication name underneath instead.
  for (const img of document.querySelectorAll('.thumb img')) {
    const drop = () => img.remove();
    if (img.complete && img.naturalWidth === 0) drop();
    else img.addEventListener('error', drop);
  }
}
