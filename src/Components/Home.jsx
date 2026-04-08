import React, { useState,useEffect } from "react";
import "../assets/style/style.css";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import  icon from "../assets/images/icon.jpg";
import  image1 from "../assets/images/img.jpg";
import  image2 from "../assets/images/img1.jpg";
import  image3 from "../assets/images/img2.jpg";
import  image4 from "../assets/images/img3.jpg";
import  image5 from "../assets/images/a2.jpg";
import  image6 from "../assets/images/p1.jpg";
import  image7 from "../assets/images/p2.jpg";
import  image8 from "../assets/images/p3.jpg";
function Home() {
const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "none",
  outline: "none",
  background: "rgba(255,255,255,0.1)",
  color: "#fff",
};
// Testimonials
  const slides = [
    { name: "Kathick.M",text: "The meat quality is always fresh and delicious. Delivery is fast and packaging is very hygienic.", img: image6 },
    { name: "Priya S.", text: "Excellent taste and top-quality products every time. Highly recommended for meat lovers.", img: image7 },
    { name: "Ramesh K.", text: "Fresh, clean, and perfectly packed meat. Their service makes shopping so easy and reliable", img: image8 },
  ];

  const [current, setCurrent] = useState(0);
  const changeSlide = (idx) => setCurrent(idx);

  // Auto slide every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

const [cart, setCart] = useState([]);
const handleAddToCart = (product) => {
  setCart((prevCart) => {
    const exist = prevCart.find((item) => item.name === product.name);

    if (exist) {
      // increase quantity
      return prevCart.map((item) =>
        item.name === product.name
          ? { ...item, qty: item.qty + 1 }
          : item
      );
    } else {
      // add new product
      return [...prevCart, { ...product, qty: 1 }];
    }
  });
};
useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

useEffect(() => {
  const savedCart = JSON.parse(localStorage.getItem("cart"));
  if (savedCart) setCart(savedCart);
}, []);
const categories = [
  "PORK",
  "POULTRY",
  "SAUSAGE",
  "FISH",
  "CRAB",
  "LAMB",
  "EGG",
];

