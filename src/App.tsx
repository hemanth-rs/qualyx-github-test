import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Heart, Menu, Minus, Plus, Search, ShoppingBag, SlidersHorizontal, Sparkles, Star, X } from 'lucide-react';
import { categories, formatPrice, products, type Category, type Product } from './catalog';

type CartLine = { product: Product; quantity: number };
type View = 'shop' | 'cart' | 'account';

function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [view, setView] = useState<View>('shop');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [sort, setSort] = useState('featured');
  const [toast, setToast] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const term = search.trim().toLowerCase();
      const matchesSearch = !term || product.name.toLowerCase().includes(term) || product.description.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
    if (sort === 'price-low') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [activeCategory, search, sort]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(''), 2200);
  }

  function addToCart(product: Product) {
    setCart((current) => {
      const existing = current.find((line) => line.product.id === product.id);
      if (existing) return current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line);
      return [...current, { product, quantity: 1 }];
    });
    notify(product.name + ' added to your bag');
  }

  function changeQuantity(id: number, delta: number) {
    setCart((current) => current
      .map((line) => line.product.id === id ? { ...line, quantity: line.quantity + delta } : line)
      .filter((line) => line.quantity > 0));
  }

  function openShop() { setView('shop'); setMobileMenu(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  return (
    <div className="app-shell">
      <div className="announcement"><Sparkles size={13} /> Thoughtful finds for everyday living <span>·</span> Free shipping on orders above ₹1,999</div>
      <header className="site-header">
        <button className="icon-button mobile-only" aria-label="Open menu" onClick={() => setMobileMenu(!mobileMenu)}><Menu /></button>
        <button className="wordmark" onClick={openShop}>northstar<span>®</span></button>
        <nav className={mobileMenu ? 'main-nav nav-open' : 'main-nav'}>
          <button className={view === 'shop' ? 'nav-link active' : 'nav-link'} onClick={openShop}>Shop all</button>
          <button className="nav-link" onClick={() => { setActiveCategory('Home'); openShop(); }}>Home living</button>
          <button className="nav-link" onClick={() => { setActiveCategory('Tech'); openShop(); }}>Tech & audio</button>
          <button className="nav-link" onClick={() => { setActiveCategory('Accessories'); openShop(); }}>Accessories</button>
        </nav>
        <div className="header-actions">
          <button className="icon-button search-toggle" aria-label="Focus search" onClick={() => { openShop(); document.getElementById('product-search')?.focus(); }}><Search /></button>
          <button className="icon-button account-button" aria-label="Account" onClick={() => setView('account')}><span className="account-label">Account</span></button>
          <button className="bag-button" onClick={() => setView('cart')}><ShoppingBag size={18} /><span>Bag</span><b>{cartCount}</b></button>
        </div>
      </header>

      {view === 'shop' && <>
        <main>
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> THE EVERYDAY EDIT · VOL. 04</div>
              <h1>Make room for<br /><em>the good</em> things.</h1>
              <p>Considered objects. Better little moments. Discover useful, beautiful things made to be part of your everyday.</p>
              <button className="dark-button" onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}>Explore the collection <ArrowUpRight size={16} /></button>
              <div className="hero-note"><span className="note-stars">★★★★★</span> Loved by 2,000+ thoughtful shoppers</div>
            </div>
            <div className="hero-visual">
              <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=90" alt="Warm, minimal living room with thoughtfully arranged furniture" />
              <div className="hero-caption"><span>01 / THE SLOW LIVING EDIT</span><ArrowUpRight size={16} /></div>
              <div className="floating-note"><Sparkles size={15} /><span>Small things.<br /><strong>Big feeling.</strong></span></div>
            </div>
          </section>

          <section className="trust-strip">
            <div><span>01</span><p>Thoughtfully<br />selected</p></div>
            <div><span>02</span><p>Made for real<br />everyday life</p></div>
            <div><span>03</span><p>Easy returns,<br />always</p></div>
            <div><span>04</span><p>Good things,<br />fair prices</p></div>
          </section>

          <section className="collection section-wrap" id="collection">
            <div className="section-heading">
              <div><div className="eyebrow"><span className="eyebrow-line" /> THE NORTHSTAR COLLECTION</div><h2>Find your <em>everyday.</em></h2></div>
              <p>Less, but better. Pieces you'll reach for<br className="desktop-break" /> every single day.</p>
            </div>
            <div className="shop-toolbar">
              <div className="category-list">{categories.map((category) => <button key={category} className={activeCategory === category ? 'category-chip selected' : 'category-chip'} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
              <div className="toolbar-right">
                <label className="search-box"><Search size={16} /><input id="product-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Find something..." /></label>
                <label className="sort-box"><SlidersHorizontal size={15} /><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select><ChevronDown size={14} /></label>
              </div>
            </div>
            <div className="product-count">{visibleProducts.length} considered finds</div>
            {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} onAdd={addToCart} />)}</div> :
              <div className="empty-state"><Search size={26} /><h3>No finds just yet.</h3><p>Try another search or explore a different category.</p><button className="text-button" onClick={() => { setSearch(''); setActiveCategory('All'); }}>Clear filters <ArrowRight size={15} /></button></div>}
          </section>

          <section className="editorial">
            <div className="editorial-image"><img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1200&q=85" alt="Ceramic objects in a calm, sunlit setting" /></div>
            <div className="editorial-copy"><div className="eyebrow"><span className="eyebrow-line" /> A LITTLE MORE INTENTIONAL</div><h2>Good design<br />is a <em>feeling.</em></h2><p>We believe the things around us should do more than just take up space. They should make the everyday feel a little more special.</p><button className="text-button" onClick={() => { setActiveCategory('All'); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); }}>Our point of view <ArrowUpRight size={16} /></button></div>
          </section>

          <section className="newsletter"><div className="eyebrow"><span className="eyebrow-line" /> THE GOOD LIST</div><h2>A little good in<br /><em>your inbox.</em></h2><p>New finds, thoughtful notes and 10% off your first order.</p><form onSubmit={(e) => { e.preventDefault(); if (email.includes('@')) setSubscribed(true); }} className="newsletter-form"><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" required /><button type="submit" aria-label="Subscribe"><ArrowRight /></button></form>{subscribed && <p className="success-note"><Check size={15} /> You're on the list. Welcome to Northstar.</p>}</section>
        </main>
        <Footer onShop={openShop} />
      </>}

      {view === 'cart' && <main className="subpage"><div className="eyebrow"><span className="eyebrow-line" /> YOUR LITTLE COLLECTION</div><h1 className="subpage-title">Your <em>bag.</em></h1>{cart.length === 0 ? <div className="empty-state cart-empty"><ShoppingBag size={30} /><h3>Your bag is taking a little break.</h3><p>Find something lovely to bring home.</p><button className="dark-button" onClick={openShop}>Explore the collection <ArrowRight size={16} /></button></div> : <div className="cart-layout"><div className="cart-lines">{cart.map((line) => <div className="cart-line" key={line.product.id}><img src={line.product.image} alt={line.product.name} /><div className="cart-line-info"><span>{line.product.category}</span><h3>{line.product.name}</h3><b>{formatPrice(line.product.price)}</b><div className="quantity-control"><button onClick={() => changeQuantity(line.product.id, -1)} aria-label="Decrease quantity"><Minus size={13} /></button><span>{line.quantity}</span><button onClick={() => changeQuantity(line.product.id, 1)} aria-label="Increase quantity"><Plus size={13} /></button></div></div><button className="remove-button" onClick={() => changeQuantity(line.product.id, -line.quantity)}>Remove</button></div>)}</div><aside className="order-summary"><h3>Order summary</h3><div><span>Subtotal</span><b>{formatPrice(subtotal)}</b></div><div><span>Shipping</span><span>{subtotal >= 1999 ? 'Complimentary' : formatPrice(99)}</span></div><div className="summary-total"><span>Total</span><b>{formatPrice(subtotal + (subtotal >= 1999 ? 0 : 99))}</b></div><button className="dark-button full-button" onClick={() => notify('Demo checkout — no payment will be collected.')}>Continue to checkout <ArrowRight size={16} /></button><p>Shipping and taxes calculated at checkout.</p><button className="text-button" onClick={openShop}>Continue shopping <ArrowRight size={15} /></button></aside></div>}</main>}

      {view === 'account' && <main className="subpage account-page"><div className="eyebrow"><span className="eyebrow-line" /> YOUR NORTHSTAR ACCOUNT</div><h1 className="subpage-title">Hello, <em>there.</em></h1><div className="account-card"><div className="account-icon"><Heart /></div><h2>Good to have you here.</h2><p>Sign-in is a demo for this test store. No account or password is stored.</p><form onSubmit={(e) => { e.preventDefault(); notify('Demo sign-in submitted successfully.'); }}><label>Email address<input type="email" placeholder="you@example.com" required /></label><label>Password<input type="password" minLength={6} placeholder="At least 6 characters" required /></label><button className="dark-button full-button" type="submit">Continue <ArrowRight size={16} /></button></form><button className="text-button" onClick={openShop}>Back to shopping</button></div></main>}

      {toast && <div className="toast"><Check size={16} />{toast}</div>}
      <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">↑</button>
    </div>
  );
}

