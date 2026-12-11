var IMG = "https://eytsownrsujphibqpimt.supabase.co/storage/v1/object/public/menu-images/";
var SETTINGS = { whatsapp:"923005003494", deliveryFee:150, freeThreshold:999, minOrder:0, open:true };
var COUPONS = [
  {code:"WELCOME10", type:"percent", value:10, min:500, active:true},
  {code:"FREEDEL", type:"freedel", value:0, min:0, active:true}
];
var db = null, auth = null;
try {
  firebase.initializeApp(window.FB_CONFIG);
  db = firebase.firestore();
  auth = firebase.auth();
} catch(e) { console.warn("Firebase init", e); }

/* preloader */
window.addEventListener('load', function(){
  setTimeout(function(){ var p=document.getElementById('preloader'); if(p) p.classList.add('done'); }, 550);
});
setTimeout(function(){ var p=document.getElementById('preloader'); if(p) p.classList.add('done'); }, 3000);

/* reveal + counters */
var io = new IntersectionObserver(function(es){
  es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold:.1});
document.querySelectorAll('.rv,.rv-l,.rv-r').forEach(function(el){ io.observe(el); });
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
function toast(t){
  var el = document.getElementById('toast'); if (!el) return;
  el.textContent = t; el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(function(){ el.classList.remove('on'); }, 2600);
}
function rs(n){ return 'Rs. ' + Math.round(n).toLocaleString(); }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){
  return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

/* hero slider */
(function(){
  var slides = document.querySelectorAll('.hSlide');
  if (!slides.length) return;
  var segBar = document.getElementById('segBar');
  var MS = 3200, cur = 0, timer = null, raf = null, start = 0;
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
  segBar.onclick = function(e){ var s = e.target.closest('.seg'); if (s){ go(Number(s.dataset.i)); auto(); } };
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

/* marquee */
(function(){
  var el = document.getElementById('mqTrack'); if (!el) return;
  var MQ = ["🍕 BUY 1 GET 4 FREE","🛵 FREE DELIVERY RS. 999+","🎂 BIRTHDAY PACKAGES","🍔 TOWER BURGER RS. 1,199","🔥 SAVE UP TO 50%","⏱️ 30–40 MIN DELIVERY","📍 ABBOTTABAD & MANSEHRA","⭐ LOVE IN EVERY BITE"];
  var h = MQ.map(function(t){ return '<span>'+t+'</span>'; }).join('');
  el.innerHTML = h + h;
})();

/* ---------- products ---------- */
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
  {n:'Mr. Pizza Special',p:799,c:'pizza',img:'mr-pizza-special.jpg',d:'Special chicken, extra cheese, mushroom, olives, sausages, sweet corn, pepperoni & capsicum.',b:'Best Seller',r:'4.9',best:1},
  {n:'Afghani Tikka',p:1399,c:'pizza',img:'afghani-tikka-pizza.jpg',d:'Afghani BBQ tikka chunks with mayonnaise & onion, special pizza sauce.',b:'Chef Special',r:'4.9',best:1},
  {n:'Chicken Tikka',p:1299,c:'pizza',img:'chicken-tikka-pizza.jpg',d:'Chicken chunks, capsicum, BBQ sauce, mozzarella & cheddar cheese.',r:'4.8'},
  {n:'Malai Boti Pizza',p:799,c:'pizza',img:'malai-boti-pizza.jpg',d:'Special white sauce, malai boti chicken & black olives.',b:'Popular',r:'4.8',best:1},
  {n:'Pepperoni Pizza',p:1299,c:'pizza',img:'pepperoni-pizza.jpg',d:'Traditional pepperoni, salami, mozzarella & cheddar cheese.',r:'4.7',best:1},
  {n:'Super Supreme',p:1299,c:'pizza',img:'super-supreme-pizza.jpg',d:'Marinated chicken, cheese, special sauce, black olives & tomato ring.',r:'4.8'},
  {n:'Hot And Spicy',p:1299,c:'pizza',img:'hot-and-spicy-pizza.jpg',d:'Hot-n-spicy chicken, onion, capsicum, olives & hot chillies.',b:'Spicy 🌶️',r:'4.7'},
  {n:'Heart Pizza',p:799,c:'pizza',img:'heart-pizza.jpg',d:'Artisan heart-shaped pizza with melted cheese & savory chicken.',b:'Kids Love It',r:'4.9',best:1},
  {n:'Cheese Plain Pizza',p:1099,c:'pizza',img:'cheese-plain-pizza.jpg',d:'Mozzarella and cheddar cheese with pizza sauce.',r:'4.6'},
  {n:'Vegetable Pizza',p:1099,c:'pizza',img:'vegetable-pizza.jpg',d:'Sweet corn, mushroom, capsicum, onion, tomato & green chilli.',r:'4.6'},
  {n:'Chicken Fajita',p:1299,c:'pizza',img:'chicken-fajita-pizza.jpg',d:'Garlic grilled chicken, smoked chicken, capsicum & pepperoni.',r:'4.7'},
  {n:'Kabab Crust Pizza',p:799,c:'pizza',img:'kabab-crust-pizza.jpg',d:'Marinated chicken, cheese, olives & chicken kabab chunks.',r:'4.7'},
  {n:'Tower Burger',p:1199,c:'burger',img:'tower-burger.jpg',d:'Double crispy fillet with cheese, hash brown & special sauce.',b:'Best Seller',r:'4.9',best:1},
  {n:'Zinger Burger',p:899,c:'burger',img:'zinger-burger.jpg',d:'Spicy crispy chicken fillet with hot mayo & lettuce.',b:'Spicy 🌶️',r:'4.8',best:1},
  {n:'Beef Burger',p:899,c:'burger',img:'beef-burger.jpg',d:'Juicy seasoned beef patty with special sauce & pickles.',r:'4.7'},
  {n:'Grill Burger',p:799,c:'burger',img:'grill-burger.jpg',d:'Grilled chicken breast with caramelized onions & smokey BBQ sauce.',r:'4.7'},
  {n:'Chicken Burger',p:699,c:'burger',img:'chicken-burger.jpg',d:'Classic crispy chicken fillet burger with lettuce & mayo.',r:'4.6'},
  {n:'Crispy Paratha Roll',p:399,c:'rolls',img:'crispy-paratha-roll.jpg',d:'Crispy fried chicken tenders in flaky paratha with garlic mayo.',b:'Popular',r:'4.8',best:1},
  {n:'Chicken Shawarma',p:250,c:'rolls',img:'chicken-shawarma.jpg',d:'Tender marinated chicken in warm pita with garlic sauce.',r:'4.7'},
  {n:'Zinger Shawarma',p:350,c:'rolls',img:'zinger-shawarma.jpg',d:'Crunchy zinger chicken strips in soft pita with spicy sauce.',r:'4.7'},
  {n:'Afghani Wraps',p:450,c:'rolls',img:'afghani-wraps.jpg',d:'Creamy Afghani BBQ chicken with sweet onions & yogurt sauce.',r:'4.8'},
  {n:'Mexican Wrap',p:450,c:'rolls',img:'mexican-wrap.jpg',d:'Spiced chicken with jalapenos, sweet corn, cheese & salsa.',r:'4.6'},
  {n:'Kabab Paratha Roll',p:399,c:'rolls',img:'kabab-paratha-roll.jpg',d:'Juicy seekh kabab in golden paratha with mint chutney.',r:'4.7'},
  {n:'Loaded Fries',p:699,c:'chicken',img:'loaded-fries.jpg',d:'Fries loaded with cheese sauce, chicken chunks & jalapenos.',b:'Best Seller',r:'4.9',best:1},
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
  {n:'Alfredo Pasta',p:799,c:'pasta',img:'alfredo-pasta.jpg',d:'Fettuccine in creamy parmesan alfredo sauce with grilled chicken.',b:'Popular',r:'4.8',best:1},
  {n:'Special Pasta',p:899,c:'pasta',img:'special-pasta.jpg',d:'Signature pasta with mixed sauces, chicken, olives & cheese.',r:'4.8'},
  {n:'Mexican Steak',p:1199,c:'pasta',img:'mexican-steak.jpg',d:'Spicy Mexican steak with sauce, cheese & sliced jalapenos.',b:'Premium',r:'4.9'},
  {n:'Club Sandwich',p:599,c:'pasta',img:'club-sandwich.jpg',d:'Triple-decker club with chicken, egg, cheese & mayo.',r:'4.7'}
];
MENU.forEach(function(m,i){ m.id = 'p'+i; m.available = true; m.imgUrl = IMG + m.img; });
var PRODUCTS = MENU.slice();
function prodById(id){ return PRODUCTS.filter(function(p){ return p.id===id; })[0]; }

var ADDONS = [
  {id:'cheese', n:'Extra Cheese', p:150},
  {id:'chicken', n:'Extra Chicken', p:200},
  {id:'sauce', n:'Extra Sauce', p:50},
  {id:'fries', n:'Add Fries', p:199},
  {id:'drink', n:'Add Cold Drink', p:120}
];
function sizesFor(p){
  if (p.c === 'pizza') return [
    {id:'small', n:'Small', price:Math.round(p.p*0.7/10)*10},
    {id:'medium', n:'Medium', price:p.p},
    {id:'large', n:'Large', price:Math.round(p.p*1.4/10)*10}
  ];
  return [{id:'regular', n:'Regular', price:p.p}];
}

/* load live settings / coupons / products (admin-managed) */
function loadLiveData(cb){
  if (!db){ cb && cb(); return; }
  var done = 0, total = 3;
  function fin(){ if (++done >= total && cb) cb(); }
  db.collection('mrpizza_settings').doc('config').get().then(function(s){
    if (s.exists) Object.assign(SETTINGS, s.data());
  }).catch(function(){}).then(fin);
  db.collection('mrpizza_coupons').get().then(function(s){
    if (!s.empty) COUPONS = s.docs.map(function(d){ return d.data(); });
  }).catch(function(){}).then(fin);
  db.collection('mrpizza_products').get().then(function(s){
    if (!s.empty){
      PRODUCTS = s.docs.map(function(d){
        var x = d.data(); x.id = d.id;
        x.imgUrl = x.imgUrl || (IMG + (x.img||''));
        return x;
      }).filter(function(p){ return p.available !== false; });
    }
  }).catch(function(){}).then(fin);
}

/* ---------- cart ---------- */
var cart = [];
try { cart = JSON.parse(localStorage.getItem('mrPizzaCart2') || '[]'); } catch(e){ cart = []; }
var appliedCoupon = null;
try { appliedCoupon = JSON.parse(localStorage.getItem('mrPizzaCoupon') || 'null'); } catch(e){}
function saveCart(){
  try {
    localStorage.setItem('mrPizzaCart2', JSON.stringify(cart));
    localStorage.setItem('mrPizzaCoupon', JSON.stringify(appliedCoupon));
  } catch(e){}
}
function cartCount(){ return cart.reduce(function(a,i){ return a+i.qty; },0); }
function cartSubtotal(){ return cart.reduce(function(a,i){ return a+i.unit*i.qty; },0); }
function totals(mode){
  var sub = cartSubtotal();
  var discount = 0, freeDel = false;
  if (appliedCoupon){
    var c = COUPONS.filter(function(x){ return x.code===appliedCoupon && x.active!==false; })[0];
    if (c && sub >= (c.min||0)){
      if (c.type==='percent') discount = Math.round(sub * c.value / 100);
      if (c.type==='fixed') discount = Math.min(c.value, sub);
      if (c.type==='freedel') freeDel = true;
    }
  }
  var fee = 0;
  if (mode !== 'pickup' && sub > 0){
    fee = (freeDel || sub - discount >= SETTINGS.freeThreshold) ? 0 : SETTINGS.deliveryFee;
  }
  return { sub:sub, discount:discount, fee:fee, total:sub - discount + fee, freeDel:freeDel };
}
function addToCart(item){
  var key = item.id+'|'+item.size+'|'+item.addons.slice().sort().join(',');
  var ex = cart.filter(function(i){ return i.key===key; })[0];
  if (ex) ex.qty += item.qty;
  else { item.key = key; cart.push(item); }
  saveCart(); renderCart(); renderSummary();
}
function quickAdd(id){
  var p = prodById(id); if (!p) return;
  var s = sizesFor(p)[p.c==='pizza'?1:0];
  addToCart({id:p.id, name:p.n, img:p.imgUrl, size:s.n, addons:[], unit:s.price, qty:1});
  toast('🛒 ' + p.n + ' cart mein add ho gaya');
  bumpCart();
}
function bumpCart(){
  var cc = document.getElementById('cartCount'); if (!cc) return;
  cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');
}

var drawer = document.getElementById('drawer'), overlay = document.getElementById('overlay');
function renderCart(){
  var cc = document.getElementById('cartCount'); if (cc) cc.textContent = cartCount();
  var mb = document.getElementById('mbCount'); if (mb) mb.textContent = cartCount();
  var box = document.getElementById('cartItems'); if (!box) return;
  if (!cart.length){
    box.innerHTML = '<div class="cartEmpty">🛒<br><b>Cart khali hai</b><br>Menu se apni pasand add karein.</div>';
  } else {
    box.innerHTML = cart.map(function(i,idx){
      var opts = [i.size].concat(i.addons.map(function(a){
        var ad = ADDONS.filter(function(x){return x.id===a;})[0];
        return ad ? ad.n : a;
      })).join(' · ');
      return '<div class="ci"><img src="'+i.img+'" alt=""><div class="inf"><b>'+esc(i.name)+'</b>'
        + '<span style="color:var(--mut);font-size:11.5px;display:block">'+esc(opts)+'</span>'
        + '<span class="p">'+rs(i.unit*i.qty)+'</span></div>'
        + '<div class="qty"><button data-dec="'+idx+'">−</button><b>'+i.qty+'</b><button data-inc="'+idx+'">+</button></div></div>';
    }).join('');
  }
  var t = totals('delivery');
  var fill = document.getElementById('freeFill'), ft = document.getElementById('freeTxt');
  if (fill) fill.style.width = Math.min(100, t.sub/SETTINGS.freeThreshold*100) + '%';
  if (ft) ft.innerHTML = t.sub===0
    ? rs(SETTINGS.freeThreshold)+'+ par <b>FREE delivery</b>'
    : (t.fee===0 ? '🎉 Mubarak! Aap ki delivery <b>FREE</b> hai'
       : 'Sirf <b>'+rs(SETTINGS.freeThreshold-t.sub)+'</b> aur — phir delivery FREE');
  var st=document.getElementById('subTotal'), df=document.getElementById('delFee'),
      gt=document.getElementById('grandTotal'), dr=document.getElementById('discRow');
  if (st) st.textContent = rs(t.sub);
  if (dr){ dr.style.display = t.discount? 'flex':'none';
    var dv=document.getElementById('discVal'); if (dv) dv.textContent = '− '+rs(t.discount); }
  if (df) df.textContent = t.sub===0 ? '—' : (t.fee===0 ? 'FREE 🎉' : rs(t.fee));
  if (gt) gt.textContent = rs(t.total);
}
function openCart(){ if(drawer){drawer.classList.add('on'); overlay.classList.add('on');} }
function closeCart(){ if(drawer){drawer.classList.remove('on'); overlay.classList.remove('on');} }
var co=document.getElementById('cartOpen'); if (co) co.onclick = openCart;
var mbBtn=document.getElementById('mbCartBtn'); if (mbBtn) mbBtn.onclick = openCart;
var ccl=document.getElementById('cartClose'); if (ccl) ccl.onclick = closeCart;
if (overlay) overlay.onclick = closeCart;
var ciBox=document.getElementById('cartItems');
if (ciBox) ciBox.onclick = function(e){
  var inc=e.target.closest('[data-inc]'), dec=e.target.closest('[data-dec]');
  if (inc) cart[Number(inc.dataset.inc)].qty++;
  if (dec){ var i=Number(dec.dataset.dec); cart[i].qty--; if (cart[i].qty<=0) cart.splice(i,1); }
  if (inc||dec){ saveCart(); renderCart(); renderSummary(); }
};
var couponBtn=document.getElementById('couponBtn');
if (couponBtn) couponBtn.onclick = function(){
  var code = document.getElementById('couponInp').value.trim().toUpperCase();
  var c = COUPONS.filter(function(x){ return x.code===code && x.active!==false; })[0];
  if (!c){ toast('❌ Ye coupon code ghalat hai'); return; }
  if (cartSubtotal() < (c.min||0)){ toast('⚠️ Is coupon ke liye kam az kam '+rs(c.min)+' ka order chahiye'); return; }
  appliedCoupon = code; saveCart(); renderCart(); renderSummary();
  toast('🎉 Coupon lag gaya: ' + code);
};

/* ---------- product cards + modal ---------- */
function cardHtml(p, i){
  return '<div class="card" style="animation-delay:'+(i%10*0.05)+'s" data-open="'+p.id+'"><div class="ph"><img loading="lazy" src="'+p.imgUrl+'" alt="'+esc(p.n)+'">'
    + (p.b ? '<span class="badge">'+esc(p.b)+'</span>' : '')
    + '<span class="rate">★ '+(p.r||'4.8')+'</span></div>'
    + '<div class="bd"><h3>'+esc(p.n)+'</h3><p>'+esc(p.d||'')+'</p>'
    + '<div class="ft"><span class="pr"><small>Rs.</small> '+Number(p.p).toLocaleString()+'</span>'
    + '<button class="addBtn" data-open="'+p.id+'">Add +</button></div></div></div>';
}
var modalState = null;
function openProduct(id){
  var p = prodById(id); if (!p) return;
  var sizes = sizesFor(p);
  modalState = { p:p, size:sizes[p.c==='pizza'?1:0], addons:{}, qty:1 };
  document.getElementById('mImg').src = p.imgUrl;
  document.getElementById('mName').textContent = p.n;
  document.getElementById('mDesc').textContent = p.d || '';
  document.getElementById('mSizes').innerHTML = sizes.map(function(s){
    return '<button class="optBtn'+(s.id===modalState.size.id?' on':'')+'" data-size="'+s.id+'">'
      + s.n + ' <small>'+rs(s.price)+'</small></button>';
  }).join('');
  document.getElementById('mAddons').innerHTML = ADDONS.map(function(a){
    return '<label class="addon" data-addon="'+a.id+'"><input type="checkbox" value="'+a.id+'"> '
      + a.n + '<span class="ap">+ '+rs(a.p)+'</span></label>';
  }).join('');
  document.getElementById('mQtyVal').textContent = '1';
  updateModalPrice();
  document.getElementById('modalWrap').classList.add('on');
}
function modalUnit(){
  var u = modalState.size.price;
  Object.keys(modalState.addons).forEach(function(k){
    if (modalState.addons[k]){
      var a = ADDONS.filter(function(x){return x.id===k;})[0];
      if (a) u += a.p;
    }
  });
  return u;
}
function updateModalPrice(){
  document.getElementById('mAddBtn').textContent =
    '🛒 Cart Mein Dalein — ' + rs(modalUnit() * modalState.qty);
}
document.addEventListener('click', function(e){
  var open = e.target.closest('[data-open]');
  if (open){ openProduct(open.dataset.open); return; }
  var qa = e.target.closest('[data-quick]');
  if (qa){ quickAdd(qa.dataset.quick); return; }
  if (!modalState) return;
  var sz = e.target.closest('[data-size]');
  if (sz){
    modalState.size = sizesFor(modalState.p).filter(function(s){return s.id===sz.dataset.size;})[0];
    Array.prototype.forEach.call(document.querySelectorAll('[data-size]'), function(b){
      b.classList.toggle('on', b.dataset.size===sz.dataset.size);
    });
    updateModalPrice(); return;
  }
});
var mWrap = document.getElementById('modalWrap');
if (mWrap){
  document.getElementById('mClose').onclick = function(){ mWrap.classList.remove('on'); };
  mWrap.addEventListener('click', function(e){ if (e.target===mWrap) mWrap.classList.remove('on'); });
  document.getElementById('mAddons').addEventListener('change', function(e){
    var lab = e.target.closest('.addon');
    modalState.addons[e.target.value] = e.target.checked;
    if (lab) lab.classList.toggle('on', e.target.checked);
    updateModalPrice();
  });
  document.getElementById('mQtyMinus').onclick = function(){
    if (modalState.qty>1) modalState.qty--;
    document.getElementById('mQtyVal').textContent = modalState.qty; updateModalPrice();
  };
  document.getElementById('mQtyPlus').onclick = function(){
    modalState.qty++;
    document.getElementById('mQtyVal').textContent = modalState.qty; updateModalPrice();
  };
  document.getElementById('mAddBtn').onclick = function(){
    var p = modalState.p;
    addToCart({
      id:p.id, name:p.n, img:p.imgUrl, size:modalState.size.n,
      addons:Object.keys(modalState.addons).filter(function(k){return modalState.addons[k];}),
      unit:modalUnit(), qty:modalState.qty
    });
    mWrap.classList.remove('on');
    toast('🛒 ' + p.n + ' cart mein add ho gaya');
    bumpCart(); openCart();
  };
}

/* ---------- menu / best / popular rendering ---------- */
function renderCatalog(){
  var catsEl=document.getElementById('cats'), pillsEl=document.getElementById('pills'),
      gridEl=document.getElementById('menuGrid'), bestEl=document.getElementById('bestGrid'),
      popEl=document.getElementById('popRow');
  if (bestEl) bestEl.innerHTML = PRODUCTS.filter(function(p){return p.best;}).slice(0,10).map(cardHtml).join('');
  if (popEl) popEl.innerHTML = PRODUCTS.filter(function(p){return p.best;}).slice(0,5).map(function(p){
    return '<div class="popItem rv in"><div class="circ" data-open="'+p.id+'"><img loading="lazy" src="'+p.imgUrl+'" alt="'+esc(p.n)+'"></div>'
      + '<b>'+esc(p.n)+'</b><span class="pp">'+rs(p.p)+'</span><br>'
      + '<button class="addMini" data-quick="'+p.id+'">Add +</button></div>';
  }).join('');
  if (catsEl && !gridEl){
    catsEl.innerHTML = CATS.slice(1).map(function(c){
      var n = PRODUCTS.filter(function(m){return m.c===c.id;}).length;
      return '<a class="cat" href="menu.html?cat='+c.id+'"><span class="ic">'+c.ic+'</span><b>'+c.n+'</b><span>'+n+' items</span></a>';
    }).join('');
  }
  if (!gridEl) return;
  var params = new URLSearchParams(location.search);
  var activeCat = params.get('cat') || 'all';
  if (!CATS.some(function(c){return c.id===activeCat;})) activeCat='all';
  var query='';
  if (catsEl) catsEl.innerHTML = CATS.slice(1).map(function(c){
    var n = PRODUCTS.filter(function(m){return m.c===c.id;}).length;
    return '<div class="cat" data-cat="'+c.id+'"><span class="ic">'+c.ic+'</span><b>'+c.n+'</b><span>'+n+' items</span></div>';
  }).join('');
  if (pillsEl) pillsEl.innerHTML = CATS.map(function(c){
    return '<button class="pill" data-cat="'+c.id+'">'+c.ic+' '+c.n+'</button>';
  }).join('');
  function render(){
    var items = PRODUCTS.filter(function(m){
      return (activeCat==='all' || m.c===activeCat) &&
             (!query || (m.n+' '+(m.d||'')).toLowerCase().indexOf(query)!==-1);
    });
    gridEl.innerHTML = items.length ? items.map(cardHtml).join('')
      : '<div class="noResult">🔍 Kuch nahi mila — doosra naam try karein ya category badlein.</div>';
    if (pillsEl) Array.prototype.forEach.call(pillsEl.children,function(p){p.classList.toggle('on',p.dataset.cat===activeCat);});
    if (catsEl) Array.prototype.forEach.call(catsEl.children,function(p){p.classList.toggle('on',p.dataset.cat===activeCat);});
  }
  if (pillsEl) pillsEl.onclick=function(e){var b=e.target.closest('.pill'); if(b){activeCat=b.dataset.cat; render();}};
  if (catsEl) catsEl.onclick=function(e){
    var c=e.target.closest('.cat'); if(!c) return;
    activeCat=c.dataset.cat; render();
    var mt=document.getElementById('menuTop'); if(mt) mt.scrollIntoView({behavior:'smooth'});
  };
  var s=document.getElementById('searchInp');
  if (s) s.addEventListener('input',function(){query=this.value.trim().toLowerCase(); render();});
  render();
}

/* deals slider + gallery + faq */
(function(){
  var track=document.getElementById('dealTrack'), dots=document.getElementById('dealDots');
  if (track && dots){
    var n=track.children.length, cur=0, timer=null;
    dots.innerHTML = Array.prototype.map.call(track.children,function(_,i){
      return '<button data-i="'+i+'" class="'+(i===0?'on':'')+'" aria-label="Deal '+(i+1)+'"></button>';
    }).join('');
    function go(k){
      cur=(k+n)%n;
      track.style.transform='translateX(-'+(cur*100)+'%)';
      Array.prototype.forEach.call(dots.children,function(d,i){d.classList.toggle('on',i===cur);});
    }
    function auto(){clearInterval(timer); timer=setInterval(function(){go(cur+1);},3400);}
    dots.onclick=function(e){var b=e.target.closest('button'); if(b){go(Number(b.dataset.i)); auto();}};
    auto();
  }
  var gal=document.getElementById('galTrack');
  if (gal) gal.innerHTML += gal.innerHTML;
  var faq=document.getElementById('faqBox');
  if (faq) faq.onclick=function(e){
    var btn=e.target.closest('.faqQ'); if(!btn) return;
    var item=btn.parentElement, ans=item.querySelector('.faqA');
    var open=item.classList.contains('open');
    faq.querySelectorAll('.faqItem.open').forEach(function(it){
      it.classList.remove('open'); it.querySelector('.faqA').style.maxHeight='0';
    });
    if(!open){item.classList.add('open'); ans.style.maxHeight=ans.scrollHeight+'px';}
  };
  var burger=document.getElementById('burgerBtn');
  if (burger) burger.onclick=function(){document.getElementById('navLinks').classList.toggle('open');};
})();

/* ---------- checkout ---------- */
var orderMode = 'delivery';
function renderSummary(){
  var box=document.getElementById('sumItems'); if(!box) return;
  if (!cart.length){
    box.innerHTML='<div class="emptyState">🛒 Cart khali hai.<br><a href="menu.html" style="color:var(--red);font-weight:700">Menu se order karein →</a></div>';
  } else {
    box.innerHTML = cart.map(function(i){
      var opts=[i.size].concat(i.addons.map(function(a){
        var ad=ADDONS.filter(function(x){return x.id===a;})[0]; return ad?ad.n:a;
      })).join(' · ');
      return '<div class="sumItem"><img src="'+i.img+'" alt=""><div class="si"><b>'+esc(i.name)+' × '+i.qty+'</b>'
        +'<span>'+esc(opts)+'</span></div><b>'+rs(i.unit*i.qty)+'</b></div>';
    }).join('');
  }
  var t=totals(orderMode);
  var set=function(id,v){var el=document.getElementById(id); if(el) el.textContent=v;};
  set('sumSub', rs(t.sub));
  var dr=document.getElementById('sumDiscRow');
  if (dr){ dr.style.display=t.discount?'flex':'none'; set('sumDisc','− '+rs(t.discount)); }
  set('sumFee', t.sub===0?'—':(t.fee===0?'FREE 🎉':rs(t.fee)));
  set('sumTotal', rs(t.total));
}
(function(){
  var form=document.getElementById('checkoutForm'); if(!form) return;
  var modeBtns=document.querySelectorAll('[data-mode]');
  modeBtns.forEach(function(b){
    b.onclick=function(){
      orderMode=b.dataset.mode;
      modeBtns.forEach(function(x){x.classList.toggle('on',x===b);});
      document.getElementById('addrFields').style.display = orderMode==='delivery'?'block':'none';
      document.getElementById('payLabel').textContent =
        orderMode==='delivery' ? '💵 Cash on Delivery' : '💵 Pay at Pickup';
      renderSummary();
    };
  });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (!cart.length){ toast('🛒 Pehle cart mein kuch dalein'); return; }
    var name=document.getElementById('fName').value.trim();
    var mobile=document.getElementById('fMobile').value.trim();
    var wa=document.getElementById('fWhatsapp').value.trim() || mobile;
    var address=document.getElementById('fAddress').value.trim();
    var area=document.getElementById('fArea').value.trim();
    var city=document.getElementById('fCity').value;
    var notes=document.getElementById('fNotes').value.trim();
    if (name.length<3){ toast('⚠️ Apna naam likhein'); return; }
    if (mobile.replace(/\D/g,'').length<10){ toast('⚠️ Sahi mobile number likhein'); return; }
    if (orderMode==='delivery' && address.length<8){ toast('⚠️ Mukammal delivery address likhein'); return; }
    /* re-validate prices from product data */
    cart.forEach(function(i){
      var p=prodById(i.id); if(!p) return;
      var s=sizesFor(p).filter(function(x){return x.n===i.size;})[0];
      var u=s?s.price:p.p;
      i.addons.forEach(function(a){
        var ad=ADDONS.filter(function(x){return x.id===a;})[0];
        if(ad) u+=ad.p;
      });
      i.unit=u;
    });
    var t=totals(orderMode);
    if (SETTINGS.minOrder && t.sub < SETTINGS.minOrder){
      toast('⚠️ Kam az kam order '+rs(SETTINGS.minOrder)+' hai'); return;
    }
    var code='MP-'+Math.random().toString(36).slice(2,8).toUpperCase();
    var now=new Date();
    var order={
      code:code, name:name, mobile:mobile, whatsapp:wa,
      address:orderMode==='delivery'?address:'Pickup from branch',
      area:area, city:city, mode:orderMode, notes:notes,
      payment:orderMode==='delivery'?'Cash on Delivery':'Pay at Pickup',
      items:cart.map(function(i){return {id:i.id,name:i.name,size:i.size,addons:i.addons,unit:i.unit,qty:i.qty};}),
      subtotal:t.sub, discount:t.discount, deliveryFee:t.fee, total:t.total,
      coupon:appliedCoupon||'', status:'Pending',
      history:[{status:'Pending', at:now.toISOString()}],
      createdAt:now.toISOString()
    };
    var btn=document.getElementById('placeOrderBtn');
    btn.disabled=true; btn.textContent='⏳ Order save ho raha hai...';
    function finish(saved){
      var lines=order.items.map(function(i){
        var opts=[i.size].concat(i.addons.map(function(a){
          var ad=ADDONS.filter(function(x){return x.id===a;})[0]; return ad?ad.n:a;
        })).join(', ');
        return '• '+i.name+' ('+opts+') x'+i.qty+' = '+rs(i.unit*i.qty);
      });
      var msg='Assalamualaikum Mr. Pizza! Mera order confirm karein:\n'
        +'Order No: '+code+'\nNaam: '+name+'\nMobile: '+mobile+'\n'
        +(orderMode==='delivery' ? 'Address: '+address+(area?', '+area:'')+', '+city+'\n' : 'Pickup order\n')
        +lines.join('\n')+'\n'
        +(t.discount?'Discount: − '+rs(t.discount)+'\n':'')
        +'Delivery: '+(t.fee===0?'FREE':rs(t.fee))+'\nTotal: '+rs(t.total)
        +'\nPayment: '+order.payment
        +(notes?'\nNote: '+notes:'');
      var waLink='https://wa.me/'+SETTINGS.whatsapp+'?text='+encodeURIComponent(msg);
      document.getElementById('checkoutMain').style.display='none';
      var sb=document.getElementById('successBox');
      sb.style.display='block';
      document.getElementById('successCode').textContent=code;
      document.getElementById('successInfo').innerHTML =
        esc(name)+' · '+rs(t.total)+' · '+esc(order.payment)
        + (saved?'':'<br><span style="color:var(--red)">Note: order online save nahi ho saka — WhatsApp par zaroor confirm karein.</span>');
      document.getElementById('waConfirmBtn').href=waLink;
      document.getElementById('trackLink').href='track.html?code='+code;
      cart=[]; appliedCoupon=null; saveCart(); renderCart();
      window.scrollTo({top:0,behavior:'smooth'});
    }
    if (db){
      db.collection('mrpizza_orders').doc(code).set(order)
        .then(function(){ finish(true); })
        .catch(function(){ finish(false); });
    } else finish(false);
  });
})();