const productsData = {

   PORK: [
    {
      name: "Pork bely",
      price: 1500,
      oldPrice: 3600,
      img: "https://webstrot.com/html/butcher/images/product/pc7.png",
      description: "Fresh and premium quality geese meat."

    
    },
    {
      name: "pork ribs",
      price: 2500,
      oldPrice: 3600,
      img: "https://webstrot.com/html/butcher/images/product/pc8.png",
      description: "Fresh and premium quality geese meat."
    },
    {
      name: "pork steak",
      price: 2000,
      oldPrice: 4000,
      img:"https://webstrot.com/html/butcher/images/product/pc9.png",
       description: "Fresh and premium quality geese meat."
    },
  ],
  POULTRY: [
    {
      name: "Chickens",
      price: 1000,
      oldPrice: 2000,
      img: "https://webstrot.com/html/butcher/images/product/pc21.png",
      description: "Premium quality poultry sourced."
    },
    {
      name: "Geese",
      price: 3000,
      oldPrice: 4600,
      img: "https://webstrot.com/html/butcher/images/product/pc22.png",
       description: "Premium quality poultry sourced."
    },
    {
      name: "Guinea Fowl",
      price: 2500,
      oldPrice: 4600,
      img: "https://webstrot.com/html/butcher/images/product/pc23.png",
       description: "Premium quality poultry sourced."
    },
  ],
   SAUSAGE: [
    {
      name: "kurobuta pork",
      price: 2000,
      oldPrice: 4600,
      img: "https://webstrot.com/html/butcher/images/product/pc11.png",
    },
    {
      name: "Butifarra pork",
      price: 3000,
      oldPrice: 4600,
      img: "https://webstrot.com/html/butcher/images/product/pc10.png",
    },
    {
      name: "Fuet boiled sausage",
      price: 1700,
      oldPrice: 2600,
      img: "https://webstrot.com/html/butcher/images/product/pc12.png",
    },
  ],
   FISH: [
    {
      name: "Alaskan salmon",
      price: 4500,
      oldPrice: 5600,
      img: "https://webstrot.com/html/butcher/images/product/pc18.png",
    },
    {
      name: "Herring",
      price: 3600,
      oldPrice: 4600,
      img: "https://webstrot.com/html/butcher/images/product/pc19.png",
    },
    {
      name: "Rainbow trout",
      price: 1500,
      oldPrice: 2600,
      img: "https://webstrot.com/html/butcher/images/product/pc20.png",
    },
  ],
  CRAB: [
    {
      name: "Cocktail claws",
      price: 3500,
      oldPrice: 4500,
      img: "https://webstrot.com/html/butcher/images/product/pc25.png",
    },
    {
      name: "Colossal Lamp",
      price: 1800,
      oldPrice: 2100,
      img: "https://webstrot.com/html/butcher/images/product/pc26.png",
    },
    {
      name: "Culinary jumbo",
      price: 2400,
      oldPrice: 3900,
      img: "https://webstrot.com/html/butcher/images/product/pc27.png",
    },
  ],
  LAMB: [
    {
      name: "Lamb leg sirloin",
      price: 2100,
      oldPrice: 2400,
      img: "https://webstrot.com/html/butcher/images/product/pc4.png",
    },
    {
      name: "lamb loin roast",
      price: 2000,
      oldPrice: 3600,
      img: "https://webstrot.com/html/butcher/images/product/pc5.png",
    },
    {
      name: "lamb rib chops",
      price: 2200,
      oldPrice: 2600,
      img: "https://webstrot.com/html/butcher/images/product/pc6.png",
    },
  ],
  EGG: [
    {
      name: "Chickens",
      price: 1100,
      oldPrice: 1900,
      img: "https://webstrot.com/html/butcher/images/product/pc15.png",
    },
    {
      name: "guinea fowl",
      price: 900,
      oldPrice: 1000,
      img: "https://webstrot.com/html/butcher/images/product/pc16.png",
    },
    {
      name: "turkeys",
      price: 1500,
      oldPrice: 1600,
      img: "https://webstrot.com/html/butcher/images/product/pc17.png",
    },
  ],
};


  const [activeCategory, setActiveCategory] = useState("POULTRY");
  return (
    <>
      
      <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
   style={{ background: "linear-gradient(45deg, #d73b2aff, #d72923ff)" }}
>
  <div className="container-fluid">

    {/* Brand Logo + Text */}
    <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "50px", height: "50px", borderRadius: "8px" }}
      />

      {/* CO + MIC different colors */}
      <span className="fs-4 fw-bold">
        <span style={{ color: "#71c4e2ff" }}>Meat</span>
            <span style={{ color: "#e199e3ff" }}>Hub</span>
      </span>
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
<div className="collapse navbar-collapse" id="mainNavbar">

      {/* Center Menu */}
    <ul className="navbar-nav ms-auto align-items-lg-center">
  <li className="nav-item mx-2">
    <Link to="/" className="nav-link text-black">Home</Link>
  </li>

  <li className="nav-item mx-2">
    <Link to="/About" className="nav-link text-black">About</Link>
  </li>

  <li className="nav-item mx-2">
    <Link to="/Blog" className="nav-link text-black">Blog</Link>
  </li>

  <li className="nav-item mx-2 mb-1">
    <Link to="/Cart"  className="btn btn-primary fw-bold px-3 py-1">
      Cart ({cart.length})
    </Link>
  </li>

  <li className="nav-item mx-2 mb-1">
    <Link to="/Order" className="btn btn-primary fw-bold px-3 py-1">
      Orders
    </Link>
  </li>
</ul>

       
      </div>
    </div>
    </nav>

<section
  className="hero-section d-flex align-items-center"
  style={{ backgroundImage: `url(${image1})` }}