function ProductCard({ product, index, onAdd }: { product: Product; index: number; onAdd: (product: Product) => void }) {
  const [liked, setLiked] = useState(false);
  return <article className="product-card" style={{ animationDelay: index * 55 + 'ms' }}><div className="product-image" style={{ background: product.tone }}><img src={product.image} alt={product.name} loading="lazy" /><span className="product-category">{product.category}</span>{product.badge && <span className="product-badge">{product.badge}</span>}<button className={liked ? 'like-button liked' : 'like-button'} aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'} onClick={() => setLiked(!liked)}><Heart size={17} fill={liked ? 'currentColor' : 'none'} /></button><button className="quick-add" onClick={() => onAdd(product)}><Plus size={15} /> Quick add</button></div><div className="product-info"><div><h3>{product.name}</h3><p>{product.description}</p><div className="rating"><Star size={12} fill="currentColor" /> {product.rating} <span>({product.reviews})</span></div></div><div className="price-block"><b>{formatPrice(product.price)}</b>{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</div></div></article>;
}

function Footer({ onShop }: { onShop: () => void }) {
  return <footer className="site-footer"><div className="footer-top"><div><button className="wordmark footer-logo" onClick={onShop}>northstar<span>®</span></button><p>Everyday, considered.<br />A little more meaning in the things we choose.</p></div><div className="footer-links"><div><b>Explore</b><button onClick={onShop}>Shop all</button><button onClick={onShop}>Our story</button><button onClick={onShop}>Journal</button></div><div><b>Need a hand?</b><button onClick={onShop}>Contact us</button><button onClick={onShop}>Shipping & returns</button><button onClick={onShop}>FAQs</button></div></div></div><div className="footer-bottom"><span>© 2025 Northstar Studio. Made for everyday.</span><span>Thoughtfully found. Happily kept. ✳</span></div></footer>;
}

export default App;