/* ---------- track order ---------- */
(function(){
  var form=document.getElementById('trackForm'); if(!form) return;
  var params=new URLSearchParams(location.search);
  if (params.get('code')) document.getElementById('tCode').value=params.get('code');
  var STEPS=['Pending','Accepted','Preparing','Ready','Out for Delivery','Delivered'];
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var code=document.getElementById('tCode').value.trim().toUpperCase();
    var phone=document.getElementById('tPhone').value.replace(/\D/g,'').slice(-4);
    var box=document.getElementById('trackResult');
    if (!code || phone.length<4){ toast('⚠️ Order number aur mobile ke aakhri 4 number likhein'); return; }
    box.innerHTML='<div class="emptyState">⏳ Order dhoond rahe hain...</div>';
    if (!db){ box.innerHTML='<div class="emptyState">Service abhi available nahi.</div>'; return; }
    db.collection('mrpizza_orders').doc(code).get().then(function(s){
      if (!s.exists){ box.innerHTML='<div class="emptyState">❌ Ye order number nahi mila.<br>Code dobara check karein.</div>'; return; }
      var o=s.data();
      if (String(o.mobile).replace(/\D/g,'').slice(-4)!==phone){
        box.innerHTML='<div class="emptyState">❌ Mobile number match nahi hua.</div>'; return;
      }
      var hist={};
      (o.history||[]).forEach(function(h){ hist[h.status]=h.at; });
      var curIdx=STEPS.indexOf(o.status);
      var tl;
      if (o.status==='Cancelled'){
        tl='<div class="emptyState" style="color:var(--red)"><b>❌ Ye order cancel ho gaya hai.</b><br>Details ke liye branch par call karein.</div>';
      } else {
        tl='<div class="timeline">'+STEPS.map(function(st,i){
          var cls=i<curIdx?'done':(i===curIdx?'now done':'');
          var when=hist[st]?new Date(hist[st]).toLocaleString('en-PK',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'';
          return '<div class="tlStep '+cls+'"><div class="tlDot">'+(i<=curIdx?'✓':'•')+'</div>'
            +'<div><b>'+st+'</b><span>'+when+'</span></div></div>';
        }).join('')+'</div>';
      }
      box.innerHTML='<div style="text-align:center"><div class="orderCode">'+esc(o.code)+'</div>'
        +'<p style="color:var(--mut);font-size:13.5px">'+esc(o.name)+' · '+rs(o.total)+' · '+esc(o.payment)+'</p></div>'
        + tl
        + '<div style="border-top:1.5px dashed var(--line);padding-top:14px">'
        + o.items.map(function(i){return '<div class="sumRow"><span>'+esc(i.name)+' × '+i.qty+'</span><b>'+rs(i.unit*i.qty)+'</b></div>';}).join('')
        + '<div class="sumRow total"><span>Total</span><span>'+rs(o.total)+'</span></div></div>';
    }).catch(function(){
      box.innerHTML='<div class="emptyState">❌ Order load nahi ho saka. Dobara try karein.</div>';
    });
  });
})();

