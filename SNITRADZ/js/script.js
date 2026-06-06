// ===========================
//   SNITRADZ — SCRIPT PRINCIPAL
// ===========================

// ---------- DONNÉES PRODUITS ----------
// Les images sont dans le dossier images/ (généré par telecharger_images.py)
const PRODUCTS = [
  // ── GUITARES ──
  {
    id:1, name:'Fender Stratocaster Player', cat:'Guitares', price:749, oldPrice:899,
    emoji:'🎸', stars:5, badge:'promo', page:'guitares.html',
    img:'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=600&h=440&fit=crop&q=90'
  },
  {
    id:6, name:'Gibson Les Paul Standard', cat:'Guitares', price:2199, oldPrice:null,
    emoji:'🎸', stars:5, badge:'new', page:'guitares.html',
    img:'https://nafiriguitar.com/cdn/shop/files/FullSizeRender_38afe023-ee0c-48df-b8ae-185b0ac63f0a.jpg?v=1734496189&width=1946'
  },
  {
    id:9, name:'Yamaha C40 Guitare Classique', cat:'Guitares', price:149, oldPrice:179,
    emoji:'🎸', stars:4, badge:null, page:'guitares.html',
    img:'https://com7-dz.com/wp-content/uploads/2021/09/C40.jpg'
  },
  {
    id:13, name:'Martin D-28 Acoustique', cat:'Guitares', price:3199, oldPrice:null,
    emoji:'🎸', stars:5, badge:'new', page:'guitares.html',
    img:'https://thumbs.static-thomann.de/thumb/padthumb600x600/pics/bdb/_55/556490/18320998_800.jpg'
  },
  {
    id:17, name:'Ibanez RG550 Électrique', cat:'Guitares', price:899, oldPrice:1050,
    emoji:'🎸', stars:4, badge:'promo', page:'guitares.html',
    img:'https://cdn.shoplightspeed.com/shops/667795/files/73116015/650x750x2/ibanez-rg550-genesis-collection-road-flare-red-wit.jpg'
  },
  {
    id:18, name:'Taylor 214ce Acoustique', cat:'Guitares', price:1299, oldPrice:null,
    emoji:'🎸', stars:5, badge:null, page:'guitares.html',
    img:'https://www.kauffmannsguitarstore.fr/wp-content/uploads/2025/02/Taylor-214ce-K-DLX-14.jpg'
  },

  // ── PIANOS ──
  {
    id:2, name:'Yamaha U1 Piano Droit', cat:'Pianos', price:2990, oldPrice:null,
    emoji:'🎹', stars:5, badge:null, page:'pianos.html',
    img:'https://com7-dz.com/wp-content/uploads/2022/01/U1J-PM-2.jpg'
  },
  {
    id:7, name:'Roland FP-30X Piano Numérique', cat:'Pianos', price:649, oldPrice:749,
    emoji:'🎹', stars:5, badge:'promo', page:'pianos.html',
    img:'https://r2.gear4music.com/media/63/639522/600/preview_2.jpg'
  },
  {
    id:11, name:'Casio CT-S300 Clavier', cat:'Pianos', price:79, oldPrice:99,
    emoji:'🎹', stars:4, badge:'promo', page:'pianos.html',
    img:'https://img.youtube.com/vi/JKYNiFQwghk/maxresdefault.jpg'
  },
  {
    id:19, name:'Kawai ES120 Piano Numérique', cat:'Pianos', price:899, oldPrice:null,
    emoji:'🎹', stars:5, badge:'new', page:'pianos.html',
    img:'https://i0.wp.com/www.themusicshop.fr/wp-content/uploads/2025/06/es120_1_1390.jpg?fit=1280%2C853&ssl=1'
  },
  {
    id:20, name:'Yamaha P-45 Piano 88 Touches', cat:'Pianos', price:449, oldPrice:549,
    emoji:'🎹', stars:4, badge:'promo', page:'pianos.html',
    img:'https://m.media-amazon.com/images/I/61+3HkIcX3L._AC_UF1000,1000_QL80_.jpg'
  },

  // ── BATTERIE ──
  {
    id:3, name:'Pearl Export Batterie 5 Fûts', cat:'Batterie', price:599, oldPrice:749,
    emoji:'🥁', stars:4, badge:'promo', page:'batterie.html',
    img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKkDuhzmLijtpQXNGwgBBGxMKW4T9U7NtfiQ&s'
  },
  {
    id:14, name:'Pearl Cajon Primero', cat:'Batterie', price:119, oldPrice:149,
    emoji:'🥁', stars:4, badge:null, page:'batterie.html',
    img:'https://drumcenternh.com/cdn/shop/products/pbc124b.jpg?v=1702657639'
  },
  {
    id:21, name:'Roland TD-17KVX Batterie Élec.', cat:'Batterie', price:1299, oldPrice:null,
    emoji:'🥁', stars:5, badge:'new', page:'batterie.html',
    img:'https://www.stars-music.fr/medias/roland/cropped-td-17kv-145933.jpeg'
  },
  {
    id:22, name:'Tama Imperialstar 6 Fûts', cat:'Batterie', price:799, oldPrice:950,
    emoji:'🥁', stars:4, badge:'promo', page:'batterie.html',
    img:'https://thumbs.static-thomann.de/thumb/padthumb600x600/pics/bdb/_57/575862/19539110_800.jpg'
  },

  // ── VENTS ──
  {
    id:4, name:'Yamaha Alto Saxophone YAS-280', cat:'Vents', price:699, oldPrice:null,
    emoji:'🎷', stars:5, badge:null, page:'vents.html',
    img:'https://www.saintmaxmusic.fr/app/uploads/2021/10/produit-yamaha-yas280.jpg'
  },
  {
    id:10, name:'Bach Stradivarius Trompette', cat:'Vents', price:1899, oldPrice:null,
    emoji:'🎺', stars:5, badge:'new', page:'vents.html',
    img:'https://www.musik-klier.de/media/catalog/product/cache/07ad91bd5f8a11b5580f9e3b9bfda625/2/7/27949_03.jpg'
  },
  {
    id:15, name:'Flûte traversière Yamaha YFL-222', cat:'Vents', price:299, oldPrice:null,
    emoji:'🎵', stars:5, badge:null, page:'vents.html',
    img:'https://www.flutistry.com/cdn/shop/files/yamaha-flute-yfl-222-5211915.png?v=1759427454'
  },
  {
    id:23, name:'Buffet Crampon Clarinette Bb', cat:'Vents', price:449, oldPrice:499,
    emoji:'🎷', stars:4, badge:'promo', page:'vents.html',
    img:' https://www.lecoindesbois.com/wp-content/uploads/2019/01/E13-A-248329-.jpg'
  },
  {
    id:24, name:'Jupiter JTB700A Tuba Étude', cat:'Vents', price:1150, oldPrice:null,
    emoji:'🎺', stars:4, badge:null, page:'vents.html',
    img:'https://static.sonovente.com/img/library/250/51/51542.jpg'
  },

  // ── CORDES ──
  {
    id:5, name:'Stentor Violon Student II 4/4', cat:'Cordes', price:189, oldPrice:229,
    emoji:'🎻', stars:4, badge:'promo', page:'cordes.html',
    img:'https://thumbs.static-thomann.de/thumb/padthumb600x600/pics/bdb/_13/137907/6746845_800.jpg'
  },
  {
    id:16, name:'Violoncelle 4/4 Stentor', cat:'Cordes', price:489, oldPrice:599,
    emoji:'🎻', stars:4, badge:'promo', page:'cordes.html',
    img:'https://r2.gear4music.com/media/22/221085/600/preview.jpg'
  },
  {
    id:25, name:'Contrebasse 3/4 Antoni', cat:'Cordes', price:649, oldPrice:null,
    emoji:'🎻', stars:4, badge:null, page:'cordes.html',
    img:'https://lespacemusical-bayeux.fr/wp-content/uploads/2021/10/244592349_273730951276744_6259671027522005251_n.png'
  },
  {
    id:26, name:'Yamaha YVA100 Alto 15.5"', cat:'Cordes', price:329, oldPrice:389,
    emoji:'🎻', stars:5, badge:'new', page:'cordes.html',
    img:'https://r2.gear4music.com/media/59/594034/600/preview.jpg'
  },

  // ── ACCESSOIRES ──
  {
    id:8, name:'Zildjian A Cymbals Set', cat:'Accessoires', price:349, oldPrice:null,
    emoji:'🥁', stars:4, badge:null, page:'accessoires.html',
    img:'https://www.lamusic.com/cdn/shop/products/K0800_hqw_1000x1000.jpg?v=1655732120'
  },
  {
    id:12, name:'Korg Padkontrol Pad MIDI', cat:'Accessoires', price:129, oldPrice:null,
    emoji:'🎵', stars:4, badge:null, page:'accessoires.html',
    img:'https://cdn.korg.com/fr/products/upload/9b6489e1fbe53a7791e7eb25c2b40ee7_sp.jpg'
  },
  {
    id:27, name:'Fender Frontman 20G Ampli', cat:'Accessoires', price:159, oldPrice:199,
    emoji:'🔊', stars:4, badge:'promo', page:'accessoires.html',
    img:'https://media.rainpos.com/11442/2311500000.jpeg'
  },
  {
    id:28, name:'Câble Jack 6m Mogami Gold', cat:'Accessoires', price:39, oldPrice:null,
    emoji:'🎵', stars:5, badge:null, page:'accessoires.html',
    img:'https://r2.gear4music.com/media/91/919550/600/preview.jpg'
  },
  {
    id:29, name:'Étui Guitare Électrique Pro', cat:'Accessoires', price:89, oldPrice:119,
    emoji:'🎸', stars:4, badge:'promo', page:'accessoires.html',
    img:'https://guitarmaniac.com/17189-large_default/gator-g-pg-electric-housse-pro-go-pour-guitare-electrique.jpg'
  },
  {
    id:30, name:'Sennheiser HD 280 Pro Casque', cat:'Accessoires', price:99, oldPrice:null,
    emoji:'🎧', stars:5, badge:'new', page:'accessoires.html',
    img:'https://cvp.com/images/products/altimage/30-08-20241725007902sennheiserhighlight-2.jpg'
  },
];

