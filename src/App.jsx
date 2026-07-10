import { useState } from "react";
import "./App.css";
import mapLocationNew from "./assets/Map Location New.jpg";

import CountUp from "react-countup";
import interior1 from "./assets/Interior/1.jpg";
import interior2 from "./assets/Interior/2.jpg";
import interior3 from "./assets/Interior/3.jpg";
import interior4 from "./assets/Interior/4.jpg";
import interior5 from "./assets/Interior/5.jpg";
import interior6 from "./assets/Interior/6.jpg";
import interior7 from "./assets/Interior/7.jpg";
import interior8 from "./assets/Interior/8.jpg";
import interior9 from "./assets/Interior/9.jpg";
import interior10 from "./assets/Interior/10.jpg";
import interior11 from "./assets/Interior/11.jpg";
import interior12 from "./assets/Interior/12.jpg";
import interior13 from "./assets/Interior/13.jpg";
import interior14 from "./assets/Interior/14.jpg";
import interior15 from "./assets/Interior/15.jpg";
import interior16 from "./assets/Interior/16.jpg";
import interior17 from "./assets/Interior/17.jpg";
import interior18 from "./assets/Interior/18.jpg";
import interior19 from "./assets/Interior/19.jpg";
import interior20 from "./assets/Interior/20.jpg";
import interior21 from "./assets/Interior/21.jpg";
import interior22 from "./assets/Interior/22.jpg";
import interior23 from "./assets/Interior/23.jpg";
import interior24 from "./assets/Interior/24.jpg";
import interior25 from "./assets/Interior/25.jpg";
import interior26 from "./assets/Interior/26.jpg";
import interior27 from "./assets/Interior/27.jpg";
import interior28 from "./assets/Interior/28.jpg";
import interior29 from "./assets/Interior/29.jpg";
import ext01 from "./assets/Exterior/Ext01.jpg";
import ext10 from "./assets/Exterior/Ext10.jpg";
import ext02 from "./assets/Exterior/Ext02.jpg";
import ext2 from "./assets/Exterior/ext2.jpg";
import ext3 from "./assets/Exterior/Ext33.jpg";
import ext5 from "./assets/Exterior/Ext5.jpg";
import butterChicken from "./assets/Butter Chhicken.webp";
import chickenTikka from "./assets/Chicken Tikka Masala.jpg";
import lambCurry from "./assets/Lamb-Curry.jpg";
import garlicNaan from "./assets/Garlic Naan.jpg";
import chickenCurry from "./assets/Chicken Curry.webp";
import chicken65 from "./assets/Chicken 65.jpg";
import gulabJamun from "./assets/Gulab Jamun.jpg";
import aaloParatha from "./assets/Aalo Paratha.webp";
import aaluGobi from "./assets/Aalu Gobi.webp";
import aaluMatar from "./assets/Aalu Matar.jpg";
import aaluPuri from "./assets/Aalu Puri.webp";
import bainganBharta from "./assets/Baingan Bharta.jpg";
import bananaShake from "./assets/Banana Shake.jpg";
import chanaChaat from "./assets/Chana Chaat.jpg";
import chholeBhature from "./assets/Chhole Bhature.webp";
import chickenChangezi from "./assets/Chicken Changezi.jpg";
import kadhaiPaneer from "./assets/Kadhai Paneer.jpg";
import mangoLassi from "./assets/Mango Lassi.jpg";
import matarPaneer from "./assets/Matar-Paneer.jpg";
import mixPakori from "./assets/Mix Pakori.jpg";
import onionBhaji from "./assets/Onion Bhaji.jpg";
import onionKulcha from "./assets/Onion Kulcha (1).jpg";
import paaniPuri from "./assets/Paani Puri.jpg";
import roastedPrown from "./assets/Roasted Prown.jpg";
import samosaPlate from "./assets/Samosa Plate.webp";
import shahiKorma from "./assets/Shahi Korma.jpg";
import shahiPaneer from "./assets/Shahi Paneer.jpg";
import sweetLassi from "./assets/Sweet Lassi.jpg";
import tandooriChicken from "./assets/Tandoori Chicken.jpg";
import tandooriRoti from "./assets/Tandoori Roti.webp";
import vegSamosa from "./assets/Veg Samosa.jpg";
import indianGreenSalad from "./assets/Indian Green Salad.jpg";
import chickenVindalo from "./assets/Chicken Vindalo.jpg";
import butterNaan from "./assets/Butter Naan.jpg";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dishes = [
    {
      name: "Butter Chicken",
      img: butterChicken,
      price: 38,
    },
    {
      name: "Chicken Tikka Masala",
      img: chickenTikka,
      price: 42,
    },
    {
      name: "Lamb Curry",
      img: lambCurry,
      price: 48,
    },
    {
      name: "Garlic Naan",
      img: garlicNaan,
      price: 10,
    },
    {
      name: "Chicken Curry",
      img: chickenCurry,
      price: 36,
    },
    {
      name: "Chicken 65",
      img: chicken65,
      price: 32,
    },
    {
      name: "Gulab Jamun",
      img: gulabJamun,
      price: 12,
    },
    {
  name: "Aalo Paratha",
  img: aaloParatha,
  price: 12,
},
{
  name: "Aalu Gobi",
  img: aaluGobi,
  price: 34,
},
{
  name: "Aalu Matar",
  img: aaluMatar,
  price: 34,
},
{
  name: "Aalu Puri",
  img: aaluPuri,
  price: 44,
},
{
  name: "Baingan Bharta",
  img: bainganBharta,
  price: 38,
},
{
  name: "Banana Shake",
  img: bananaShake,
  price: 18,
},

{
  name: "Chana Chaat",
  img: chanaChaat,
  price: 18,
},
{
  name: "Chhole Bhature",
  img: chholeBhature,
  price: 44,
},
{
  name: "Chicken Changezi",
  img: chickenChangezi,
  price: 38,
},
{
  name: "Kadhai Paneer",
  img: kadhaiPaneer,
  price: 38,
},
{
  name: "Mango Lassi",
  img: mangoLassi,
  price: 18,
},
{
  name: "Matar Paneer",
  img: matarPaneer,
  price: 38,
},
{
  name: "Mix Pakori",
  img: mixPakori,
  price: 28,
},
{
  name: "Onion Bhaji",
  img: onionBhaji,
  price: 28,
},
{
  name: "Onion Kulcha",
  img: onionKulcha,
  price: 14,
},
{
  name: "Paani Puri",
  img: paaniPuri,
  price: 18,
},
{
  name: "Roasted Prown",
  img: roastedPrown,
  price: 38,
},
{
  name: "Samosa Plate",
  img: samosaPlate,
  price: 24,
},
{
  name: "Shahi Korma",
  img: shahiKorma,
  price: 42,
},
{
  name: "Shahi Paneer",
  img: shahiPaneer,
  price: 38,
},
{
  name: "Sweet Lassi",
  img: sweetLassi,
  price: 18,
},
{
  name: "Tandoori Chicken",
  img: tandooriChicken,
  price: 28,
},
{
  name: "Tandoori Roti",
  img: tandooriRoti,
  price: 7,
},
{
  name: "Veg Samosa",
  img: vegSamosa,
  price: 10,
},
{
  name: "Indian Green Salad",
  img: indianGreenSalad,
  price: 18,
},
{
  name: "Chicken Vindalo",
  img: chickenVindalo,
  price: 38,
},
{
  name: "Butter Naan",
  img: butterNaan,
  price: 8,
},
  ];
  const categories = {
  "Snacks": [
    "Chicken 65",
    "Chana Chaat",
    "Mix Pakori",
    "Onion Bhaji",
    "Paani Puri",
    "Samosa Plate",
    "Veg Samosa",
    "Tandoori Chicken"
  ],

  "Main Courses": [
    "Butter Chicken",
    "Chicken Tikka Masala",
    "Lamb Curry",
    "Chicken Curry",
    "Aalu Gobi",
    "Aalu Matar",
    "Baingan Bharta",
    "Chicken Changezi",
    "Kadhai Paneer",
    "Matar Paneer",
    "Roasted Prown",
    "Shahi Korma",
    "Shahi Paneer",
    "Chicken Vindalo"
  ],

  "Breads & Rice": [
    "Garlic Naan",
    "Butter Naan",
    "Onion Kulcha",
    "Tandoori Roti",
    "Aalo Paratha",
    "Aalu Puri",
    "Chhole Bhature"
  ],

  "Juices & Desserts": [
    "Banana Shake",
    "Mango Lassi",
    "Sweet Lassi",
    "Gulab Jamun",
    "Indian Green Salad"
  ]
};

