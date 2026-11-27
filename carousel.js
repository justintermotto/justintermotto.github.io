// Photo carousel on the About page. Swiping/scrolling is native (CSS scroll-snap);
// this adds the arrow buttons and dots.
document.querySelectorAll('.carousel').forEach((carousel) => {
  const track = carousel.querySelector('.carousel-track');
  const slides = [...track.children];
  const dots = carousel.querySelector('.carousel-dots');

  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = (i) => {
    const n = (i + slides.length) % slides.length; // wrap around
    track.scrollTo({ left: n * track.clientWidth });
  };

  const dotButtons = slides.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Show photo ${i + 1}`);
    b.addEventListener('click', () => go(i));
    dots.append(b);
    return b;
  });

  const update = () => {
    const i = current();
    dotButtons.forEach((b, j) => b.setAttribute('aria-current', String(i === j)));
  };

  carousel.querySelector('.prev').addEventListener('click', () => go(current() - 1));
  carousel.querySelector('.next').addEventListener('click', () => go(current() + 1));
  track.addEventListener('scroll', update, { passive: true });
  update();
});
