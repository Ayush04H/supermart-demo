export default function Home() {
  const categories = [
    { name: 'Fresh Fruits', icon: '🍎' },
    { name: 'Vegetables', icon: '🥬' },
    { name: 'Dairy & Eggs', icon: '🥚' },
    { name: 'Bakery', icon: '🥖' },
    { name: 'Meat & Fish', icon: '🥩' },
    { name: 'Beverages', icon: '🥤' }
  ];

  return (
    <main>
      <nav className="nav">
        <div className="logo">🛒 SuperMart</div>
        <div className="nav-links">
          <a href="#">Shop</a>
          <a href="#">Offers</a>
          <a href="#">Orders</a>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ cursor: 'pointer', fontSize: '1.2rem' }}>🔍</span>
          <div className="btn-mart btn-primary" style={{ padding: '0.6rem 1.5rem' }}>Cart (0)</div>
        </div>
      </nav>

      <section className="container categories">
        <div className="hero">
          <div className="hero-content">
            <h1>Daily Essentials <br /><span style={{ color: 'var(--primary-mart)' }}>Delivered Fast.</span></h1>
            <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2.5rem' }}>Get your groceries in as fast as 15 minutes. High-quality products from your favorite local mart.</p>
            <div className="btn-group">
              <a href="#" className="btn-mart btn-primary">Start Shopping</a>
              <a href="#" className="btn-mart btn-secondary">Weekly Specials</a>
            </div>
          </div>
          <div className="hero-image">
            <img src="/assets/hero.png" alt="Fresh Groceries" />
          </div>
        </div>

        <div style={{ marginTop: '5rem' }}>
          <h2>Shop by Category</h2>
          <div className="cat-grid">
            {categories.map((cat, idx) => (
              <div key={idx} className="cat-card">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{cat.icon}</div>
                <div style={{ fontWeight: '700' }}>{cat.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: '100px 0' }}>
        <div className="hero" style={{ background: 'var(--surface-mart)', padding: '60px', borderRadius: '40px' }}>
          <div className="hero-image">
            <img src="/assets/delivery.png" alt="Fast Delivery" style={{ borderRadius: '20px' }} />
          </div>
          <div className="hero-content">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>We deliver excellence to your doorstep.</h2>
            <p style={{ color: '#555', marginBottom: '2rem' }}>Our dedicated fleet ensures that your fresh produce reaches you in pristine condition, every single time.</p>
            <ul style={{ listStyle: 'none', marginBottom: '2.5rem' }}>
              <li style={{ marginBottom: '1rem' }}>✅ Real-time tracking</li>
              <li style={{ marginBottom: '1rem' }}>✅ Contactless delivery</li>
              <li style={{ marginBottom: '1rem' }}>✅ 24/7 Support</li>
            </ul>
            <a href="#" className="btn-mart btn-primary">Learn More</a>
          </div>
        </div>
      </section>

      <footer style={{ background: '#111', color: 'white', padding: '80px 0 40px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
            <div>
              <div className="logo" style={{ color: 'white' }}>🛒 SuperMart</div>
              <p style={{ opacity: 0.6, marginTop: '1rem' }}>Redefining the way you shop for groceries.</p>
            </div>
            {['Help', 'About', 'Social'].map((section) => (
              <div key={section}>
                <h4>{section}</h4>
                <ul style={{ listStyle: 'none', opacity: 0.6, marginTop: '1rem' }}>
                  <li>Link 1</li>
                  <li>Link 2</li>
                  <li>Link 3</li>
                </ul>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', opacity: 0.3, borderTop: '1px solid #333', paddingTop: '2rem' }}>
            © 2026 SuperMart Global. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
