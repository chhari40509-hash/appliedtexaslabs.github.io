(function () {
  var b = document.getElementById('menuBtn'), n = document.getElementById('mainNav');
  if (b) b.addEventListener('click', function () {
    var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o);
  });
})();
