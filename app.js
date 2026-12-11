var IMG = "https://eytsownrsujphibqpimt.supabase.co/storage/v1/object/public/menu-images/";
var WA_NUM = "923005003494";

/* preloader */
window.addEventListener('load', function(){
  setTimeout(function(){ var p=document.getElementById('preloader'); if(p) p.classList.add('done'); }, 550);
});
setTimeout(function(){ var p=document.getElementById('preloader'); if(p) p.classList.add('done'); }, 3000);

/* reveal on scroll */
var io = new IntersectionObserver(function(es){
  es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold:.1});
document.querySelectorAll('.rv,.rv-l,.rv-r').forEach(function(el){ io.observe(el); });

/* counters */
function countUp(scope){
  (scope||document).querySelectorAll('.count').forEach(function(el){
    if (el._done) return; el._done = true;
    var to = Number(el.dataset.to), t0 = null;
    function step(ts){
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / 1300);
      el.textContent = Math.round(to * (1 - Math.pow(1-p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}
countUp(document);

/* ---------- hero banner slider (fast auto) ---------- */
(function(){
  var slides = document.querySelectorAll('.hSlide');
  if (!slides.length) return;
  var segBar = document.getElementById('segBar');
  var MS = 3000, cur = 0, timer = null, raf = null, start = 0;
  segBar.innerHTML = Array.prototype.map.call(slides, function(_,i){
    return '<div class="seg" data-i="'+i+'"><i></i></div>';
  }).join('');
  var segs = segBar.children;
  function paint(now){
    var p = Math.min(1, (now - start) / MS);
    segs[cur].firstChild.style.width = (p*100) + '%';
    if (p < 1) raf = requestAnimationFrame(paint);
  }
  function go(n){
    cur = (n + slides.length) % slides.length;
    for (var i=0;i<slides.length;i++){
      slides[i].classList.toggle('on', i===cur);
      segs[i].classList.toggle('done', i<cur);
      if (i!==cur) segs[i].firstChild.style.width = i<cur ? '100%' : '0';
    }
    cancelAnimationFrame(raf);
    start = performance.now();
    raf = requestAnimationFrame(paint);
  }
  function auto(){ clearInterval(timer); timer = setInterval(function(){ go(cur+1); }, MS); }
  var nx = document.getElementById('hNext'), pv = document.getElementById('hPrev');
  if (nx) nx.onclick = function(){ go(cur+1); auto(); };
  if (pv) pv.onclick = function(){ go(cur-1); auto(); };
  segBar.onclick = function(e){
    var s = e.target.closest('.seg'); if (s){ go(Number(s.dataset.i)); auto(); }
  };
  var hero = document.getElementById('hero'), tx = null;
  hero.addEventListener('touchstart', function(e){ tx = e.touches[0].clientX; }, {passive:true});
  hero.addEventListener('touchend', function(e){
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 42){ go(cur + (dx < 0 ? 1 : -1)); auto(); }
    tx = null;
  }, {passive:true});
  go(0); auto();
})();

/* ---------- marquee ---------- */
(function(){
  var el = document.getElementById('mqTrack'); if (!el) return;
  var MQ = ["🍕 BUY 1 GET 4 FREE","🛵 FREE DELIVERY RS. 999+","🎂 BIRTHDAY PACKAGES","🍔 TOWER BURGER RS. 1,199","🔥 SAVE UP TO 50%","⏱️ 30–40 MIN DELIVERY","📍 ABBOTTABAD & MANSEHRA","⭐ LOVE IN EVERY BITE"];
  var h = MQ.map(function(t){ return '<span>'+t+'</span>'; }).join('');
  el.innerHTML = h + h;
})();

/* ---------- menu data (real items & prices from mrpizzapak.com) ---------- */
var CATS = [
  { id:'all', ic:'🍽️', n:'All Items' },
  { id:'pizza', ic:'🍕', n:'Pizzas' },
  { id:'burger', ic:'🍔', n:'Burgers' },
  { id:'rolls', ic:'🌯', n:'Rolls & Wraps' },
  { id:'chicken', ic:'🍗', n:'Chicken & Fries' },
  { id:'chinese', ic:'🍜', n:'Chinese & Desi' },
  { id:'pasta', ic:'🍝', n:'Pasta & Steaks' }
];
var MENU = [
  {n:'Mr. Pizza Special',p:799,c:'pizza',img:'mr-pizza-special.jpg',d:'Special chicken, extra cheese, mushroom, olives, sausages, sweet corn, pepperoni & capsicum.',b:'Best Seller',r:'4.9'},
  {n:'Afghani Tikka',p:1399,c:'pizza',img:'afghani-tikka-pizza.jpg',d:'Afghani BBQ tikka chunks with mayonnaise & onion, special pizza sauce.',b:'Chef Special',r:'4.9'},
  {n:'Chicken Tikka',p:1299,c:'pizza',img:'chicken-tikka-pizza.jpg',d:'Chicken chunks, capsicum, BBQ sauce, mozzarella & cheddar cheese.',r:'4.8'},
  {n:'Malai Boti Pizza',p:799,c:'pizza',img:'malai-boti-pizza.jpg',d:'Special white sauce, malai boti chicken & black olives.',b:'Popular',r:'4.8'},
  {n:'Pepperoni Pizza',p:1299,c:'pizza',img:'pepperoni-pizza.jpg',d:'Traditional pepperoni, salami, mozzarella & cheddar cheese.',r:'4.7'},
  {n:'Super Supreme',p:1299,c:'pizza',img:'super-supreme-pizza.jpg',d:'Marinated chicken, cheese, special sauce, black olives & tomato ring.',r:'4.8'},
  {n:'Hot And Spicy',p:1299,c:'pizza',img:'hot-and-spicy-pizza.jpg',d:'Hot-n-spicy chicken, onion, capsicum, olives & hot chillies.',b:'Spicy 🌶️',r:'4.7'},
  {n:'Heart Pizza',p:799,c:'pizza',img:'heart-pizza.jpg',d:'Artisan heart-shaped pizza with melted cheese & savory chicken.',b:'Kids Love It',r:'4.9'},
  {n:'Cheese Plain Pizza',p:1099,c:'pizza',img:'cheese-plain-pizza.jpg',d:'Mozzarella and cheddar cheese with pizza sauce.',r:'4.6'},
  {n:'Vegetable Pizza',p:1099,c:'pizza',img:'vegetable-pizza.jpg',d:'Sweet corn, mushroom, capsicum, onion, tomato & green chilli.',r:'4.6'},
  {n:'Chicken Fajita',p:1299,c:'pizza',img:'chicken-fajita-pizza.jpg',d:'Garlic grilled chicken, smoked chicken, capsicum & pepperoni.',r:'4.7'},
  {n:'Kabab Crust Pizza',p:799,c:'pizza',img:'kabab-crust-pizza.jpg',d:'Marinated chicken, cheese, olives & chicken kabab chunks.',r:'4.7'},
  {n:'Tower Burger',p:1199,c:'burger',img:'tower-burger.jpg',d:'Double crispy fillet with cheese, hash brown & special sauce.',b:'Best Seller',r:'4.9'},
  {n:'Zinger Burger',p:899,c:'burger',img:'zinger-burger.jpg',d:'Spicy crispy chicken fillet with hot mayo & lettuce.',b:'Spicy 🌶️',r:'4.8'},
  {n:'Beef Burger',p:899,c:'burger',img:'beef-burger.jpg',d:'Juicy seasoned beef patty with special sauce & pickles.',r:'4.7'},
  {n:'Grill Burger',p:799,c:'burger',img:'grill-burger.jpg',d:'Grilled chicken breast with caramelized onions & smokey BBQ sauce.',r:'4.7'},
  {n:'Chicken Burger',p:699,c:'burger',img:'chicken-burger.jpg',d:'Classic crispy chicken fillet burger with lettuce & mayo.',r:'4.6'},
  {n:'Crispy Paratha Roll',p:399,c:'rolls',img:'crispy-paratha-roll.jpg',d:'Crispy fried chicken tenders in flaky paratha with garlic mayo.',b:'Popular',r:'4.8'},
  {n:'Chicken Shawarma',p:250,c:'rolls',img:'chicken-shawarma.jpg',d:'Tender marinated chicken in warm pita with garlic sauce.',r:'4.7'},
  {n:'Zinger Shawarma',p:350,c:'rolls',img:'zinger-shawarma.jpg',d:'Crunchy zinger chicken strips in soft pita with spicy sauce.',r:'4.7'},
  {n:'Afghani Wraps',p:450,c:'rolls',img:'afghani-wraps.jpg',d:'Creamy Afghani BBQ chicken with sweet onions & yogurt sauce.',r:'4.8'},
  {n:'Mexican Wrap',p:450,c:'rolls',img:'mexican-wrap.jpg',d:'Spiced chicken with jalapenos, sweet corn, cheese & salsa.',r:'4.6'},
  {n:'Kabab Paratha Roll',p:399,c:'rolls',img:'kabab-paratha-roll.jpg',d:'Juicy seekh kabab in golden paratha with mint chutney.',r:'4.7'},
  {n:'Loaded Fries',p:699,c:'chicken',img:'loaded-fries.jpg',d:'Fries loaded with cheese sauce, chicken chunks & jalapenos.',b:'Best Seller',r:'4.9'},
  {n:'Chicken 4 Pcs',p:899,c:'chicken',img:'chicken-4pcs.jpg',d:'4 pcs golden crispy fried chicken with rolls & coleslaw.',r:'4.8'},
  {n:'Hot Wings 10 Pcs',p:799,c:'chicken',img:'hot-wings-10pcs.jpg',d:'10 fiery chicken wings tossed in bold hot spices.',b:'Spicy 🌶️',r:'4.7'},
  {n:'Nuggets 10 Pcs',p:699,c:'chicken',img:'nuggets-10pcs.jpg',d:'10 pieces of golden crispy chicken nuggets.',r:'4.7'},
  {n:'Dhaka Chicken 10 Pcs',p:799,c:'chicken',img:'dhaka-chicken-10pcs.jpg',d:'Sesame-coated crispy chicken tenders, fried golden.',r:'4.8'},
  {n:'Large Fries',p:399,c:'chicken',img:'large-fries.jpg',d:'Jumbo golden fries with ketchup & garlic mayo dips.',r:'4.6'},
  {n:'Special Fried Rice',p:699,c:'chinese',img:'special-fried-rice.jpg',d:"Chef's special fried rice with chicken, prawns, egg & vegetables.",b:'Chef Special',r:'4.8'},
  {n:'Chicken Chowmin',p:599,c:'chinese',img:'chicken-chowmin.jpg',d:'Stir-fried noodles with chicken & fresh vegetables.',r:'4.7'},
  {n:'Chicken Shashlik with Rice',p:799,c:'chinese',img:'chicken-shashlik-rice.jpg',d:'Grilled chicken skewers in sweet tangy sauce over rice.',r:'4.7'},
  {n:'Chicken Boneless Handi',p:999,c:'chinese',img:'chicken-boneless-handi.jpg',d:'Slow-cooked boneless chicken in rich aromatic gravy.',r:'4.8'},
  {n:'Seekh Kabab',p:799,c:'chinese',img:'seekh-kabab.jpg',d:'Tender spiced chicken seekh kababs grilled over charcoal.',r:'4.8'},
  {n:'Chicken Jalfrazi',p:999,c:'chinese',img:'chicken-jalfrazi.jpg',d:'Boneless chicken with bell peppers, tomatoes & egg.',r:'4.6'},
  {n:'Alfredo Pasta',p:799,c:'pasta',img:'alfredo-pasta.jpg',d:'Fettuccine in creamy parmesan alfredo sauce with grilled chicken.',b:'Popular',r:'4.8'},
  {n:'Special Pasta',p:899,c:'pasta',img:'special-pasta.jpg',d:'Signature pasta with mixed sauces, chicken, olives & cheese.',r:'4.8'},
  {n:'Mexican Steak',p:1199,c:'pasta',img:'mexican-steak.jpg',d:'Spicy Mexican steak with sauce, cheese & sliced jalapenos.',b:'Premium',r:'4.9'},
  {n:'Club Sandwich',p:599,c:'pasta',img:'club-sandwich.jpg',d:'Triple-decker club with chicken, egg, cheese & mayo.',r:'4.7'}
];
var BEST = [0,12,23,1,3,7,17,35,4,13];

function cardHtml(m, i){
  var idx = MENU.indexOf(m);
  return '<div class="card" style="animation-delay:'+(i%10*0.05)+'s"><div class="ph"><img loading="lazy" src="'+IMG+m.img+'" alt="'+m.n+'">'
    + (m.b ? '<span class="badge">'+m.b+'</span>' : '')
    + '<span class="rate">★ '+m.r+'</span></div>'
    + '<div class="bd"><h3>'+m.n+'</h3><p>'+m.d+'</p>'
    + '<div class="ft"><span class="pr"><small>Rs.</small> '+m.p.toLocaleString()+'</span>'
    + '<button class="addBtn" data-add="'+idx+'">Add +</button></div></div></div>';
}

/* categories + menu grid */
(function(){
  var catsEl = document.getElementById('cats');
  var pillsEl = document.getElementById('pills');
  var gridEl = document.getElementById('menuGrid');
  var bestEl = document.getElementById('bestGrid');
  if (bestEl) bestEl.innerHTML = BEST.map(function(i,k){ return cardHtml(MENU[i], k); }).join('');
  if (!gridEl) {
    if (catsEl) catsEl.innerHTML = CATS.slice(1).map(function(c){
      var n = MENU.filter(function(m){return m.c===c.id;}).length;
      return '<a class="cat" href="menu.html?cat='+c.id+'"><span class="ic">'+c.ic+'</span><b>'+c.n+'</b><span>'+n+' items</span></a>';
    }).join('');
    return;
  }
  var params = new URLSearchParams(location.search);
  var activeCat = params.get('cat') || 'all';
  if (!CATS.some(function(c){return c.id===activeCat;})) activeCat = 'all';
  var query = '';
  if (catsEl) catsEl.innerHTML = CATS.slice(1).map(function(c){
    var n = MENU.filter(function(m){return m.c===c.id;}).length;
    return '<div class="cat" data-cat="'+c.id+'"><span class="ic">'+c.ic+'</span><b>'+c.n+'</b><span>'+n+' items</span></div>';
  }).join('');
  if (pillsEl) pillsEl.innerHTML = CATS.map(function(c){
    return '<button class="pill" data-cat="'+c.id+'">'+c.ic+' '+c.n+'</button>';
  }).join('');
  function render(){
    var items = MENU.filter(function(m){
      return (activeCat==='all' || m.c===activeCat) &&
             (!query || (m.n+' '+m.d).toLowerCase().indexOf(query) !== -1);
    });
    gridEl.innerHTML = items.length ? items.map(cardHtml).join('')
      : '<div class="noResult">🔍 Kuch nahi mila — doosra naam try karein ya category badlein.</div>';
    if (pillsEl) Array.prototype.forEach.call(pillsEl.children, function(p){
      p.classList.toggle('on', p.dataset.cat===activeCat);
    });
    if (catsEl) Array.prototype.forEach.call(catsEl.children, function(p){
      p.classList.toggle('on', p.dataset.cat===activeCat);
    });
  }
  if (pillsEl) pillsEl.onclick = function(e){
    var b = e.target.closest('.pill'); if (b){ activeCat = b.dataset.cat; render(); }
  };
  if (catsEl) catsEl.onclick = function(e){
    var c = e.target.closest('.cat'); if (!c) return;
    activeCat = c.dataset.cat; render();
    document.getElementById('menuTop').scrollIntoView({behavior:'smooth'});
  };
  var s = document.getElementById('searchInp');
  if (s) s.addEventListener('input', function(){ query = this.value.trim().toLowerCase(); render(); });
  render();
})();

/* ---------- deals slider ---------- */
(function(){
  var track = document.getElementById('dealTrack'), dots = document.getElementById('dealDots');
  if (!track) return;
  var n = track.children.length, cur = 0, timer = null;
  dots.innerHTML = Array.prototype.map.call(track.children, function(_,i){
    return '<button data-i="'+i+'" class="'+(i===0?'on':'')+'" aria-label="Deal '+(i+1)+'"></button>';
  }).join('');
  function go(k){
    cur = (k + n) % n;
    track.style.transform = 'translateX(-' + (cur*100) + '%)';
    Array.prototype.forEach.call(dots.children, function(d,i){ d.classList.toggle('on', i===cur); });
  }
  function auto(){ clearInterval(timer); timer = setInterval(function(){ go(cur+1); }, 3400); }
  dots.onclick = function(e){ var b=e.target.closest('button'); if(b){ go(Number(b.dataset.i)); auto(); } };
  auto();
})();

/* ---------- gallery ---------- */
(function(){
  var el = document.getElementById('galTrack'); if (!el) return;
  el.innerHTML += el.innerHTML;
})();

/* ---------- FAQ ---------- */
(function(){
  var box = document.getElementById('faqBox'); if (!box) return;
  box.onclick = function(e){
    var btn = e.target.closest('.faqQ'); if (!btn) return;
    var item = btn.parentElement, ans = item.querySelector('.faqA');
    var open = item.classList.contains('open');
    box.querySelectorAll('.faqItem.open').forEach(function(it){
      it.classList.remove('open'); it.querySelector('.faqA').style.maxHeight = '0';
    });
    if (!open){ item.classList.add('open'); ans.style.maxHeight = ans.scrollHeight + 'px'; }
  };
})();

/* ---------- cart (shared across pages) ---------- */
var cart = {};
try { cart = JSON.parse(localStorage.getItem('mrPizzaCart') || '{}'); } catch(e){ cart = {}; }
Object.keys(cart).forEach(function(k){ if (!MENU[k] || !(cart[k] > 0)) delete cart[k]; });
var drawer = document.getElementById('drawer'), overlay = document.getElementById('overlay');
function saveCart(){ try { localStorage.setItem('mrPizzaCart', JSON.stringify(cart)); } catch(e){} }
function toast(t){
  var el = document.getElementById('toast');
  el.textContent = t; el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(function(){ el.classList.remove('on'); }, 2400);
}
function cartTotals(){
  var count=0, total=0;
  Object.keys(cart).forEach(function(k){ count+=cart[k]; total+=MENU[k].p*cart[k]; });
  return {count:count, total:total};
}
function renderCart(){
  saveCart();
  var t = cartTotals();
  document.getElementById('cartCount').textContent = t.count;
  var mb = document.getElementById('mbCount'); if (mb) mb.textContent = t.count;
  var box = document.getElementById('cartItems');
  var keys = Object.keys(cart);
  if (!keys.length){
    box.innerHTML = '<div class="cartEmpty">🛒<br><b>Cart khali hai</b><br>Menu se apni pasand add karein.</div>';
  } else {
    box.innerHTML = keys.map(function(k){
      var m = MENU[k];
      return '<div class="ci"><img src="'+IMG+m.img+'" alt="'+m.n+'"><div class="inf"><b>'+m.n+'</b>'
        + '<span class="p">Rs. '+(m.p*cart[k]).toLocaleString()+'</span></div>'
        + '<div class="qty"><button data-dec="'+k+'">−</button><b>'+cart[k]+'</b><button data-inc="'+k+'">+</button></div></div>';
    }).join('');
  }
  var free = t.total >= 999;
  document.getElementById('freeFill').style.width = Math.min(100, t.total/999*100) + '%';
  document.getElementById('freeTxt').innerHTML = t.total===0
    ? 'Rs. 999+ par <b>FREE delivery</b>'
    : free ? '🎉 Mubarak! Aap ki delivery <b>FREE</b> hai'
           : 'Sirf <b>Rs. '+(999-t.total).toLocaleString()+'</b> aur — phir delivery FREE';
  document.getElementById('subTotal').textContent = 'Rs. ' + t.total.toLocaleString();
  document.getElementById('delFee').textContent = t.total===0 ? '—' : (free ? 'FREE 🎉' : 'Branch se confirm hoga');
  document.getElementById('grandTotal').textContent = 'Rs. ' + t.total.toLocaleString();
  var lines = keys.map(function(k){ return '• '+MENU[k].n+' x'+cart[k]+' = Rs. '+(MENU[k].p*cart[k]).toLocaleString(); });
  var msg = 'Assalamualaikum Mr. Pizza! Mujhe order karna hai:\n' + lines.join('\n')
    + '\nTotal: Rs. ' + t.total.toLocaleString() + (free ? ' (FREE Delivery)' : '')
    + '\nNaam: \nAddress: ';
  document.getElementById('checkoutBtn').href = 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(msg);
}
function flyToCart(imgEl){
  try{
    var target = window.innerWidth <= 840 ? document.getElementById('mbCartBtn') : document.getElementById('cartOpen');
    var r1 = imgEl.getBoundingClientRect(), r2 = target.getBoundingClientRect();
    var dot = document.createElement('img');
    dot.src = imgEl.src; dot.className = 'flyDot';
    dot.style.left = (r1.left + r1.width/2 - 25) + 'px';
    dot.style.top = (r1.top + r1.height/2 - 25) + 'px';
    document.body.appendChild(dot);
    requestAnimationFrame(function(){
      dot.style.left = (r2.left + r2.width/2 - 13) + 'px';
      dot.style.top = (r2.top + r2.height/2 - 13) + 'px';
      dot.style.width = '26px'; dot.style.height = '26px'; dot.style.opacity = '.35';
    });
    setTimeout(function(){
      dot.remove();
      var cc = document.getElementById('cartCount');
      cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');
    }, 880);
  }catch(e){}
}
document.addEventListener('click', function(e){
  var b = e.target.closest('[data-add]'); if (!b) return;
  var idx = b.dataset.add;
  cart[idx] = (cart[idx]||0) + 1;
  renderCart();
  var card = b.closest('.card');
  var cardImg = card ? card.querySelector('.ph img') : null;
  if (cardImg) flyToCart(cardImg);
  b.textContent = 'Added ✓'; b.classList.add('added');
  setTimeout(function(){ b.textContent = 'Add +'; b.classList.remove('added'); }, 1100);
  toast('🛒 ' + MENU[idx].n + ' cart mein add ho gaya');
});
document.getElementById('cartItems').onclick = function(e){
  var inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
  if (inc) cart[inc.dataset.inc]++;
  if (dec){ var k = dec.dataset.dec; cart[k]--; if (cart[k]<=0) delete cart[k]; }
  if (inc || dec) renderCart();
};
function openCart(){ drawer.classList.add('on'); overlay.classList.add('on'); }
function closeCart(){ drawer.classList.remove('on'); overlay.classList.remove('on'); }
document.getElementById('cartOpen').onclick = openCart;
var mbBtn = document.getElementById('mbCartBtn'); if (mbBtn) mbBtn.onclick = openCart;
document.getElementById('cartClose').onclick = closeCart;
overlay.onclick = closeCart;
renderCart();

/* mobile nav */
document.getElementById('burgerBtn').onclick = function(){
  document.getElementById('navLinks').classList.toggle('open');
};