>
  <div className="overlay"></div>

  <div className="container position-relative text-white">

    {/* TEXT */}
    <div className="row">
      <div className="col-lg-4 col-md-6">
        <h1 className="hero-title fw-bold">
          ORGANIC MEAT <br />
          AND SUSTAINABLE <br />
          SEA FOOD FOR YOU
        </h1>

        <button className="btn btn-danger rounded-pill px-4 py-2 mt-3 mb-4">
          SHOP NOW
        </button>
      </div>
    </div>
    <hr
  className="mb-5"
  style={{ height: "4px", backgroundColor: "white", border: "none" }}
/>

    {/* FEATURE CARDS */}
    <div className="row feature-row g-4">

      <div className="col-md-4 col-12">
        <div className="feature-box d-flex align-items-center">
          <img
            src={image2}
            alt="meat"
            className="icon me-3"
          />
          <div>
            <h6>Free Delivery on orders over £50</h6>
            <p>Fresh quality products delivered with care.</p>
          </div>
        </div>
      </div>

      <div className="col-md-4 col-12">
        <div className="feature-box d-flex align-items-center">
          <img
            src={image3}
            alt="meat"
            className="icon me-3"
          />
          <div>
            <h6>Cut to order by Master Butchers</h6>
            <p>Premium cuts prepared for your satisfaction.</p>
          </div>
        </div>
      </div>

      <div className="col-md-4 col-12">
        <div className="feature-box d-flex align-items-center">
          <img
            src={image4}
            alt="meat"
            className="icon me-3"
          />
          <div>
            <h6>Choose your own Delivery Date</h6>
            <p>Quality you can trust in every order.</p>
          </div>
        </div>
      </div>

    </div>

  </div>
</section>


<section className="about-section py-5">
  <div className="container">
    <div className="row align-items-center">

      {/* LEFT IMAGE */}
      <div className="col-lg-6 mb-4 mb-lg-0">
        <img
          src={image5}
          alt="meat"
          className="img-fluid rounded shadow"
        />
      </div>

      {/* RIGHT CONTENT */}
      <div className="col-lg-6">
        <h2 className="fw-bold mb-3">About Our Firm’s Meat</h2>

         <div className="underline mb-5"></div>

        <p className="text-muted">Our journey begins at the source, where we partner with experienced farmers who raise livestock in clean and natural environments. This ensures that the meat you receive is not only fresh but also rich in flavor and nutrition.
           We believe that quality starts from the ground up, and we never compromise on it.</p>

        <p className="text-muted">At our facility, skilled butchers handle each cut with precision and care. From trimming to packaging, every step is carried out under strict hygiene standards to maintain safety and freshness.
           Whether it’s tender cuts for daily cooking or premium selections for special occasions, we ensure consistency in every order.</p>   

        <p className="text-muted">
          We take pride in delivering premium-quality meat sourced from trusted farms that follow ethical and sustainable practices. 
          Every product is carefully selected to ensure freshness, taste, and nutritional value.
        </p>

        <p className="text-muted">
          Our expert butchers prepare each cut with precision, maintaining the highest hygiene standards. 
          From farm to table, we ensure that every step meets strict quality checks.
        </p>

        <p className="text-muted">
          Whether you're looking for everyday essentials or specialty cuts, we provide a wide range of options tailored to your needs. 
          Experience unmatched quality and flavor in every bite.
        </p>

        <button className="btn btn-danger mt-3 px-4 py-2 rounded-pill">
          Learn More
        </button>
      </div>

    </div>
  </div>
</section>

