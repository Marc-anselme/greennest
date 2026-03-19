/* ==========================================
   PRODUCTS DATA
   ========================================== */
const CART_SVG='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>';
const CHECK_SVG='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

const products=[
  /* ── TROPICALES ── */
  {id:1, name:'Philodendron',       categorie:'tropical',      lumiere:'faible',  soin:'debutant',     price:24.99, old:34,  img:'https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Bestseller', label:'Tropical · Faible luminosité'},
  {id:2, name:'Monstera Deliciosa', categorie:'tropical',      lumiere:'moyenne', soin:'debutant',     price:19.99,         img:'https://images.pexels.com/photos/5695171/pexels-photo-5695171.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Nouveau',    label:'Tropical · Luminosité moyenne'},
  {id:3, name:'Ficus Lyrata',       categorie:'tropical',      lumiere:'forte',   soin:'intermediaire',price:44.99,         img:'https://images.pexels.com/photos/6896167/pexels-photo-6896167.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Populaire',  label:'Tropical · Forte luminosité'},
  {id:4, name:'Plante ZZ',          categorie:'tropical',      lumiere:'faible',  soin:'debutant',     price:29.99, old:38,  img:'https://images.pexels.com/photos/4503273/pexels-photo-4503273.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Tropical · Très facile'},
  {id:5, name:'Caoutchouc',         categorie:'tropical',      lumiere:'moyenne', soin:'debutant',     price:36.99, old:45,  img:'https://images.pexels.com/photos/1002703/pexels-photo-1002703.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Tropical · Feuillage audacieux'},
  {id:6, name:'Pothos Doré',        categorie:'tropical',      lumiere:'faible',  soin:'debutant',     price:11.99,         img:'https://images.pexels.com/photos/2263986/pexels-photo-2263986.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Tropical · Très facile'},
  {id:7, name:'Palmier Areca',      categorie:'tropical',      lumiere:'forte',   soin:'intermediaire',price:52.99,         img:'https://images.pexels.com/photos/6913059/pexels-photo-6913059.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Nouveau',    label:'Tropical · Forte luminosité'},
  {id:8, name:'Calathea Orbifolia', categorie:'tropical',      lumiere:'faible',  soin:'expert',       price:34.99, old:42,  img:'https://images.pexels.com/photos/4751969/pexels-photo-4751969.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Tropical · Faible luminosité'},

  /* ── SUCCULENTES ── */
  {id:9,  name:'Aloe Vera',          categorie:'succulente',    lumiere:'forte',   soin:'debutant',     price:12.99,         img:'https://images.pexels.com/photos/4505161/pexels-photo-4505161.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Succulente · Très facile'},
  {id:10, name:'Mix Cactus',         categorie:'succulente',    lumiere:'forte',   soin:'debutant',     price:9.99,          img:'https://images.pexels.com/photos/1407305/pexels-photo-1407305.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Nouveau',    label:'Cactus · Soin minimal'},
  {id:11, name:'Echeveria Rosette',  categorie:'succulente',    lumiere:'forte',   soin:'debutant',     price:8.99,          img:'https://images.pexels.com/photos/1581905/pexels-photo-1581905.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Succulente · Très facile'},
  {id:12, name:'Haworthia',          categorie:'succulente',    lumiere:'faible',  soin:'debutant',     price:14.99,         img:'https://images.pexels.com/photos/4750271/pexels-photo-4750271.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Succulente · Faible luminosité'},
  {id:13, name:'Cactus Cereus',      categorie:'succulente',    lumiere:'forte',   soin:'debutant',     price:18.99, old:24,  img:'https://images.pexels.com/photos/1647988/pexels-photo-1647988.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Bestseller', label:'Cactus · Soin minimal'},
  {id:14, name:'Lithops',            categorie:'succulente',    lumiere:'forte',   soin:'intermediaire',price:11.99,         img:'https://images.pexels.com/photos/4505416/pexels-photo-4505416.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Rare',       label:'Succulente · Plante caillou'},
  {id:15, name:'Sempervivum',        categorie:'succulente',    lumiere:'forte',   soin:'debutant',     price:7.99,          img:'https://images.pexels.com/photos/4750185/pexels-photo-4750185.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Succulente · Résistante au gel'},
  {id:16, name:'Agave Bleue',        categorie:'succulente',    lumiere:'forte',   soin:'debutant',     price:22.99,         img:'https://images.pexels.com/photos/1440727/pexels-photo-1440727.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Nouveau',    label:'Agave · Grande taille'},

  /* ── FLEURIES ── */
  {id:17, name:'Orchidée Phalaenopsis',categorie:'fleurie',    lumiere:'forte',   soin:'intermediaire',price:38.99, old:48,  img:'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=400',   badge:'Bestseller', label:'Fleurie · Forte luminosité'},
  {id:18, name:'Anthurium Rouge',     categorie:'fleurie',      lumiere:'moyenne', soin:'intermediaire',price:32.99,         img:'https://images.pexels.com/photos/7663976/pexels-photo-7663976.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Fleurie · Luminosité moyenne'},
  {id:19, name:'Broméliacée',         categorie:'fleurie',      lumiere:'moyenne', soin:'debutant',     price:27.99,         img:'https://images.pexels.com/photos/4751972/pexels-photo-4751972.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Nouveau',    label:'Fleurie · Colorée'},
  {id:20, name:'Spath de Paix',       categorie:'fleurie',      lumiere:'faible',  soin:'debutant',     price:19.99,         img:'https://images.pexels.com/photos/3571563/pexels-photo-3571563.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Fleurie · Faible luminosité'},
  {id:21, name:'Bégonia Rex',         categorie:'fleurie',      lumiere:'moyenne', soin:'intermediaire',price:16.99, old:22,  img:'https://images.pexels.com/photos/5468027/pexels-photo-5468027.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Fleurie · Feuillage décoratif'},
  {id:22, name:'Cyclamen',            categorie:'fleurie',      lumiere:'forte',   soin:'intermediaire',price:14.99,         img:'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Saison',     label:'Fleurie · Printemps'},
  {id:23, name:'Flamant Rose',        categorie:'fleurie',      lumiere:'moyenne', soin:'intermediaire',price:29.99, old:36,  img:'https://images.pexels.com/photos/7663976/pexels-photo-7663976.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Fleurie · Longue floraison'},
  {id:24, name:'Jasmin Parfumé', categorie:'fleurie',      lumiere:'forte',   soin:'expert',       price:24.99,         img:'https://images.pexels.com/photos/4751972/pexels-photo-4751972.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Parfumée',   label:'Fleurie · Très parfumée'},

  /* ── PURIFICATRICES ── */
  {id:25, name:'Sansevieria',         categorie:'purificatrice', lumiere:'faible',  soin:'debutant',     price:22.99,         img:'https://images.pexels.com/photos/2123482/pexels-photo-2123482.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Purificatrice · Très facile'},
  {id:26, name:'Chlorophytum',        categorie:'purificatrice', lumiere:'moyenne', soin:'debutant',     price:13.99,         img:'https://images.pexels.com/photos/4751978/pexels-photo-4751978.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Bestseller', label:'Purificatrice · Pet Friendly'},
  {id:27, name:'Dracaena Marginata',  categorie:'purificatrice', lumiere:'faible',  soin:'debutant',     price:31.99, old:39,  img:'https://images.pexels.com/photos/6913076/pexels-photo-6913076.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Purificatrice · Faible luminosité'},
  {id:28, name:'Ficus Benjamin',      categorie:'purificatrice', lumiere:'forte',   soin:'intermediaire',price:28.99,         img:'https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Nouveau',    label:'Purificatrice · Forte luminosité'},
  {id:29, name:'Lierre Grimpant',     categorie:'purificatrice', lumiere:'faible',  soin:'debutant',     price:10.99,         img:'https://images.pexels.com/photos/3097770/pexels-photo-3097770.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Purificatrice · Retombante'},
  {id:30, name:'Arbre de Bambou',     categorie:'purificatrice', lumiere:'faible',  soin:'debutant',     price:39.99, old:48,  img:'https://images.pexels.com/photos/4503273/pexels-photo-4503273.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Populaire',  label:'Purificatrice · Grand format'},
  {id:31, name:'Boston Fern',         categorie:'purificatrice', lumiere:'moyenne', soin:'intermediaire',price:17.99,         img:'https://images.pexels.com/photos/4751969/pexels-photo-4751969.jpeg?auto=compress&cs=tinysrgb&w=400',                      label:'Purificatrice · Humidité'},
  {id:32, name:'Gerbera Daisy',       categorie:'purificatrice', lumiere:'forte',   soin:'intermediaire',price:15.99,         img:'https://images.pexels.com/photos/7663976/pexels-photo-7663976.jpeg?auto=compress&cs=tinysrgb&w=400',  badge:'Fleurie',    label:'Purificatrice · Colorée'},
];

