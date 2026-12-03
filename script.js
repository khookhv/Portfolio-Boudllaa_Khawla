// Seamless skills ticker: duplicate the items once
var track = document.getElementById('track');
track.innerHTML += track.innerHTML;

// Reveal elements when they scroll into view
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.rv').forEach(function (el) { observer.observe(el); });

// Sticky navbar + scroll progress bar
var nav = document.getElementById('nav');
var bar = document.getElementById('bar');
window.addEventListener('scroll', function () {
  nav.classList.toggle('stuck', window.scrollY > 20);
  var total = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (window.scrollY / total * 100) + '%';
});

// Mobile menu
var links = document.getElementById('links');
document.getElementById('burger').addEventListener('click', function () {
  links.classList.toggle('open');
});
links.querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', function () { links.classList.remove('open'); });
});

// Light that follows the cursor
var glow = document.getElementById('glow');
window.addEventListener('pointermove', function (e) {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

// 3D tilt on cards (desktop only)
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.tilt').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'perspective(800px) rotateX(' + (y * -6) + 'deg) rotateY(' + (x * 6) + 'deg) translateY(-4px)';
    });
    card.addEventListener('pointerleave', function () { card.style.transform = ''; });
  });
}
