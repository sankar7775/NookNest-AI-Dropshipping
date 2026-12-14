import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const products = [
  { id: 1, name: "Everyday Desk Organizer", category: "Desk essentials", price: 499, old: 699, emoji: "🗂️", tone: "sage", tag: "BESTSELLER", description: "A tidy home for pens, notes and the little things that clutter your workspace." },
  { id: 2, name: "Travel Tech Pouch", category: "On the go", price: 599, old: 799, emoji: "🎒", tone: "sand", tag: "TRAVEL PICK", description: "Keep charging cables and small tech accessories together when you travel." },
  { id: 3, name: "Minimal Wall Hooks — Set", category: "Home organization", price: 299, old: 399, emoji: "🪝", tone: "clay", tag: "EASY ORGANIZING", description: "A simple way to keep lightweight everyday items within reach." },
  { id: 4, name: "Cable Tidy Kit", category: "Desk essentials", price: 249, old: 349, emoji: "🔌", tone: "blue", tag: "SMALL FIX, BIG CHANGE", description: "Bring a little order to charging cables around your desk." },
  { id: 5, name: "Foldable Laptop Riser", category: "Desk essentials", price: 699, old: 899, emoji: "💻", tone: "lavender", tag: "WORKSPACE", description: "A portable stand concept for a cleaner, more organized work setup." },
  { id: 6, name: "Stack & Store Basket", category: "Home organization", price: 449, old: 599, emoji: "🧺", tone: "peach", tag: "HOME FAVOURITE", description: "A versatile storage basket for small household essentials." }
];
const money = n => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