function card(p){
  return`<div class="product-card">
    <div class="product-img-wrap">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      ${p.badge?`<span class="product-badge">${p.badge}</span>`:''}
    </div>
    <div class="product-info">
      <div class="product-name">${p.name}</div>
      <div class="product-category">${p.label||p.cat}</div>
      <div class="product-footer">
        <div>
          <span class="product-price">$${p.price.toFixed(2)}</span>
          ${p.old?`<span class="product-price-old">$${p.old}</span>`:''}
        </div>
        <button class="add-btn" onclick="addToCart(${p.id},this)" title="Ajouter au panier">${CART_SVG}</button>
      </div>
    </div>
  </div>`;
}

// Home: show 8 varied products (2 per category)
const homeIds=[1,3,9,11,17,19,25,27];
document.getElementById('home-products').innerHTML=
  homeIds.map(id=>card(products.find(p=>p.id===id))).join('');

// Shop: render with active filter state
let activeCategory='all';
let activeLight='all';
let activeSoin='all';
let activeMaxPrice=100;

function renderShop(){
  const filtered=products.filter(p=>{
    if(activeCategory!=='all' && p.categorie!==activeCategory) return false;
    if(activeLight!=='all' && p.lumiere!==activeLight) return false;
    if(activeSoin!=='all' && p.soin!==activeSoin) return false;
    if(p.price>activeMaxPrice) return false;
    return true;
  });
  const grid=document.getElementById('shop-products');
  if(filtered.length===0){
    grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--text-light);"><div style="font-size:2.5rem;margin-bottom:1rem;">🌱</div><p>Aucune plante ne correspond à ces filtres.</p><button class="btn-outline" style="margin-top:1rem;" onclick="resetFilters()">Réinitialiser les filtres</button></div>';
  } else {
    grid.innerHTML=filtered.map(card).join('');
  }
  // Update count
  const countEl=document.getElementById('shopCount');
  if(countEl) countEl.textContent=filtered.length+' plante'+(filtered.length>1?'s':'');
}

