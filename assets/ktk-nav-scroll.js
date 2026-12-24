/* Korea Trip Kit: center the active pill in the horizontally scrolling top nav (2026-12-24) */
(function(){
  function center(){
    var nav=document.querySelector('.site-header .site-nav');
    if(!nav)return;
    var a=nav.querySelector('a[aria-current="page"],a.on');
    if(!a||nav.scrollWidth<=nav.clientWidth)return;
    var nr=nav.getBoundingClientRect(),ar=a.getBoundingClientRect();
    var left=nav.scrollLeft+ar.left-nr.left;
    var max=nav.scrollWidth-nav.clientWidth;
    var target=left-(nav.clientWidth-ar.width)/2;
    nav.scrollLeft=Math.max(0,Math.min(target,max));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',center);else center();
  window.addEventListener('pageshow',center);
  window.addEventListener('load',center);
})();