<section className="delivery-section py-5 text-center">
  <div className="container">

    {/* TITLE */}
    <h2 className="fw-bold mb-2">Home Delivery</h2>
    <p className="text-muted mb-4">know about our delivery processes</p>

    <div className="underline mb-5"></div>

    {/* STEPS */}
    <div className="row align-items-center">

      {/* STEP 1 */}
      <div className="col-md-2 col-6 mb-4">
        <div className="step-box">
          <div className="icon-circle">🍗</div>
          <h6 className="mt-3 step-title">CHOOSE</h6>
          <p>Nunc elementum purus ex iaculis eifend.<br />Curabitur bibendum odio</p>
        </div>
      </div>

      {/* ARROW */}
      <div className="col-md-1 d-none d-md-block arrow">➜</div>

      {/* STEP 2 */}
      <div className="col-md-2 col-6 mb-4">
        <div className="step-box">
          <div className="icon-circle">📦</div>
          <h6 className="mt-3 step-title">RECIEVE</h6>
          <p>Aunc elementum purus ex iaculis eifend.<br />Curabitur bibendum odio</p>
        </div>
      </div>

      {/* ARROW */}
      <div className="col-md-1 d-none d-md-block arrow">➜</div>

      {/* STEP 3 */}
      <div className="col-md-2 col-6 mb-4">
        <div className="step-box">
          <div className="icon-circle">🍳</div>
          <h6 className="mt-3 step-title">COOK</h6>
          <p>Nunc elementum purus ex iaculis eifend.<br />Curabitur bibendum odio</p>
        </div>
      </div>

      {/* ARROW */}
      <div className="col-md-1 d-none d-md-block arrow">➜</div>

      {/* STEP 4 */}
      <div className="col-md-2 col-6 mb-4">
        <div className="step-box">
          <div className="icon-circle">🍽️</div>
          <h6 className="mt-3 step-title">EAT</h6>
          <p>Aunc elementum purus ex iaculis eifend.<br />Curabitur bibendum odio</p>
        </div>
      </div>

    </div>

  </div>
</section>





    <section className="product-section py-5">
      <div className="container">
        <div className="row">

<h2 className="fw-bold mb-2">Our product's</h2>
    <p className="text-muted mb-4">xperience premium delivery designed for quality and speed</p>

    
          {/* SIDEBAR */}
        <div className="col-lg-3 mb-4">
  <div className="sidebar">
    {categories.map((cat, index) => (
      <div
        key={index}
        className={`sidebar-item ${
          activeCategory === cat ? "active" : ""
        }`}
        onClick={() => setActiveCategory(cat)}
      >
        {cat}
      </div>
    ))}
  </div>