function resetFilters(){
  activeCategory='all';activeLight='all';activeSoin='all';activeMaxPrice=100;
  // Reset tab buttons
  document.querySelectorAll('#shopTabs .tab-btn').forEach(b=>b.classList.remove('active'));
  document.querySelector('#shopTabs .tab-btn').classList.add('active');
  // Reset checkboxes
  document.querySelectorAll('.filter-cb').forEach(cb=>cb.checked=false);
  document.querySelectorAll('.filter-light-cb').forEach(cb=>cb.checked=false);
  document.querySelectorAll('.filter-soin-cb').forEach(cb=>cb.checked=false);
  // Reset price
  const pr=document.getElementById('shopPriceRange');
  if(pr){pr.value=100;document.getElementById('shopPriceLabel').textContent="Jusqu'à $100";}
  renderShop();
}

renderShop();

/* ==========================================
   CART SYSTEM
   ========================================== */
let cart=[];

function openCart(){
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeCart(){
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
  document.body.style.overflow='';
}

function addToCart(productId, btn){
  const p=products.find(x=>x.id===productId);
  if(!p) return;
  const existing=cart.find(x=>x.id===productId);
  if(existing){
    existing.qty++;
  } else {
    cart.push({...p, qty:1});
  }
  updateCartUI();
  // Button feedback
  const orig=btn.innerHTML;
  btn.innerHTML=CHECK_SVG;
  btn.style.background='var(--green-bright)';
  btn.style.color='white';
  setTimeout(()=>{btn.innerHTML=orig;btn.style.background='';btn.style.color='';},1200);
  // Open cart
  openCart();
}

function removeFromCart(productId){
  cart=cart.filter(x=>x.id!==productId);
  updateCartUI();
}

function changeQty(productId, delta){
  const item=cart.find(x=>x.id===productId);
  if(!item) return;
  item.qty+=delta;
  if(item.qty<=0) removeFromCart(productId);
  else updateCartUI();
}

function updateCartUI(){
  const totalItems=cart.reduce((a,x)=>a+x.qty,0);
  const totalPrice=cart.reduce((a,x)=>a+x.price*x.qty,0);

  // Badge
  const badge=document.getElementById('cartBadge');
  badge.textContent=totalItems;
  badge.classList.toggle('visible',totalItems>0);

  const itemsEl=document.getElementById('cartItems');
  const footerEl=document.getElementById('cartFooter');
  document.getElementById('cartTotal').textContent='$'+totalPrice.toFixed(2);

  if(cart.length===0){
    // Rebuild empty state from scratch — never reference the old emptyEl node
    footerEl.style.display='none';
    itemsEl.innerHTML=`
      <div class="cart-empty" id="cartEmpty">
        <svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        <p>Votre panier est vide.<br>Ajoutez des plantes pour commencer !</p>
      </div>`;
    return;
  }

  footerEl.style.display='block';
  itemsEl.innerHTML=cart.map(item=>`
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Retirer">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
      </button>
    </div>
  `).join('');
}

function checkout(){
  const prenom = document.getElementById('clientPrenom').value.trim();
  const nom    = document.getElementById('clientNom').value.trim();
  const tel    = document.getElementById('clientTel').value.trim();
  const adresse= document.getElementById('clientAdresse').value.trim();

  if(!prenom||!nom||!tel||!adresse){
    // Shake effect on empty fields
    ['clientPrenom','clientNom','clientTel','clientAdresse'].forEach(id=>{
      const el=document.getElementById(id);
      if(!el.value.trim()){
        el.style.borderColor='#e53e3e';
        el.style.background='#fff5f5';
        setTimeout(()=>{el.style.borderColor='var(--green-pale)';el.style.background='var(--green-wash)';},2000);
      }
    });
    return;
  }

  // Build WhatsApp message
  const lignes = cart.map(item =>
    `  • ${item.name} x${item.qty} — $${(item.price*item.qty).toFixed(2)}`
  ).join('\n');
  const total = cart.reduce((a,x)=>a+x.price*x.qty,0);

  const msg =
`🌿 *Nouvelle Commande GreenNest*

👤 *Client :* ${prenom} ${nom}
📞 *Tél :* ${tel}
📍 *Adresse :* ${adresse}

🛒 *Articles commandés :*
${lignes}

💰 *Total : $${total.toFixed(2)}*

---
Merci pour votre commande ! 🌱`;

  const encoded = encodeURIComponent(msg);
  const waURL   = 'https://wa.me/2250797855862?text=' + encoded;

  // Reset cart
  cart=[];
  updateCartUI();
  closeCart();
  // Clear form
  ['clientPrenom','clientNom','clientTel','clientAdresse'].forEach(id=>{
    document.getElementById(id).value='';
  });

  // Open WhatsApp
  window.open(waURL, '_blank');
}

/* ==========================================
   SEARCH OVERLAY SYSTEM
   ========================================== */
function openSearch(){
  document.getElementById('searchOverlay').classList.add('open');
  document.body.style.overflow='hidden';
  setTimeout(()=>document.getElementById('searchMainInput').focus(),80);
}
function closeSearch(){
  document.getElementById('searchOverlay').classList.remove('open');
  document.getElementById('searchResultsPanel').classList.remove('open');
  document.getElementById('searchMainInput').value='';
  document.body.style.overflow='';
}

function handleSearchOverlay(val){
  const panel=document.getElementById('searchResultsPanel');
  const q=val.trim().toLowerCase();
  if(q.length<2){panel.classList.remove('open');return;}
  const matches=products.filter(p=>
    p.name.toLowerCase().includes(q)||
    p.label.toLowerCase().includes(q)||
    p.categorie.toLowerCase().includes(q)
  );
  if(matches.length===0){
    panel.innerHTML='<div class="search-no-result">🌱 Aucune plante trouvée pour <strong>"'+val+'"</strong></div>';
  } else {
    panel.innerHTML=matches.map(p=>`
      <div class="search-result-item">
        <img class="search-result-img" src="${p.img}" alt="${p.name}" loading="lazy">
        <div class="search-result-info">
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-cat">${p.label}</div>
        </div>
        <span class="search-result-price">$${p.price.toFixed(2)}</span>
        <button class="search-result-add" onclick="addToCart(${p.id},this);closeSearch();" title="Ajouter au panier">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        </button>
      </div>
    `).join('');
  }
  panel.classList.add('open');
}

// Mobile search still uses old nav-search-wrap
function triggerSearch(mode='mobile'){
  const val=document.getElementById('mobileSearchInput').value.trim();
  if(!val) return;
  toggleMenu();
  showPage('shop');
  setTimeout(()=>{
    activeCategory='all';
    document.querySelectorAll('#shopTabs .tab-btn').forEach(b=>b.classList.remove('active'));
    document.querySelector('#shopTabs .tab-btn').classList.add('active');
    renderShop();
  },300);
}
function handleSearch(val, mode){
  if(mode==='mobile'){
    const panel=document.getElementById('mobileSearchResults');
    if(!panel) return;
    const q=val.trim().toLowerCase();
    if(q.length<2){panel.classList.remove('open');return;}
    const matches=products.filter(p=>p.name.toLowerCase().includes(q)||p.label.toLowerCase().includes(q));
    panel.innerHTML=matches.length===0
      ?'<div class="search-no-result">Aucun résultat</div>'
      :matches.map(p=>`<div class="search-result-item" onclick="toggleMenu();showPage('shop')"><img class="search-result-img" src="${p.img}"><div class="search-result-info"><div class="search-result-name">${p.name}</div></div><span class="search-result-price">$${p.price.toFixed(2)}</span></div>`).join('');
    panel.classList.add('open');
  }
}
function searchKeydown(e,mode){if(e.key==='Escape'){}};
function closeSearchResults(){};

/* ==========================================
   PAGE NAVIGATION
   ========================================== */
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
  const el=document.getElementById('nav-'+id);
  if(el)el.classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
}