// ---------- PANIER ----------
function getCart() {
  return JSON.parse(localStorage.getItem('snitradz-cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('snitradz-cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = total);
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === productId);
  if (idx > -1) {
    cart[idx].qty++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, img: product.img, qty: 1 });
  }
  saveCart(cart);
  showToast(`✓ ${product.name} ajouté au panier`);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== productId);
  saveCart(cart);
  renderCart();
}

function changeQty(productId, delta) {
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === productId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty < 1) cart.splice(idx, 1);
  saveCart(cart);
  renderCart();
}

// ---------- TOAST ----------
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---------- RENDER PRODUCTS ----------
function renderProductCard(p) {
  const stars = '★'.repeat(p.stars) + '☆'.repeat(5 - p.stars);
  const badge = p.badge === 'new' ? '<span class="badge-new">NOUVEAU</span>' :
                p.badge === 'promo' ? '<span class="badge-promo">PROMO</span>' : '';
  const oldPriceHtml = p.oldPrice ? `<span class="price-old">${p.oldPrice}€</span>` : '';
  const imgHtml = p.img
    ? `<img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.style.display='none';this.nextSibling.style.display='flex'">
       <span style="display:none;align-items:center;justify-content:center;width:100%;height:100%;font-size:4rem">${p.emoji}</span>`
    : `<span style="font-size:5rem">${p.emoji}</span>`;
  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img" style="position:relative;overflow:hidden">${imgHtml}${badge ? `<div style="position:absolute;top:.7rem;left:.7rem">${badge}</div>` : ''}</div>
      <div class="product-info">
        <div class="product-cat">${p.cat}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-stars">${stars}</div>
        <div class="product-price">
          <span class="price-current">${p.price}€</span>
          ${oldPriceHtml}
        </div>
        <div class="product-actions">
          <button class="btn-cart" onclick="addToCart(${p.id})">🛒 Ajouter</button>
          <button class="btn-wish" title="Favoris">♡</button>
        </div>
      </div>
    </div>`;
}

function renderFeaturedProducts(containerId, indices) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = indices.map(i => renderProductCard(PRODUCTS[i])).join('');
}

function renderProductsByCategory(containerId, cat) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const filtered = cat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);
  el.innerHTML = filtered.map(p => renderProductCard(p)).join('') || '<p style="text-align:center;color:var(--text-light);padding:3rem;">Aucun produit trouvé.</p>';
}

// ---------- PANIER RENDER ----------
function renderCart() {
  const el = document.getElementById('cart-items');
  if (!el) return;
  const cart = getCart();
  if (cart.length === 0) {
    el.innerHTML = `<div class="empty-cart"><div class="icon">🛒</div><p>Votre panier est vide</p><br><a href="catalogue.html" class="btn-primary">Continuer mes achats</a></div>`;
    updateSummary(cart);
    return;
  }
  el.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        ${item.img ? `<img src="${item.img}" alt="${item.name}" style="width:60px;height:60px;object-fit:cover;border-radius:8px;">` : item.emoji}
      </div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-price">${item.price}€</div>
        <div class="cart-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          <button class="qty-btn" onclick="removeFromCart(${item.id})" style="margin-left:.5rem;color:var(--red)">✕</button>
        </div>
      </div>
      <div style="font-weight:700;font-family:'Playfair Display',serif;font-size:1.1rem">${(item.price * item.qty).toFixed(2)}€</div>
    </div>
  `).join('');
  updateSummary(cart);
}