</div>
          {/* PRODUCTS */}
          <div className="col-lg-9">
            <div className="row g-4">
              {(productsData[activeCategory] || []).map((item, index) => (
                <div className="col-md-4" key={index}>
                  <div className="product-card">

                    <img src={item.img} alt="" />

                    <h5>{item.name}</h5>

                    <div className="stars">⭐⭐⭐⭐⭐</div>

                    <div className="price">
                      <span className="new-price">{item.price}$</span>
                      <span className="old-price">{item.oldPrice}$</span>
                      <p>{item.description}</p>
                    </div>
                    <button
                      className="btn btn-danger rounded-pill px-4"
                       onClick={() => handleAddToCart(item)}
                       >
                      ADD CART
                       </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-5">
              <button className="btn view-btn px-5 bg-danger text-white py-2 rounded-pill">
                VIEW ALL
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
 <section className="stats-section py-5">
  <div className="container">
    <div className="row text-center g-4">

      {/* ITEM 1 */}
      <div className="col-lg-3 col-md-6">
        <div className="stat-box">
          <h1>120</h1>
          <div className="stat-label">CUSTOMER’S</div>
        </div>
      </div>

      {/* ITEM 2 */}
      <div className="col-lg-3 col-md-6">
        <div className="stat-box">
          <h1>80</h1>
          <div className="stat-label">MEATS TYPE’S</div>
        </div>
      </div>

      {/* ITEM 3 */}
      <div className="col-lg-3 col-md-6">
        <div className="stat-box">
          <h1>90</h1>
          <div className="stat-label">ORGANIC FARM’S</div>
        </div>
      </div>

      {/* ITEM 4 */}
      <div className="col-lg-3 col-md-6">
        <div className="stat-box">
          <h1>60</h1>
          <div className="stat-label">OUTLET’S</div>
        </div>
      </div>

    </div>
  </div>
</section>
{/* Testimonials */}
      <section style={{ padding: "60px 40px", textAlign: "center" }}>
        <h2 style={{ color: "#d3392b", marginBottom: "10px", fontWeight: "700", fontSize: "2.2rem" }}>Our Clients Say</h2>
        <p style={{ color: "#555", fontSize: "1rem", marginBottom: "40px" }}>Fresh meat, happy customers!</p>

        <div
          className="carousel"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "30px",
            position: "relative",
          }}
        >
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className={`testimonial-card ${current===idx?'active':'inactive'}`}
              style={{
                maxWidth: "400px",
                padding: "40px",
                borderRadius: "20px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                textAlign: "center",
                opacity: current===idx ? 1 : 0,
                transform: current===idx ? 'scale(1)' : 'scale(0.9)',
                transition: 'all 0.6s ease',
                position: current===idx ? 'relative' : 'absolute',
              }}
            >
              <img src={slide.img} alt={slide.name} style={{ width: "120px", height: "120px", borderRadius: "50%", objectFit: "cover", marginBottom: "20px", border: "3px solid #d3392b" }} />
              <h3 style={{ color: "#333", marginBottom: "5px" }}>{slide.name}</h3>
              <p style={{ color: "#555", marginTop: "10px", fontSize: "0.95rem" }}>{slide.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section
  style={{
    position: "relative",
    padding: "100px 20px",
    
    backgroundAttachment: window.innerWidth < 768 ? "scroll" : "fixed",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
  }}
>
  {/* Overlay */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "rgba(0,0,0,0.75)",
      zIndex: 1,
    }}
  ></div>

  <div className="container" style={{ position: "relative", zIndex: 2 }}>
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "40px",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* LEFT INFO */}
      <div style={{ flex: "1 1 300px", color: "#fff" }}>
        <h3 style={{ marginBottom: "20px" }}>Contact Info</h3>
        <p>📍 12/321 Valluvar Street,Padi, Chennai</p>
        <p>📞 9360814468</p>
        <p>✉️ heritage@gmail.com</p>
      </div>

      {/* RIGHT FORM */}
      <div
        style={{
          flex: "1 1 400px",
          padding: "30px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        <h2 style={{ color: "#fff", marginBottom: "10px" }}>
          Send Your Request
        </h2>

        <input
          type="text"
          placeholder="Name"
          style={inputStyle}
        />
        <input
          type="email"
          placeholder="Email"
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="Phone"
          style={inputStyle}
        />
        <textarea
          placeholder="Message"
          rows="4"
          style={inputStyle}
        ></textarea>

        <button
          style={{
            marginTop: "10px",
            padding: "12px",
            width: "100%",
            border: "none",
            borderRadius: "25px",
            background: "#e74c3c",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          SEND NOW
        </button>
      </div>
    </div>
  </div>
</section>

<footer class="text-light pt-5 meat-footer mt-3">
  <div class="container">
    <div class="row">

     
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold border-bottom pb-2">MeatHUb 🍖</h5>
        <p>
          Premium quality fresh meat delivered to your doorstep.
          Clean, hygienic & farm-fresh every day 🥩.
        </p>
      </div>

      
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold border-bottom pb-2">Quick Links 🔗</h5>
        <ul class="list-unstyled">
          <li><a href="#" class="footer-link">Home</a></li>
          <li><a href="#" class="footer-link">Shop</a></li>
          <li><a href="#" class="footer-link">Fresh Cuts</a></li>
          <li><a href="#" class="footer-link">Offers</a></li>
          <li><a href="#" class="footer-link">Contact</a></li>
        </ul>
      </div>

   
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold border-bottom pb-2">Opening Hours ⏰</h5>
        <p>Mon – Fri: 8:00 AM – 9:00 PM</p>
        <p>Saturday: 8:00 AM – 10:00 PM</p>
        <p>Sunday: 8:00 AM – 6:00 PM</p>
      </div>

   
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold border-bottom pb-2">🔥 Subscribe</h5>
        <p>Get latest offers & fresh stock updates.</p>

        <form>
          <input type="email" class="form-control mb-3" placeholder="Enter your email"/>
          <button class="btn btn-danger w-100 fw-bold">Subscribe</button>
        </form>
      </div>

    </div>
  </div>


  <div class="text-center py-3 mt-4 footer-bottom">
    <p class="mb-0">© 2026 MeatHUb | All Rights Reserved</p>
  </div>
</footer>

    </>
  );
}

export default Home;