/* ==========================================
   MOBILE MENU
   ========================================== */
function toggleMenu(){
  const menu=document.getElementById('mobileMenu');
  const btn=document.getElementById('hamburgerBtn');
  menu.classList.toggle('open');
  btn.classList.toggle('open');
  document.body.style.overflow=menu.classList.contains('open')?'hidden':'';
}

/* ==========================================
   HOME TABS — filter home grid by category
   ========================================== */
document.querySelectorAll('#homeTabs .tab-btn').forEach(btn=>{
  btn.addEventListener('click',function(){
    document.querySelectorAll('#homeTabs .tab-btn').forEach(b=>b.classList.remove('active'));
    this.classList.add('active');
    const cat = this.textContent.trim().toLowerCase();
    let filtered;
    if(cat.includes('tout') || cat.includes('all')){
      const homeIds=[1,3,9,11,17,19,25,27];
      filtered=homeIds.map(id=>products.find(p=>p.id===id));
    } else if(cat.includes('tropical')){
      filtered=products.filter(p=>p.categorie==='tropical').slice(0,8);
    } else if(cat.includes('succulente') || cat.includes('succulent')){
      filtered=products.filter(p=>p.categorie==='succulente').slice(0,8);
    } else if(cat.includes('purificat')){
      filtered=products.filter(p=>p.categorie==='purificatrice').slice(0,8);
    } else if(cat.includes('pet') || cat.includes('friendly')){
      filtered=products.filter(p=>p.soin==='debutant').slice(0,8);
    } else {
      const homeIds=[1,3,9,11,17,19,25,27];
      filtered=homeIds.map(id=>products.find(p=>p.id===id));
    }
    document.getElementById('home-products').innerHTML=filtered.filter(Boolean).map(card).join('');
  });
});