function updateSummary(cart) {
  const el = document.getElementById('cart-summary');
  if (!el) return;
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const livraison = subtotal >= 80 ? 0 : 5.99;
  const total = subtotal + livraison;
  el.innerHTML = `
    <h3>Récapitulatif</h3>
    <div class="summary-line"><span>Sous-total</span><span>${subtotal.toFixed(2)}€</span></div>
    <div class="summary-line"><span>Livraison</span><span>${livraison === 0 ? 'Gratuite ✓' : livraison.toFixed(2)+'€'}</span></div>
    <div class="summary-total"><span>Total TTC</span><span>${total.toFixed(2)}€</span></div>
    <button class="btn-primary" style="width:100%;margin-top:1.5rem;border:none;cursor:pointer;font-size:1rem" onclick="checkout()">
      Passer la commande →
    </button>
    <a href="catalogue.html" style="display:block;text-align:center;margin-top:1rem;color:var(--text-light);font-size:.9rem;">Continuer mes achats</a>
  `;
}

function checkout() {
  if (getCart().length === 0) { showToast('Votre panier est vide'); return; }
  showToast('🎉 Commande passée avec succès ! Merci !');
  localStorage.removeItem('snitradz-cart');
  updateCartCount();
  setTimeout(() => { renderCart(); }, 500);
}

// ---------- MENU MOBILE ----------
function toggleMenu() {
  document.querySelector('.nav').classList.toggle('open');
}

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');
    else link.classList.remove('active');
  });
});
