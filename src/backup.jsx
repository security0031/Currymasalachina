import "./App.css";

function App() {
  return (
    <>
      <nav className="navbar">
        <h2>Curry Masala Indian Restaurant</h2>

        <ul>
          <li>Home</li>
          <li>Menu</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="hero">
        <h1>A Real Taste of Indian Street Food</h1>

        <p>
          Butter Chicken • Tandoori Specials • Fresh Naan • Rich Indian Curries
        </p>

        <button>Order Online</button>
      </section>

      <section className="menu-section">
        <h2>Popular Dishes</h2>

        <div className="menu-grid">
          <div className="card">🍛 Butter Chicken</div>
          <div className="card">🍗 Chicken Tikka Masala</div>
          <div className="card">🥘 Lamb Curry</div>
          <div className="card">🫓 Garlic Naan</div>
          <div className="card">☕ Masala Chai</div>
          <div className="card">🥟 Samosa</div>
        </div>
      </section><section className="about-section">
  <h2>About Us</h2>

  <p>
    Welcome to Curry Masala Indian Restaurant —
    bringing the authentic flavors of Indian street food
    to Shijiazhuang City, Hebei, China.
  </p>

  <p>
    From Butter Chicken to Tandoori Specials,
    we prepare every dish with real Indian spices
    and traditional recipes.
  </p>
</section>

<section className="contact-section">
  <h2>Contact & Address</h2>

  <p>
    📍 Shop No. 24 Yuejin Road 17,
    Changan District,
    Shijiazhuang City,
    Hebei, China 050000
  </p>

  <p>📞 +86 17769034539</p>

  <p>🕒 Open Daily: 11:00 AM – 11:00 PM</p>
</section>
    </>
  );
}

export default App;