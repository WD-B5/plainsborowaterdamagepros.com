(function(){
var t=document.querySelector('.menu-toggle'),m=document.getElementById('mnav');
if(t&&m){t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}
var f=document.querySelector('.fab'),h=document.querySelector('.hero,.pagehead');
if(f&&'IntersectionObserver' in window){var s=document.querySelector('.sticky');
 var io=new IntersectionObserver(function(e){e.forEach(function(x){f.classList.toggle('hide',x.isIntersecting);});});
 var c=document.querySelector('.cta');if(c)io.observe(c);}
})();
