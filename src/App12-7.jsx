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
import ext1 from "./assets/Exterior/ext1.jpg";
import ext2 from "./assets/Exterior/ext2.jpg";
import ext3 from "./assets/Exterior/ext3.jpg";
import ext4 from "./assets/Exterior/ext4.jpg";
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

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#jobs">Jobs</a></li>
        </ul>
      </nav>

      <section id="home" className="hero">
        <h1>CURRY MASALA</h1>
        <div className="badge-section">
  <div className="badge">
    <span className="badge-text">MEITUAN CERTIFIED</span>
    <h2>#1 RANKED</h2>
    <p>North Indian & South East Asian Kitchen • Shijiazhuang</p>
    <div className="badge-stats">
      <div className="stat">
        <span>⭐ 4.9</span>
        <span>(950+ reviews)</span>
      </div>
      <div className="stat">
        <span>🏆</span>
        <span>Most Popular Among Expats</span>
      </div>
    </div>
  </div>
</div>
<div className="trust-grid">

  <div className="trust-card">
    <h3>🏆 #1 Foreign Restaurant</h3>
    <p>Top Selling Foreign Restaurant on Meituan</p>
  </div>

  <div className="trust-card">
    <h3>🌏 #1 South East Asian Food</h3>
    <p>Highest Rated South East Asian Cuisine</p>
  </div>

  <div className="trust-card">
    <h3>⭐ 4.9 Rating</h3>
    <p>950+ Customer Reviews</p>
  </div>

  <div className="trust-card">
    <h3>✅ Hygiene Certified</h3>
    <p>Clean Kitchen & Food Safety Standards</p>
  </div>

</div>



        <p>
          Butter Chicken • Tandoori Specials • Fresh Naan • Rich Indian Curries
        </p>

        <a
  href={`https://wa.me/${whatsappNumber}`}
  target="_blank"
  rel="noreferrer"
>
  <button>Order on WhatsApp</button>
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

     <section className="gallery-section">
  <h2>Our Restaurant</h2>

  <div className="gallery-grid">
    <img src={ext1} alt="Restaurant Exterior" />
    <img src={ext2} alt="Restaurant Exterior" />
    <img src={ext3} alt="Restaurant Exterior" className="entrance-photo" />
    <img src={ext4} alt="Restaurant Exterior" />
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

  <h3>Available Positions</h3>

  <ul>
    <li>Indian Curry Chef</li>
    <li>Tandoori Chef</li>
    <li>Kitchen Helper</li>
    <li>Waiter / Waitress</li>
    <li>Restaurant Manager</li>
    <li>All Rounder Chef</li>
  </ul>

  <p>
    Interested candidates can apply using the form below.
  </p>
  <a
  href="https://docs.google.com/forms/d/e/1FAIpQLSed8efNXNO4-XOLD30GKLhOACB9c0PXxWRINSNER3mT20CnJg/viewform"
  target="_blank"
  rel="noopener noreferrer"
  className="job-form-link"
>
  Apply for a Job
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
    <div className="contact-overlay">

      <div className="contact-card">
        <h3>📍 Address</h3>
        <p>
          Shop No. 24 Yuejin Road 17<br />
          Changan District<br />
          Shijiazhuang City<br />
          Hebei, China
        </p>
        <a
          href="https://uri.amap.com/search?keyword=河北省石家庄市长安区跃进路和华药东街交叉口路西"
          target="_blank"
          rel="noreferrer"
          className="map-btn"
        >
          Open in Amap
        </a>
      </div>

      <div className="contact-card">
        <h3>🕒 Opening Hours</h3>
        <p>
          Monday – Sunday<br />
          11:00 AM – 11:00 PM
        </p>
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