function App() {
  const [cart, setCart] = useState({});
  const [category, setCategory] = useState("All finds");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0);
  const categories = ["All finds", "Desk essentials", "Home organization", "On the go"];
  const visible = useMemo(() => products.filter(p => (category === "All finds" || p.category === category) && `${p.name} ${p.description}`.toLowerCase().includes(search.toLowerCase())), [category, search]);
  const add = id => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const change = (id, delta) => setCart(c => { const next = { ...c, [id]: Math.max(0, (c[id] || 0) + delta) }; if (!next[id]) delete next[id]; return next; });
  const beginCheckout = () => { setCartOpen(false); setCheckoutOpen(true); setSubmitted(false); };

  return <>
    <div className="announcement">A little more order. <span>✦</span> Thoughtful everyday finds</div>
    <header className="header wrap">
      <a className="brand" href="#top"><span className="brand-mark">⌂</span><span>nook<span>nest</span><small>SMART FINDS FOR EVERYDAY LIVING</small></span></a>
      <nav><a href="#shop">Shop</a><a href="#story">Our idea</a><a href="#faq">FAQs</a></nav>
      <button className="cart-button" onClick={() => setCartOpen(true)}>Bag <span>{count}</span></button>
    </header>
    <main id="top">
      <section className="hero wrap">
        <div><p className="eyebrow">MAKE ROOM FOR WHAT MATTERS</p><h1>Small things.<br/><em>Calmer spaces.</em></h1><p className="hero-text">Thoughtful organizers and everyday essentials to make your home and workspace feel a little lighter.</p><a className="button dark" href="#shop">Explore the collection ↗</a><div className="hero-note">✳ Curated for everyday living</div></div>
        <div className="hero-art"><div className="sun"></div><div className="card-back">✦<br/><small>MAKE SPACE<br/>TO THINK</small></div><div className="hero-product"><div className="hero-plant">🌿</div><div className="hero-box"><span>nooknest</span><b>LESS MESS.<br/>MORE YES.</b></div></div><div className="floating-label">THE EVERYDAY EDIT <b>01 / 06</b></div></div>
      </section>
      <section className="trust-strip"><div className="wrap trust-inner"><span>✳ SIMPLE, USEFUL FINDS</span><span>✳ THOUGHTFUL EVERYDAY DESIGN</span><span>✳ A CALMER KIND OF SHOPPING</span></div></section>
      <section className="shop-section wrap" id="shop">
        <div className="section-heading"><div><p className="eyebrow">THE NOOKNEST COLLECTION</p><h2>Find your little <em>reset.</em></h2></div><p>Useful pieces for the corners<br/>of life that need a little order.</p></div>
        <div className="shop-tools"><div className="filters">{categories.map(c => <button key={c} className={category === c ? "filter active" : "filter"} onClick={() => setCategory(c)}>{c}</button>)}</div><label className="search">⌕ <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search the collection"/></label></div>
        <div className="product-grid">{visible.map((p, i) => <article className="product" key={p.id}><div className={`product-art ${p.tone}`}><span className="product-tag">{p.tag}</span><span className="product-emoji">{p.emoji}</span><span className="art-index">0{i + 1}</span><button className="quick-add" onClick={() => add(p.id)}>+</button></div><div className="product-meta"><div><p className="product-category">{p.category}</p><h3>{p.name}</h3></div><div className="price"><b>{money(p.price)}</b><del>{money(p.old)}</del></div></div><p className="product-description">{p.description}</p><button className="add-link" onClick={() => add(p.id)}>Add to bag ↗</button></article>)}</div>
        {!visible.length && <p className="empty">No finds match that search. Try another word.</p>}
        <p className="demo-note">Preview catalogue: products, prices and availability are illustrative, not live supplier offers.</p>
      </section>
      <section className="story" id="story"><div className="wrap story-inner"><div className="story-symbol">✳</div><div><p className="eyebrow">A NOTE FROM NOOKNEST</p><h2>Less clutter.<br/><em>More breathing room.</em></h2><p>We believe everyday spaces should work a little better for the people who live in them. NookNest is a small collection concept built around practical, uncomplicated finds.</p><a href="#shop" className="text-link">Find your everyday essential ↗</a></div><div className="story-stamp">GOOD THINGS<br/>LIVE HERE<br/><span>✳</span></div></div></section>
      <section className="faq wrap" id="faq"><p className="eyebrow">GOOD TO KNOW</p><h2>Before you <em>shop.</em></h2><div className="faq-grid"><div><b>Are these products available now?</b><p>This is the first website prototype. Products and prices are sample content until a supplier is confirmed.</p></div><div><b>How does delivery work?</b><p>Delivery timelines will be published only after a supplier and courier process are verified.</p></div><div><b>Can I place an order?</b><p>The demo bag works, but checkout is not connected to a payment gateway or fulfilment partner yet.</p></div></div></section>
    </main>
    <footer><div className="wrap footer-inner"><a className="brand footer-brand" href="#top">⌂ nooknest<small>SMART FINDS FOR EVERYDAY LIVING</small></a><p>Made for a little more everyday ease. <span>© 2026 NookNest concept store</span></p></div></footer>
    {cartOpen && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setCartOpen(false)}><aside className="drawer"><div className="drawer-head"><div><p className="eyebrow">YOUR SELECTION</p><h2>Your bag <em>({count})</em></h2></div><button className="close" onClick={() => setCartOpen(false)}>×</button></div>{count === 0 ? <div className="empty-bag"><span>🧺</span><h3>Your bag is taking a breather.</h3><p>Add a useful little find to get started.</p><button className="button dark" onClick={() => setCartOpen(false)}>Explore products</button></div> : <><div className="bag-items">{products.filter(p => cart[p.id]).map(p => <div className="bag-item" key={p.id}><div className={`bag-thumb ${p.tone}`}>{p.emoji}</div><div className="bag-info"><b>{p.name}</b><span>{money(p.price)}</span><div className="qty"><button onClick={() => change(p.id, -1)}>−</button><span>{cart[p.id]}</span><button onClick={() => change(p.id, 1)}>+</button></div></div><b>{money(p.price * cart[p.id])}</b></div>)}</div><div className="bag-total"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><small>Shipping and taxes are not calculated in this demo.</small><button className="button dark full" onClick={beginCheckout}>Continue ↗</button></div></>}</aside></div>}
    {checkoutOpen && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setCheckoutOpen(false)}><section className="checkout-modal"><button className="close modal-close" onClick={() => setCheckoutOpen(false)}>×</button>{submitted ? <div className="success-state"><span>✳</span><h2>Demo request received.</h2><p>No order was sent and no payment was taken. Connect a verified supplier, payment gateway and order system before accepting real orders.</p><button className="button dark" onClick={() => setCheckoutOpen(false)}>Back to store</button></div> : <><p className="eyebrow">ONE LAST STEP</p><h2>Order <em>enquiry.</em></h2><p className="modal-intro">This form is a demonstration only. It does not send an order or collect payment.</p><form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}><label>Your name<input required placeholder="Enter your name"/></label><label>Mobile number<input required inputMode="tel" pattern="[0-9+() -]{8,18}" placeholder="10-digit mobile number"/></label><label>Delivery city<input required placeholder="City"/></label><div className="order-summary"><span>Demo cart total</span><b>{money(subtotal)}</b></div><button className="button dark full" type="submit">Preview enquiry ↗</button></form></>}</section></div>}
  </>;
}
createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);