/* ---------- admin ---------- */
(function(){
  var root=document.getElementById('adminRoot'); if(!root) return;
  var ADMIN_EMAIL='asimdigitalhub.pk@gmail.com';
  var loginBox=document.getElementById('adminLogin'), panel=document.getElementById('adminPanel');
  document.getElementById('adminLoginBtn').onclick=function(){
    if (!auth){ toast('Firebase load nahi hua'); return; }
    var provider=new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider).catch(function(e){ toast('Login fail: '+e.message); });
  };
  document.getElementById('adminLogout').onclick=function(){ auth.signOut(); };
  if (auth) auth.onAuthStateChanged(function(user){
    if (user && user.email===ADMIN_EMAIL){
      loginBox.style.display='none'; panel.style.display='block';
      document.getElementById('adminEmail').textContent=user.email;
      loadAdmin('dashboard');
    } else if (user){
      toast('⛔ Ye account admin nahi hai');
      auth.signOut();
    } else {
      loginBox.style.display='block'; panel.style.display='none';
    }
  });
  var tabs=document.querySelectorAll('[data-atab]');
  tabs.forEach(function(b){
    b.onclick=function(){
      tabs.forEach(function(x){x.classList.toggle('on',x===b);});
      loadAdmin(b.dataset.atab);
    };
  });
  var body=document.getElementById('adminBody');
  function loadAdmin(tab){
    body.innerHTML='<div class="emptyState">⏳ Load ho raha hai...</div>';
    if (tab==='dashboard') adminDashboard();
    if (tab==='orders') adminOrders();
    if (tab==='products') adminProducts();
    if (tab==='coupons') adminCoupons();
    if (tab==='settings') adminSettings();
  }
  function fetchOrders(){
    return db.collection('mrpizza_orders').orderBy('createdAt','desc').limit(200).get()
      .then(function(s){ return s.docs.map(function(d){return d.data();}); });
  }
  function adminDashboard(){
    fetchOrders().then(function(orders){
      var today=new Date().toISOString().slice(0,10);
      var todays=orders.filter(function(o){return (o.createdAt||'').slice(0,10)===today;});
      var rev=orders.filter(function(o){return o.status!=='Cancelled';})
                    .reduce(function(a,o){return a+(o.total||0);},0);
      var trev=todays.filter(function(o){return o.status!=='Cancelled';})
                     .reduce(function(a,o){return a+(o.total||0);},0);
      var pending=orders.filter(function(o){return o.status==='Pending';}).length;
      var counts={};
      orders.forEach(function(o){(o.items||[]).forEach(function(i){counts[i.name]=(counts[i.name]||0)+i.qty;});});
      var top=Object.keys(counts).sort(function(a,b){return counts[b]-counts[a];}).slice(0,5);
      body.innerHTML='<div class="statCards">'
        +'<div class="statCard"><small>Total Orders</small><b>'+orders.length+'</b></div>'
        +'<div class="statCard"><small>Aaj Ke Orders</small><b>'+todays.length+'</b></div>'
        +'<div class="statCard"><small>Total Revenue</small><b>'+rs(rev)+'</b></div>'
        +'<div class="statCard"><small>Aaj Ki Revenue</small><b>'+rs(trev)+'</b></div>'
        +'</div>'
        +'<div class="panel" style="margin-bottom:20px"><h3>Pending Orders: <span>'+pending+'</span></h3>'
        +'<p style="color:var(--mut);font-size:14px">Naye orders ko Orders tab se Accept karein.</p></div>'
        +'<div class="panel"><h3>Best Selling <span>Items</span></h3>'
        +(top.length? top.map(function(n){return '<div class="sumRow"><span>'+esc(n)+'</span><b>'+counts[n]+' sold</b></div>';}).join('')
                    : '<p style="color:var(--mut)">Abhi koi order nahi aya.</p>')
        +'</div>';
    }).catch(function(e){ body.innerHTML='<div class="emptyState">Orders load nahi hue: '+esc(e.message)+'</div>'; });
  }
  var NEXT={Pending:['Accepted','Cancelled'],Accepted:['Preparing','Cancelled'],
            Preparing:['Ready','Cancelled'],Ready:['Out for Delivery','Delivered'],
            'Out for Delivery':['Delivered'],Delivered:[],Cancelled:[]};
  function adminOrders(){
    fetchOrders().then(function(orders){
      if (!orders.length){ body.innerHTML='<div class="emptyState">📭 Abhi koi order nahi aya.</div>'; return; }
      body.innerHTML=orders.map(function(o){
        var pillCls=o.status==='Delivered'?'green':(o.status==='Cancelled'?'red':'');
        var items=(o.items||[]).map(function(i){
          return esc(i.name)+' ('+esc(i.size)+') × '+i.qty+' = '+rs(i.unit*i.qty);
        }).join('<br>');
        var btns=(NEXT[o.status]||[]).map(function(st){
          return '<button data-status="'+st+'" data-code="'+o.code+'">'+st+'</button>';
        }).join('');
        return '<div class="orderCard"><div class="ocHead"><span class="ocCode">'+esc(o.code)+'</span>'
          +'<span class="statusPill '+pillCls+'">'+esc(o.status)+'</span>'
          +'<span style="color:var(--mut);font-size:12.5px">'+new Date(o.createdAt).toLocaleString('en-PK')+'</span>'
          +'<b style="margin-left:auto">'+rs(o.total)+'</b></div>'
          +'<div class="ocBody"><b>'+esc(o.name)+'</b> · '+esc(o.mobile)
          +' · '+esc(o.mode)+' · '+esc(o.payment)+'<br>'+esc(o.address)+(o.area?', '+esc(o.area):'')+', '+esc(o.city)
          +(o.notes?'<br>Note: '+esc(o.notes):'')
          +'<br>'+items
          +(o.discount?'<br>Discount: − '+rs(o.discount):'')
          +'<br>Delivery: '+(o.deliveryFee===0?'FREE':rs(o.deliveryFee))+'</div>'
          +'<div class="ocBtns">'+btns
          +'<button data-print="'+o.code+'">🖨️ Print</button></div></div>';
      }).join('');
      body.onclick=function(e){
        var sb=e.target.closest('[data-status]');
        if (sb){
          var code=sb.dataset.code, st=sb.dataset.status;
          var ref=db.collection('mrpizza_orders').doc(code);
          ref.get().then(function(s){
            var o=s.data(); var hist=o.history||[];
            hist.push({status:st, at:new Date().toISOString()});
            return ref.update({status:st, history:hist});
          }).then(function(){ toast('✅ '+code+' → '+st); adminOrders(); })
            .catch(function(err){ toast('❌ '+err.message); });
          return;
        }
        var pb=e.target.closest('[data-print]');
        if (pb){
          var o=orders.filter(function(x){return x.code===pb.dataset.print;})[0];
          var w=window.open('','_blank');
          w.document.write('<pre style="font-family:monospace;font-size:15px">MR. PIZZA\nOrder: '+o.code
            +'\n'+o.name+' · '+o.mobile+'\n'+o.address+', '+o.city+'\n\n'
            +o.items.map(function(i){return i.name+' ('+i.size+') x'+i.qty+'  '+rs(i.unit*i.qty);}).join('\n')
            +'\n\nTotal: '+rs(o.total)+'\n'+o.payment+'</pre>');
          w.document.close(); w.print();
        }
      };
    }).catch(function(e){ body.innerHTML='<div class="emptyState">Orders load nahi hue: '+esc(e.message)+'</div>'; });
  }
  function adminProducts(){
    db.collection('mrpizza_products').get().then(function(s){
      var list=s.docs.map(function(d){var x=d.data(); x.id=d.id; return x;});
      var seedBtn=list.length?'':'<div class="panel" style="margin-bottom:18px"><h3>Menu <span>Seed Karein</span></h3>'
        +'<p style="color:var(--mut);font-size:14px;margin-bottom:14px">Abhi database mein products nahi hain — website built-in menu dikha rahi hai. Ek click se saara menu database mein daal dein, phir yahan se edit karein.</p>'
        +'<button class="bigBtn" id="seedBtn" style="max-width:340px">📥 Menu Database Mein Dalein</button></div>';
      body.innerHTML=seedBtn
        +'<div class="panel" style="margin-bottom:18px"><h3>Naya Product <span>Add Karein</span></h3>'
        +'<div class="fRow"><div class="fGroup"><label>Naam</label><input id="npName"></div>'
        +'<div class="fGroup"><label>Price (Rs.)</label><input id="npPrice" type="number"></div></div>'
        +'<div class="fRow"><div class="fGroup"><label>Category</label><select id="npCat">'
        +CATS.slice(1).map(function(c){return '<option value="'+c.id+'">'+c.n+'</option>';}).join('')
        +'</select></div><div class="fGroup"><label>Image URL</label><input id="npImg" placeholder="https://..."></div></div>'
        +'<div class="fGroup"><label>Description</label><input id="npDesc"></div>'
        +'<button class="bigBtn" id="npAdd" style="max-width:300px">➕ Product Add Karein</button></div>'
        + list.map(function(p){
            return '<div class="prodRow"><img src="'+(p.imgUrl||IMG+(p.img||''))+'" alt="">'
              +'<div class="pi"><b>'+esc(p.n)+'</b><span>'+esc(p.c)+' · '+rs(p.p)
              +(p.available===false?' · ❌ Band hai':'')+'</span></div>'
              +'<button class="miniBtn" data-edit="'+p.id+'">✏️ Price</button>'
              +'<button class="miniBtn" data-toggle="'+p.id+'">'+(p.available===false?'✅ On':'⏸️ Off')+'</button>'
              +'<button class="miniBtn red" data-del="'+p.id+'">🗑️</button></div>';
          }).join('');
      var seed=document.getElementById('seedBtn');
      if (seed) seed.onclick=function(){
        seed.disabled=true; seed.textContent='⏳ Daal rahe hain...';
        var batch=db.batch();
        MENU.forEach(function(m){
          batch.set(db.collection('mrpizza_products').doc(m.id),
            {n:m.n,p:m.p,c:m.c,img:m.img,imgUrl:m.imgUrl,d:m.d,b:m.b||'',r:m.r,best:!!m.best,available:true});
        });
        batch.commit().then(function(){ toast('✅ Menu database mein chala gaya'); adminProducts(); })
          .catch(function(e){ toast('❌ '+e.message); seed.disabled=false; });
      };
      document.getElementById('npAdd').onclick=function(){
        var n=document.getElementById('npName').value.trim();
        var p=Number(document.getElementById('npPrice').value);
        if(!n||!p){ toast('⚠️ Naam aur price likhein'); return; }
        db.collection('mrpizza_products').add({
          n:n,p:p,c:document.getElementById('npCat').value,
          imgUrl:document.getElementById('npImg').value.trim()||IMG+'mr-pizza-special.jpg',
          d:document.getElementById('npDesc').value.trim(),r:'4.8',best:false,available:true
        }).then(function(){ toast('✅ Product add ho gaya'); adminProducts(); })
          .catch(function(e){ toast('❌ '+e.message); });
      };
      body.onclick=function(e){
        var ed=e.target.closest('[data-edit]'), tg=e.target.closest('[data-toggle]'), dl=e.target.closest('[data-del]');
        if (ed){
          var cur=list.filter(function(x){return x.id===ed.dataset.edit;})[0];
          var np=prompt(cur.n+' ki nayi price (Rs.):', cur.p);
          if (np && Number(np)>0)
            db.collection('mrpizza_products').doc(cur.id).update({p:Number(np)})
              .then(function(){ toast('✅ Price update ho gayi'); adminProducts(); });
        }
        if (tg){
          var p2=list.filter(function(x){return x.id===tg.dataset.toggle;})[0];
          db.collection('mrpizza_products').doc(p2.id).update({available:p2.available===false})
            .then(function(){ adminProducts(); });
        }
        if (dl && confirm('Ye product delete kar dein?'))
          db.collection('mrpizza_products').doc(dl.dataset.del).delete()
            .then(function(){ toast('🗑️ Delete ho gaya'); adminProducts(); });
      };
    }).catch(function(e){ body.innerHTML='<div class="emptyState">Products load nahi hue: '+esc(e.message)+'</div>'; });
  }
  function adminCoupons(){
    db.collection('mrpizza_coupons').get().then(function(s){
      var list=s.docs.map(function(d){var x=d.data(); x.id=d.id; return x;});
      body.innerHTML='<div class="panel" style="margin-bottom:18px"><h3>Naya Coupon <span>Banayein</span></h3>'
        +'<div class="fRow"><div class="fGroup"><label>Code</label><input id="cpCode" placeholder="EID20"></div>'
        +'<div class="fGroup"><label>Type</label><select id="cpType">'
        +'<option value="percent">Percent % OFF</option><option value="fixed">Fixed Rs. OFF</option>'
        +'<option value="freedel">Free Delivery</option></select></div></div>'
        +'<div class="fRow"><div class="fGroup"><label>Value (% ya Rs.)</label><input id="cpVal" type="number"></div>'
        +'<div class="fGroup"><label>Min Order (Rs.)</label><input id="cpMin" type="number" value="0"></div></div>'
        +'<button class="bigBtn" id="cpAdd" style="max-width:300px">🎟️ Coupon Banayein</button></div>'
        +(list.length? list.map(function(c){
            return '<div class="prodRow"><div class="pi"><b>'+esc(c.code)+'</b><span>'
              +(c.type==='percent'?c.value+'% OFF':c.type==='fixed'?rs(c.value)+' OFF':'Free Delivery')
              +' · Min '+rs(c.min||0)+(c.active===false?' · ❌ Band':'')+'</span></div>'
              +'<button class="miniBtn" data-ctoggle="'+c.id+'">'+(c.active===false?'✅ On':'⏸️ Off')+'</button>'
              +'<button class="miniBtn red" data-cdel="'+c.id+'">🗑️</button></div>';
          }).join('')
          : '<div class="emptyState">Abhi database mein coupon nahi — website WELCOME10 aur FREEDEL chala rahi hai.</div>');
      document.getElementById('cpAdd').onclick=function(){
        var code=document.getElementById('cpCode').value.trim().toUpperCase();
        if(!code){ toast('⚠️ Code likhein'); return; }
        db.collection('mrpizza_coupons').doc(code).set({
          code:code, type:document.getElementById('cpType').value,
          value:Number(document.getElementById('cpVal').value)||0,
          min:Number(document.getElementById('cpMin').value)||0, active:true
        }).then(function(){ toast('✅ Coupon ban gaya'); adminCoupons(); })
          .catch(function(e){ toast('❌ '+e.message); });
      };
      body.onclick=function(e){
        var tg=e.target.closest('[data-ctoggle]'), dl=e.target.closest('[data-cdel]');
        if (tg){
          var c=list.filter(function(x){return x.id===tg.dataset.ctoggle;})[0];
          db.collection('mrpizza_coupons').doc(c.id).update({active:c.active===false})
            .then(function(){ adminCoupons(); });
        }
        if (dl && confirm('Coupon delete kar dein?'))
          db.collection('mrpizza_coupons').doc(dl.dataset.cdel).delete()
            .then(function(){ adminCoupons(); });
      };
    }).catch(function(e){ body.innerHTML='<div class="emptyState">Coupons load nahi hue: '+esc(e.message)+'</div>'; });
  }
  function adminSettings(){
    body.innerHTML='<div class="panel" style="max-width:640px"><h3>Website <span>Settings</span></h3>'
      +'<div class="fGroup"><label>Restaurant WhatsApp Number (92 se shuru)</label><input id="stWa" value="'+esc(SETTINGS.whatsapp)+'"></div>'
      +'<div class="fRow"><div class="fGroup"><label>Delivery Fee (Rs.)</label><input id="stFee" type="number" value="'+SETTINGS.deliveryFee+'"></div>'
      +'<div class="fGroup"><label>Free Delivery Threshold (Rs.)</label><input id="stFree" type="number" value="'+SETTINGS.freeThreshold+'"></div></div>'
      +'<div class="fGroup"><label>Minimum Order (Rs.)</label><input id="stMin" type="number" value="'+(SETTINGS.minOrder||0)+'"></div>'
      +'<button class="bigBtn" id="stSave" style="max-width:300px">💾 Settings Save Karein</button></div>';
    document.getElementById('stSave').onclick=function(){
      var data={
        whatsapp:document.getElementById('stWa').value.replace(/\D/g,''),
        deliveryFee:Number(document.getElementById('stFee').value)||0,
        freeThreshold:Number(document.getElementById('stFree').value)||999,
        minOrder:Number(document.getElementById('stMin').value)||0
      };
      db.collection('mrpizza_settings').doc('config').set(data,{merge:true})
        .then(function(){ Object.assign(SETTINGS,data); toast('✅ Settings save ho gayin'); })
        .catch(function(e){ toast('❌ '+e.message); });
    };
  }
})();

/* ---------- init ---------- */
renderCart();
renderCatalog();
renderSummary();
loadLiveData(function(){ renderCart(); renderCatalog(); renderSummary(); });