/* ==========================================
   SHOP TABS — filter shop grid
   ========================================== */
document.querySelectorAll('#shopTabs .tab-btn').forEach(btn=>{
  btn.addEventListener('click',function(){
    document.querySelectorAll('#shopTabs .tab-btn').forEach(b=>b.classList.remove('active'));
    this.classList.add('active');
    activeCategory=this.dataset.cat;
    renderShop();
  });
});

/* ==========================================
   MODAL SYSTEM — guide, blog, newsletter toast
   ========================================== */

// Generic modal
function openModal(titleHTML, bodyHTML){
  let m=document.getElementById('genericModal');
  if(!m){
    m=document.createElement('div');
    m.id='genericModal';
    m.style.cssText='position:fixed;inset:0;z-index:600;display:flex;align-items:center;justify-content:center;padding:1rem;';
    m.innerHTML=`
      <div id="modalBg" style="position:absolute;inset:0;background:rgba(0,0,0,.5);backdrop-filter:blur(4px);" onclick="closeModal()"></div>
      <div id="modalBox" style="position:relative;background:white;border-radius:24px;max-width:640px;width:100%;max-height:85vh;overflow-y:auto;box-shadow:0 24px 80px rgba(0,0,0,.25);animation:modalIn .3s ease;">
        <button onclick="closeModal()" style="position:sticky;top:1rem;float:right;margin:1rem 1rem 0 0;background:var(--green-pale);border:none;width:36px;height:36px;border-radius:50%;cursor:pointer;font-size:1.1rem;color:var(--green-deep);display:flex;align-items:center;justify-content:center;z-index:1;">✕</button>
        <div style="clear:both;"></div>
        <div id="modalTitle" style="padding:0 2rem 1rem;font-family:'Playfair Display',serif;font-size:1.6rem;color:var(--green-deep);line-height:1.3;"></div>
        <div id="modalBody" style="padding:0 2rem 2rem;font-size:.9rem;color:var(--text-mid);line-height:1.8;"></div>
      </div>`;
    document.body.appendChild(m);
  }
  document.getElementById('modalTitle').innerHTML=titleHTML;
  document.getElementById('modalBody').innerHTML=bodyHTML;
  m.style.display='flex';
  document.body.style.overflow='hidden';
}
function closeModal(){
  const m=document.getElementById('genericModal');
  if(m){m.style.display='none';document.body.style.overflow='';}
}

// Add modal animation to head
const styleModal=document.createElement('style');
styleModal.textContent='@keyframes modalIn{from{opacity:0;transform:scale(.95) translateY(20px)}to{opacity:1;transform:none}}';
document.head.appendChild(styleModal);

