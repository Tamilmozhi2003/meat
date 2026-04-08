import React from "react";
import { Link } from "react-router-dom";
import icon from "../assets/images/icon.jpg"; // make sure path is correct
import  image9 from "../assets/images/t1.jpg";
import  image10 from "../assets/images/t2.jpg";
import  image11 from "../assets/images/t3.jpg";

const Navbar = ({ cart = [] }) => {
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
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item mx-2">
              <Link to="/" className="nav-link text-black">
                Home
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link to="/about" className="nav-link text-black">
                About
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link to="/blog" className="nav-link text-black">
                Blog
              </Link>
            </li>

            <li className="nav-item mx-2 mb-1">
              <Link to="/cart"  className="btn btn-primary fw-bold px-3 py-1">
                Cart ({cart?.length || 0})
              </Link>
            </li>

            <li className="nav-item mx-2 mb-1">
              <Link to="/order" className="btn btn-primary fw-bold px-3 py-1">
                Orders
              </Link>
            </li>
          </ul> 
        </div>
      </div>
    </nav>
   <section className="about-section py-5">
  <div className="container">
    <div className="row align-items-center">

      {/* LEFT IMAGES */}
      <div className="col-lg-6 position-relative about-images">

        <img
          src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f"
          alt=""
          className="img-fluid main-img"
        />

        <img
          src="https://images.unsplash.com/photo-1603048297172-c92544798d5a"
          alt=""
          className="img-fluid sub-img"
        />

      </div>

      {/* RIGHT CONTENT */}
      <div className="col-lg-6">
        <h2 className="fw-bold">About Our Firm’s</h2>
        <p className="text-muted">
          We are committed to delivering fresh, hygienic, and premium quality meat products with complete transparency.
        </p>

        <p>
          Our meats are carefully sourced from trusted farms and processed under strict hygiene standards to ensure the best taste and nutrition.
        </p>

        {/* FEATURES */}
        <div className="feature-item">
          <h5>🥩 Hygienic and Healthy</h5>
          <p>Fresh and clean meat processed with care.</p>
        </div>

        <div className="feature-item">
          <h5>🍳 Easy to Cook</h5>
          <p>Ready-to-cook cuts for your convenience.</p>
        </div>

        <div className="feature-item">
          <h5>🌿 Farm Fresh Meats</h5>
          <p>Directly sourced from organic farms.</p>
        </div>

      </div>

    </div>
  </div>
</section>
<section className="team-section py-5">
  <div className="container">
    <div className="row g-4">
<h2 className="fw-bold mb-2">Our Butcher Team</h2>
    <p className="text-muted mb-4">Discover our easy and fast delivery system</p>

    
      <div className="col-md-4">
        <div className="team-card">
          <img src={image9} class="img-fluid" alt=""/>
          <div className="team-content text-center">
            <h5>Shams Tabrez</h5>
            <p>OWNER</p>

            <div class="social-icons">
              <a href="#"><i class="fab fa-facebook-f"></i></a>
              <a href="#"><i class="fab fa-twitter"></i></a>
              <a href="#"><i class="fab fa-google-plus-g"></i></a>
              <a href="#"><i class="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>
      </div>

   
      <div className="col-md-4">
        <div className="team-card">
          <img src={image10} class="img-fluid" alt=""/>
          <div className="team-content text-center">
            <h5>Jhon Doe</h5>
            <p>SNR. BUTCHER</p>

            <div className="social-icons">
              <a href="#"><i class="fab fa-facebook-f"></i></a>
              <a href="#"><i class="fab fa-twitter"></i></a>
              <a href="#"><i class="fab fa-google-plus-g"></i></a>
              <a href="#"><i class="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>
      </div>

     
      <div className="col-md-4">
        <div className="team-card">
          <img src={image11} class="img-fluid" alt=""/>
          <div className="team-content text-center">
            <h5>Lisa Doe</h5>
            <p>SALES PERSON</p>

            <div className="social-icons">
              <a href="#"><i class="fab fa-facebook-f"></i></a>
              <a href="#"><i class="fab fa-twitter"></i></a>
              <a href="#"><i class="fab fa-google-plus-g"></i></a>
              <a href="#"><i class="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

<section className="mission-section py-5">
  <div className="container">
    <div className="row g-4">

      {/* CARD 1 */}
      <div className="col-lg-4 col-md-6">
        <div className="info-card d-flex align-items-center">
          <img
            src="https://webstrot.com/html/butcher/images/pm3.gif"
            alt=""
            className="info-img"
          />
          <div>
            <h5 className="text-danger fw-bold">OUR MISSION</h5>
            <p>
              We deliver fresh and hygienic meat with high quality standards,
              ensuring customer satisfaction every time.
            </p>
          </div>
        </div>
      </div>

      {/* CARD 2 */}
      <div className="col-lg-4 col-md-6">
        <div className="info-card d-flex align-items-center">
          <img
            src="https://webstrot.com/html/butcher/images/pm-1.png"
            alt=""
            className="info-img"
          />
          <div>
            <h5 className="text-danger fw-bold">OUR HISTORY</h5>
            <p>
              With years of experience, we have built trust by providing premium
              meat products sourced from reliable farms.
            </p>
          </div>
        </div>
      </div>

      {/* CARD 3 */}
      <div className="col-lg-4 col-md-6">
        <div className="info-card d-flex align-items-center">
          <img
            src="https://webstrot.com/html/butcher/images/pm-2.gif"
            alt=""
            className="info-img"
          />
          <div>
            <h5 className="text-danger fw-bold">WHAT WE DO</h5>
            <p>
              We offer a wide range of fresh meat cuts, delivered quickly to
              your doorstep with complete care and hygiene.
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
<section className="awards-section text-center py-5">
  <div className="container">
    
    <h2 className="fw-bold">Certificates & Awards</h2>
    <p className="text-muted">What we achieve and what we deliver</p>
    <div className="divider mb-5"></div>

    <div class="row g-4">

      <div className="col-md-3">
        <div className="award-card">
          <i className="fas fa-certificate"></i>
          <h5>ISO Certified</h5>
        </div>
      </div>

    
      <div className="col-md-3">
        <div className="award-card">
          <i className="fas fa-award"></i>
          <h5>Best Company</h5>
        </div>
      </div>

      <div className="col-md-3">
        <div className="award-card">
          <i className="fas fa-trophy"></i>
          <h5>Top Performer</h5>
        </div>
      </div>

      
      <div className="col-md-3">
        <div className="award-card">
          <i className="fas fa-tags"></i>
          <h5>Quality Product</h5>
        </div>
      </div>

    </div>
  </div>
</section>
<section className="py-5 bg-dark text-white">
  <div className="container text-center">

    <h2 className="fw-bold mb-5">Delivery Process</h2>

    <div className="row g-4">

      <div className="col-md-3 col-6">
        <div className="process-box p-4 bg-secondary rounded">
          <i className="bi bi-cart fs-1 text-warning"></i>
          <h6 className="mt-3">Choose</h6>
          <p className="small">Select your favorite fresh meat</p>
        </div>
      </div>

      <div className="col-md-3 col-6">
        <div className="process-box p-4 bg-secondary rounded">
          <i className="bi bi-box-seam fs-1 text-warning"></i>
          <h6 className="mt-3">Pack</h6>
          <p className="small">Carefully packed with hygiene</p>
        </div>
      </div>

      <div className="col-md-3 col-6">
        <div className="process-box p-4 bg-secondary rounded">
          <i className="bi bi-truck fs-1 text-warning"></i>
          <h6 className="mt-3">Deliver</h6>
          <p className="small">Fast delivery to your doorstep</p>
        </div>
      </div>

      <div className="col-md-3 col-6">
        <div className="process-box p-4 bg-secondary rounded">
          <i className="bi bi-emoji-smile fs-1 text-warning"></i>
          <h6 className="mt-3">Enjoy</h6>
          <p className="small">Cook and enjoy fresh meals</p>
        </div>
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

   
      <div clas="col-md-3 mb-4">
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
};

export default Navbar;


 
 

     



      