const whatsappNumber = "8617769034539"; 
return (
    <>
    <nav className="navbar">
  <h2>Curry Masala Indian Restaurant</h2>

  <button
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    ☰
  </button>

  <ul className={menuOpen ? "nav-links active" : "nav-links"}>
    <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
    <li><a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a></li>
    <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
    <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
    <li><a href="#jobs" onClick={() => setMenuOpen(false)}>Jobs</a></li>
  </ul>
</nav>

      <section
  id="home"
  className="hero"
  style={{
    backgroundImage: `linear-gradient(rgba(0,0,0,0.20), rgba(0,0,0,0.30)), url(${ext01})`
  }}
>

<div className="hero-content">

<p className="hero-description">
  Experience the Finest Indian & South East Asian Cuisine
</p>

<div className="hero-awards">

  <div className="award-card">
    <span className="award-icon">🏆</span>
    <span>#1 RANKED</span>
  </div>

  <div className="award-card">
    <span className="award-icon">⭐</span>
    <span>⭐ 4.9 ★ | 950+ Reviews</span>
  </div>

  <div className="award-card">
    <span className="award-icon">🏅</span>
    <span>MOST POPULAR AMONG EXPATS</span>
  </div>

</div>
</div>

        <a
  href={`https://wa.me/${whatsappNumber}`}
  target="_blank"
  rel="noreferrer"
>
  <button className="hero-btn">Order on WhatsApp</button>
  
</a>
      </section>

      <section id="menu" className="menu-section">
  <h2>Our Menu</h2>
  
  <div className="menu-grid-scroll">
    <div className="menu-dropdown">

  {Object.entries(categories).map(([category, names]) => (
    <details key={category} open>
      <summary className="category-title">
        {category}
      </summary>

      <div className="menu-grid">
        {dishes
          .filter(dish => names.includes(dish.name))
          .map((dish, idx) => (
            <div className="card" key={idx}>
              <img src={dish.img} alt={dish.name} />
              <h3>{dish.name}</h3>
              <p>¥{dish.price}</p>
            </div>
          ))}
      </div>

    </details>
  ))}

</div>
  </div>
</section>

      <section id="about" className="about-section">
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
      <section id="reviews" className="reviews-section">

<div className="reviews-header">

<span className="reviews-small">
Guest Experiences
</span>

<h2>What Our Guests Say</h2>

<div className="reviews-divider">
<span>✦ ✦</span>
</div>

</div>

<div className="reviews-grid">

<div className="review-card">

<div className="review-top">

<div className="review-avatar">P</div>

<div className="review-user">
<h3>Priya Sharma</h3>
<p>India • Hebei Medical University</p>
</div>

<div className="review-stars">★★★★★</div>

</div>

<p className="review-text">
"After two years in China, Curry Masala is the only place that truly reminds me of home. The Butter Chicken tastes exactly like Delhi."
</p>

<span className="review-food">
TRIED: Butter Chicken • Garlic Naan
</span>

</div>

<div className="review-card">

<div className="review-top">

<div className="review-avatar">M</div>

<div className="review-user">
<h3>Marcus Hoffmann</h3>
<p>Germany • English Teacher</p>
</div>

<div className="review-stars">★★★★★</div>

</div>

<p className="review-text">
"Best Indian restaurant in Shijiazhuang. Every visitor I bring here leaves impressed. Service is outstanding."
</p>

<span className="review-food">
TRIED: Chicken Tikka • Garlic Rice
</span>

</div>

<div className="review-card">

<div className="review-top">

<div className="review-avatar">L</div>

<div className="review-user">
<h3>Li Wei</h3>
<p>China • Food Blogger</p>
</div>

<div className="review-stars">★★★★★</div>

</div>

<p className="review-text">
"非常正宗的印度菜，环境很好，服务热情，是石家庄最好的印度餐厅。"
</p>

<span className="review-food">
TRIED: Lamb Rogan Josh
</span>

</div>

</div>

</section>

     <section className="gallery-section">
  <h2>Our Restaurant</h2>

  <div className="gallery-grid">
    <img src={ext01} alt="Restaurant Exterior" />
    <img src={ext10} alt="Restaurant Exterior" />
    <img src={ext02} alt="Restaurant Exterior" />
    <img src={ext2} alt="Restaurant Exterior" />
    <img src={ext3} alt="Restaurant Exterior" className="entrance-photo" />
    <img src={ext5} alt="Restaurant Exterior" />
    
  </div>
</section>
<section className="interior-section">
  <h2>Our Restaurant Interiors</h2>

  <div className="gallery-grid">
    <img src={interior1} alt="Restaurant Interior" />
    <img src={interior2} alt="Restaurant Interior" />
    <img src={interior3} alt="Restaurant Interior" />
    <img src={interior4} alt="Restaurant Interior" />
    <img src={interior5} alt="Restaurant Interior" />
    <img src={interior6} alt="Restaurant Interior" />
    <img src={interior7} alt="Restaurant Interior" />
    <img src={interior8} alt="Restaurant Interior" />
    <img src={interior9} alt="Restaurant Interior" />
    <img src={interior10} alt="Restaurant Interior" />
    <img src={interior11} alt="Restaurant Interior" />
    <img src={interior12} alt="Restaurant Interior" />
    <img src={interior13} alt="Restaurant Interior" />
    <img src={interior14} alt="Restaurant Interior" />
    <img src={interior15} alt="Restaurant Interior" />
    <img src={interior16} alt="Restaurant Interior" />
    <img src={interior17} alt="Restaurant Interior" />
    <img src={interior18} alt="Restaurant Interior" />
    <img src={interior19} alt="Restaurant Interior" />
    <img src={interior20} alt="Restaurant Interior" />
    <img src={interior21} alt="Restaurant Interior" />
    <img src={interior22} alt="Restaurant Interior" />
    <img src={interior23} alt="Restaurant Interior" />
    <img src={interior24} alt="Restaurant Interior" />
    <img src={interior25} alt="Restaurant Interior" />
    <img src={interior26} alt="Restaurant Interior" />
    <img src={interior27} alt="Restaurant Interior" />
    <img src={interior28} alt="Restaurant Interior" />
    <img src={interior29} alt="Restaurant Interior" />
  </div>
</section>
<section className="food-section">
  <h2>Our Food</h2>

  <div className="gallery-grid">
    <img src={butterChicken} alt="Butter Chicken" />
    <img src={chickenTikka} alt="Chicken Tikka Masala" />
    <img src={lambCurry} alt="Lamb Curry" />
    <img src={garlicNaan} alt="Garlic Naan" />
    <img src={chickenCurry} alt="Chicken Curry" />
    <img src={chicken65} alt="Chicken 65" />
    <img src={gulabJamun} alt="Gulab Jamun" />
    <img src={aaloParatha} alt="Aalo Paratha" />
    <img src={aaluGobi} alt="Aalu Gobi" />
    <img src={aaluMatar} alt="Aalu Matar" />
    <img src={aaluPuri} alt="Aalu Puri" />
    <img src={bainganBharta} alt="Baingan Bharta" />
    <img src={bananaShake} alt="Banana Shake" />
    <img src={chanaChaat} alt="Chana Chaat" />
    <img src={chholeBhature} alt="Chhole Bhature" />
    <img src={chickenChangezi} alt="Chicken Changezi" />
    <img src={kadhaiPaneer} alt="Kadhai Paneer" />
    <img src={mangoLassi} alt="Mango Lassi" />
    <img src={matarPaneer} alt="Matar Paneer" />
    <img src={mixPakori} alt="Mix Pakori" />
    <img src={onionBhaji} alt="Onion Bhaji" />
    <img src={onionKulcha} alt="Onion Kulcha" />
    <img src={paaniPuri} alt="Paani Puri" />
    <img src={roastedPrown} alt="Roasted Prawn" />
    <img src={samosaPlate} alt="Samosa Plate" />
    <img src={shahiKorma} alt="Shahi Korma" />
    <img src={shahiPaneer} alt="Shahi Paneer" />
    <img src={sweetLassi} alt="Sweet Lassi" />
    <img src={tandooriChicken} alt="Tandoori Chicken" />
    <img src={tandooriRoti} alt="Tandoori Roti" />
    <img src={vegSamosa} alt="Veg Samosa" />
    <img src={indianGreenSalad} alt="Indian Green Salad" />
    <img src={chickenVindalo} alt="Chicken Vindaloo" />
    <img src={butterNaan} alt="Butter Naan" />
  </div>
</section>

<section id="jobs" className="jobs-section">

  <h2>We're Hiring</h2>
  <p className="jobs-subtitle">
    Join the Curry Masala family and build your career with us.
  </p>

  <div className="job-features">

    <div className="job-box">
      <div className="job-icon">👨‍🍳</div>
      <h3>Open Positions</h3>
      <p>
        Indian Curry Chef<br/>
        Tandoori Chef<br/>
        Waiter / Waitress<br/>
        Restaurant Manager
      </p>
    </div>

    <div className="job-box">
      <div className="job-icon">🏠</div>
      <h3>Benefits</h3>
      <p>
        Free Accommodation<br/>
        Staff Meals<br/>
        Friendly Team
      </p>
    </div>

    <div className="job-box">
      <div className="job-icon">📄</div>
      <h3>Legal Support</h3>
      <p>
        Work Permit<br/>
        Visa Assistance
      </p>
    </div>

    <div className="job-box">
      <div className="job-icon">💰</div>
      <h3>Salary</h3>
      <p>
        Competitive Pay<br/>
        Performance Bonus
      </p>
    </div>

  </div>

  <a
    href="YOUR_GOOGLE_FORM_OR_WHATSAPP_LINK"
    target="_blank"
    rel="noreferrer"
  >
    <button className="apply-btn">
      Apply on WhatsApp
    </button>
  </a>
</section>
      <section id="contact" className="contact-section">
  <h2>Find Curry Masala</h2>

  <div className="contact-wrapper">

    {/* Map - Left side */}
    <div className="luxury-map">
      <div className="grid-line horizontal"></div>
      <div className="grid-line vertical"></div>

      <div className="location-box">
        Hebei Medical University
      </div>

      <div className="location-marker">
        <div className="marker-inner"></div>
      </div>

      <div className="restaurant-label">
        Curry Masala · Shop 24
      </div>
    </div>

    {/* Info Cards - Right side */}
    <div className="contact-info">
  <div className="contact-card">

  <h3>📍 Address</h3>

  <p>
    Shop No. 24 Yuejin Road 17<br />
    Changan District<br />
    Shijiazhuang City<br />
    Hebei, China
  </p>

  <hr />

  <h3>🕒 Opening Hours</h3>

  <p>
    Monday – Sunday<br />
    11:00 AM – 11:00 PM
  </p>
<hr />

<h3>📞 Call Us</h3>

<p className="phone-number">
  +86 17769034539
</p>

<a href="tel:+8617769034539" className="call-btn">
  Call Now
</a>
  <a
    href="https://uri.amap.com/search?keyword=河北省石家庄市长安区跃进路和华药东街交叉口路西"
    target="_blank"
    rel="noreferrer"
    className="map-btn"
  >
    Open in Amap
  </a>

</div>
    </div>
  </div>
</section>

<a
  href="https://wa.me/8617769034539"
  target="_blank"
  rel="noreferrer"
  className="whatsapp-btn"
>
  WhatsApp Us
</a>

</>
);
}

export default App;