// Care guide modal
const guideContent={
  'Plantes Tropicales':{
    img:'https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=800',
    body:`<img src="https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=700" style="width:100%;height:200px;object-fit:cover;border-radius:16px;margin-bottom:1.5rem;">
    <h4 style="color:var(--green-deep);margin-bottom:.5rem;">💧 Arrosage</h4><p>Arrosez quand le premier centimètre de sol est sec. En été, 2x par semaine ; en hiver, 1x par semaine.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">☀️ Lumière</h4><p>Lumière indirecte vive. Éloignez des vitres exposées au soleil direct l'après-midi.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">🌡️ Température</h4><p>18–27°C idéal. Évitez les courants d'air froid et les chauffages directs.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">💦 Humidité</h4><p>Vaporisez les feuilles 2x par semaine ou placez un humidificateur à proximité.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">🌱 Engrais</h4><p>Toutes les 3 semaines de mars à septembre avec un engrais liquide équilibré.</p>`
  },
  'Succulentes & Cactus':{
    body:`<img src="https://images.pexels.com/photos/1407305/pexels-photo-1407305.jpeg?auto=compress&cs=tinysrgb&w=700" style="width:100%;height:200px;object-fit:cover;border-radius:16px;margin-bottom:1.5rem;">
    <h4 style="color:var(--green-deep);margin-bottom:.5rem;">💧 Arrosage</h4><p>Arrosez abondamment puis laissez sécher complètement. Toutes les 2–3 semaines en été, une fois par mois en hiver.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">☀️ Lumière</h4><p>Maximum de soleil direct. Un rebord de fenêtre sud est parfait. Au moins 6h de lumière par jour.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">🪴 Sol</h4><p>Sol drainant spécial cactus indispensable. Ajoutez 50% de sable grossier ou perlite.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">❄️ Hiver</h4><p>Réduisez les arrosages à quasiment zéro. Les succulentes aiment un hiver frais (10–15°C).</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">⚠️ Erreur fréquente</h4><p>La surhydratation est la première cause de mort. Mieux vaut trop peu que trop !</p>`
  },
  'Plantes Fleuries':{
    body:`<img src="https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=700" style="width:100%;height:200px;object-fit:cover;border-radius:16px;margin-bottom:1.5rem;">
    <h4 style="color:var(--green-deep);margin-bottom:.5rem;">💧 Arrosage</h4><p>Maintenir le sol légèrement humide en permanence. Arrosez dès que le sol sèche en surface.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">☀️ Lumière</h4><p>Lumière vive indirecte 8–10h/jour. Les orchidées préfèrent l'est ou l'ouest.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">✂️ Taille</h4><p>Supprimez les fleurs fanées à la base pour stimuler une nouvelle floraison.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">🌱 Engrais floraison</h4><p>Engrais riche en potassium (N-P-K : 5-15-14) toutes les 2 semaines en période de croissance.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">🌡️ Choc thermique</h4><p>Certaines fleuries (orchidée, cyclamen) ont besoin d'une légère différence jour/nuit pour refleurir.</p>`
  },
  'Plantes Purificatrices':{
    body:`<img src="https://images.pexels.com/photos/2123482/pexels-photo-2123482.jpeg?auto=compress&cs=tinysrgb&w=700" style="width:100%;height:200px;object-fit:cover;border-radius:16px;margin-bottom:1.5rem;">
    <h4 style="color:var(--green-deep);margin-bottom:.5rem;">💧 Arrosage</h4><p>La plupart sont très tolérantes. Arrosez 1x par semaine en été, toutes les 2 semaines en hiver.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">🌬️ Purification</h4><p>Comptez 1 plante pour 10m² pour un effet notable. Les espèces les plus efficaces : Sansevieria, Pothos, Chlorophytum.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">☀️ Lumière</h4><p>La majorité tolère une faible luminosité, ce qui les rend idéales pour les bureaux et pièces sombres.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">🧹 Entretien</h4><p>Essuyez les feuilles une fois par mois avec un chiffon humide pour maximiser la surface d'absorption.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">🐾 Animaux</h4><p>Sansevieria et Pothos sont légèrement toxiques. Choisissez Chlorophytum ou Areca si vous avez des animaux.</p>`
  },
  "Grandes Plantes d'Exception":{
    body:`<img src="https://images.pexels.com/photos/6896167/pexels-photo-6896167.jpeg?auto=compress&cs=tinysrgb&w=700" style="width:100%;height:200px;object-fit:cover;border-radius:16px;margin-bottom:1.5rem;">
    <h4 style="color:var(--green-deep);margin-bottom:.5rem;">📍 Emplacement</h4><p>Choisissez un emplacement définitif. Les Ficus et Monsteras n'aiment pas être déplacés fréquemment.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">💧 Arrosage</h4><p>Arrosage profond et moins fréquent. Laissez sécher les 3–4 premiers centimètres entre chaque arrosage.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">🪴 Rempotage</h4><p>Tous les 2 ans au printemps, dans un pot 3–4cm plus grand. Utilisez un terreau universel enrichi.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">🍃 Nettoyage</h4><p>Essuyez les grandes feuilles une fois par mois. Cela améliore la photosynthèse et l'aspect esthétique.</p>`
  },
  "Plantes Pet-Friendly":{
    body:`<img src="https://images.pexels.com/photos/4751978/pexels-photo-4751978.jpeg?auto=compress&cs=tinysrgb&w=700" style="width:100%;height:200px;object-fit:cover;border-radius:16px;margin-bottom:1.5rem;">
    <h4 style="color:var(--green-deep);margin-bottom:.5rem;">✅ Espèces sûres</h4><p>Chlorophytum, Calathea, Palmier Areca, Fougère de Boston, Herbe à chat — 100% non toxiques pour chats et chiens.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">⚠️ À éviter</h4><p>Sansevieria, Pothos, Philodendron, Dieffenbachia — toxiques si ingérés par vos animaux.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">🌱 Conseils</h4><p>Placez les plantes en hauteur, hors de portée. Offrez à vos chats de l'herbe à chat comme alternative.</p>
    <h4 style="color:var(--green-deep);margin:.9rem 0 .5rem;">🐾 En cas d'ingestion</h4><p>Contactez votre vétérinaire immédiatement. Ayez toujours le nom latin de la plante à portée.</p>`
  },
};

