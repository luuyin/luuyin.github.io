// Lu Yin · luuyin.com
(function () {
  // the first-screen drawing starts moving once it is on screen
  var scene = document.querySelector('#top figure');
  if (scene && 'IntersectionObserver' in window && /c-(rise|ink|bloom)/.test(scene.innerHTML)) {
    scene.classList.add('c-wait');
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { scene.classList.remove('c-wait'); io.disconnect(); }
    }, { threshold: 0.5 });
    io.observe(scene);
  }
  // every news row takes the height of the tallest one and each list shows exactly four of them, whatever the width;
  // the rest scrolls a whole row at a time, so no row is ever left half shown
  function rows4() {
    var lists = Array.prototype.slice.call(document.querySelectorAll('ul.scroll4'));
    if (!lists.length || !lists[0].offsetParent) return;
    lists.forEach(function (u) { u.style.setProperty('--rowh', '0px'); });
    var h = 74;
    lists.forEach(function (u) {
      Array.prototype.forEach.call(u.children, function (li) { h = Math.max(h, Math.ceil(li.getBoundingClientRect().height)); });
    });
    lists.forEach(function (u) { u.style.setProperty('--rowh', h + 'px'); });
  }
  window.addEventListener('resize', rows4);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(rows4);
  rows4();
})();