function openGuide(btn){
  const card=btn.closest('.care-card-body');
  const title=card.querySelector('h3').textContent.trim();
  const content=guideContent[title]||{body:'<p>Guide complet disponible prochainement.</p>'};
  openModal('🌿 '+title, content.body);
}

// Blog articles
const blogArticles=[
  {
    title:'5 Plantes Faciles pour Débutants',
    tag:'Soin des Plantes',
    img:'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=700',
    body:`<img src="https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=700" style="width:100%;height:200px;object-fit:cover;border-radius:16px;margin-bottom:1.5rem;">
    <p>Vous débutez avec les plantes ? Ces 5 variétés sont presque impossible à tuer :</p>
    <h4 style="color:var(--green-deep);margin:1rem 0 .4rem;">1. 🌿 Pothos</h4><p>Supporte l'oubli d'arrosage, la faible lumière et les pièces froides. Idéal pour commencer.</p>
    <h4 style="color:var(--green-deep);margin:1rem 0 .4rem;">2. 🗡️ Sansevieria</h4><p>Arrosage mensuel suffisant. Purificateur d'air naturel. Presque indestructible.</p>
    <h4 style="color:var(--green-deep);margin:1rem 0 .4rem;">3. 🌵 Aloe Vera</h4><p>Oubliez-le deux semaines — il s'en fout. Bonus : gel cicatrisant intégré dans ses feuilles.</p>
    <h4 style="color:var(--green-deep);margin:1rem 0 .4rem;">4. 🍃 Monstera</h4><p>Croissance spectaculaire, entretien minimal. Votre Instagram va adorer.</p>
    <h4 style="color:var(--green-deep);margin:1rem 0 .4rem;">5. 🕷️ Chlorophytum</h4><p>Produit des "bébés" en permanence, pet-friendly, et tolère tout. Le chouchou des débutants.</p>`
  },
  {
    title:'Top 8 Plantes pour Pièces Sombres',
    tag:`Design d'Intérieur`,
    img:'https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=700',
    body:`<img src="https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=700" style="width:100%;height:200px;object-fit:cover;border-radius:16px;margin-bottom:1.5rem;">
    <p>Pas de fenêtre ou pièce orientée nord ? Ces plantes s'adaptent parfaitement :</p>
    <ol style="padding-left:1.2rem;line-height:2.2;">
      <li><strong>Sansevieria</strong> — tolère jusqu'à 0 lumière naturelle</li>
      <li><strong>Pothos</strong> — prospère même sous éclairage artificiel</li>
      <li><strong>Philodendron</strong> — feuillage luxuriant, faible lumière</li>
      <li><strong>Plante ZZ</strong> — stocke l'eau, aime l'ombre</li>
      <li><strong>Dracaena</strong> — sculptural et résistant</li>
      <li><strong>Fougère de Boston</strong> — luxuriante, aime les salles de bain</li>
      <li><strong>Haworthia</strong> — succulente tolérante à l'ombre</li>
      <li><strong>Calathea</strong> — motifs spectaculaires, lumière indirecte</li>
    </ol>`
  },
  {
    title:'Plantes Purificatrices pour Votre Maison',
    tag:`Qualité de l'Air`,
    img:'https://images.pexels.com/photos/4751978/pexels-photo-4751978.jpeg?auto=compress&cs=tinysrgb&w=700',
    body:`<img src="https://images.pexels.com/photos/4751978/pexels-photo-4751978.jpeg?auto=compress&cs=tinysrgb&w=700" style="width:100%;height:200px;object-fit:cover;border-radius:16px;margin-bottom:1.5rem;">
    <p>Des études montrent que certaines plantes réduisent les polluants intérieurs (formaldéhyde, benzène, CO2). Voici les championnes :</p>
    <h4 style="color:var(--green-deep);margin:1rem 0 .4rem;">🥇 Chrysanthème</h4><p>Élimine benzène, formaldéhyde et ammoniac. La plus efficace selon les études NASA.</p>
    <h4 style="color:var(--green-deep);margin:1rem 0 .4rem;">🥈 Sansevieria</h4><p>Produit de l'oxygène la nuit — parfaite dans la chambre à coucher.</p>
    <h4 style="color:var(--green-deep);margin:1rem 0 .4rem;">🥉 Lys de paix</h4><p>Élimine jusqu'à 60% des polluants en 24h. Aussi humidificateur naturel.</p>
    <p style="margin-top:1rem;padding:.8rem;background:var(--green-wash);border-radius:12px;font-size:.82rem;">💡 <strong>Astuce :</strong> Placez 1 plante pour 10m² pour un effet optimal.</p>`
  },
  {
    title:'Meilleures Plantes de Bureau',
    tag:'Bureau',
    img:'https://images.pexels.com/photos/3571563/pexels-photo-3571563.jpeg?auto=compress&cs=tinysrgb&w=700',
    body:`<img src="https://images.pexels.com/photos/3571563/pexels-photo-3571563.jpeg?auto=compress&cs=tinysrgb&w=700" style="width:100%;height:200px;object-fit:cover;border-radius:16px;margin-bottom:1.5rem;">
    <p>Les plantes de bureau réduisent le stress, boostent la concentration et améliorent la qualité de l'air. Nos recommandations :</p>
    <h4 style="color:var(--green-deep);margin:1rem 0 .4rem;">🖥️ Sur le bureau</h4><p>Haworthia, Cactus mini, Pothos en suspension — compacts et peu exigeants.</p>
    <h4 style="color:var(--green-deep);margin:1rem 0 .4rem;">🏢 Coin de bureau</h4><p>Sansevieria ou Dracaena — architecture graphique, entretien minimal.</p>
    <h4 style="color:var(--green-deep);margin:1rem 0 .4rem;">💡 Sous éclairage LED</h4><p>Les plantes tolèrent l'éclairage artificiel : Pothos, ZZ Plant, Chlorophytum.</p>
    <p style="margin-top:1rem;padding:.8rem;background:var(--green-wash);border-radius:12px;font-size:.82rem;">📊 Une étude de l'Université d'Exeter montre +15% de productivité avec des plantes au bureau.</p>`
  },
];

function openBlogArticle(el){
  const card=el.closest('.blog-card');
  const title=card.querySelector('h3').textContent.trim();
  const article=blogArticles.find(a=>a.title===title)||blogArticles[0];
  openModal('<span style="font-size:.7em;color:var(--green-bright);font-family:DM Sans,sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:.06em;display:block;margin-bottom:.5rem;">'+article.tag+'</span>'+article.title, article.body);
}

function openBlogAll(){
  const body=blogArticles.map(a=>`
    <div onclick="openModal('<span style=\"font-size:.7em;color:var(--green-bright);font-family:DM Sans,sans-serif;font-weight:700;text-transform:uppercase;\">'+${JSON.stringify(a.tag)}+'</span>${a.title}', ${JSON.stringify(a.body)})" style="display:flex;gap:1rem;padding:1rem;border-radius:16px;cursor:pointer;transition:background .15s;margin-bottom:.5rem;" onmouseover="this.style.background='var(--green-wash)'" onmouseout="this.style.background=''">
      <img src="${a.img}" style="width:80px;height:64px;object-fit:cover;border-radius:10px;flex-shrink:0;">
      <div><div style="font-size:.7rem;color:var(--green-bright);font-weight:700;text-transform:uppercase;margin-bottom:.3rem;">${a.tag}</div><div style="font-weight:600;color:var(--green-deep);font-size:.9rem;">${a.title}</div></div>
    </div>`).join('');
  openModal('📰 Tous les Articles', body);
}

// Newsletter toast
function subscribeNewsletter(btn){
  const input=btn.previousElementSibling;
  const email=input?input.value.trim():'';
  if(!email||!email.includes('@')){
    input.style.border='2px solid #e53e3e';
    input.placeholder='Email invalide !';
    setTimeout(()=>{input.style.border='none';input.placeholder='Votre adresse email…';},2000);
    return;
  }
  btn.textContent='✅ Abonné !';
  btn.style.background='var(--green-mid)';
  input.value='';
  input.placeholder='Merci ! Votre premier email arrive bientôt 🌱';
  setTimeout(()=>{btn.textContent="S'abonner 🌱";btn.style.background='';input.placeholder='Votre adresse email…';},4000);
}