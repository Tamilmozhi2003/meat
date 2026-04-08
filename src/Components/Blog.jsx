import React from "react";
import { Link } from "react-router-dom";
import icon from "../assets/images/icon.jpg"; // make sure path is correct

import  image12 from "../assets/images/b1.jpg";
import  image13 from "../assets/images/b2.jpg";
import  image14 from "../assets/images/b3.jpg";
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

    <div class="container py-5">
  <div class="row g-4">

     <h2 className="fw-bold mb-4">New’s & Blog’s</h2>

    <div class="col-md-6">
      <div class="custom-card d-flex align-items-center">
        <img src="https://webstrot.com/html/butcher/images/blog1.jpg" class="card-img" alt=""/>
        <div class="card-content">
         
          <h5>juicy and tender meat sed do eiusmod 🍗.</h5>
          <p></p>
        
        </div>
      </div>
    </div>


    <div class="col-md-6">
      <div class="custom-card d-flex align-items-center">
        <img src="https://webstrot.com/html/butcher/images/blog2.jpg" class="card-img" alt=""/>
        <div class="card-content">
         
          <h5>Farm fresh meat delivered daily lorem ipsum 🐐.</h5>
          <p>.</p>
          
        </div>
      </div>
    </div>

  </div>
</div>

    
   <section className="blog-section py-5">
  <div className="container">

    <h2 className="fw-bold mb-4">Our Blog</h2>

    <div className="row g-4">

      {/* BLOG CARD 1 */}
      <div className="col-lg-4 col-md-6">
        <div className="blog-card">
          <img src={image12} alt="" className="blog-img" />
          <div className="p-3">
            <h5 className="fw-bold">The Best Way to Cook Chicken</h5>
            <p className="text-muted">
              Learn simple techniques for perfect chicken every time.
            </p>
            <Link to="/blog-details" className="btn btn-danger btn-sm">
              Read More
            </Link>
          </div>
        </div>
      </div>

      {/* BLOG CARD 2 */}
      <div className="col-lg-4 col-md-6">
        <div className="blog-card">
          <img src={image13} alt="" className="blog-img" />
          <div className="p-3">
            <h5 className="fw-bold">Healthy Eating Tips</h5>
            <p className="text-muted">
              Discover healthy recipes and tips for a balanced diet.
            </p>
            <Link to="/blog-details" className="btn btn-danger btn-sm">
              Read More
            </Link>
          </div>
        </div>
      </div>

      {/* BLOG CARD 3 */}
      <div className="col-lg-4 col-md-6">
        <div className="blog-card">
          <img src={image14} alt="" className="blog-img" />
          <div className="p-3">
            <h5 className="fw-bold">Meat Storage Guide</h5>
            <p className="text-muted">
              Proper storage tips to keep your meat fresh for longer.
            </p>
            <Link to="/blog-details" className="btn btn-danger btn-sm">
              Read More
            </Link>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

<section className="py-5 bg-light">
  <div className="container text-center">

    <h2 className="fw-bold mb-5">Our Services</h2>

    <div className="row g-4">

      <div className="col-md-3 col-6">
        <div className="p-4 shadow-sm bg-white rounded">
          <i className="bi bi-truck fs-1 text-danger"></i>
          <h6 className="mt-3">Fast Delivery</h6>
          <p className="small text-muted">Quick doorstep delivery</p>
        </div>
      </div>

      <div className="col-md-3 col-6">
        <div className="p-4 shadow-sm bg-white rounded">
          <i className="bi bi-flower1 fs-1 text-danger"></i>
          <h6 className="mt-3">Organic Meat</h6>
          <p className="small text-muted">Fresh & natural products</p>
        </div>
      </div>

      <div className="col-md-3 col-6">
        <div className="p-4 shadow-sm bg-white rounded">
          <i className="bi bi-shield-check fs-1 text-danger"></i>
          <h6 className="mt-3">Hygienic</h6>
          <p className="small text-muted">Clean & safe processing</p>
        </div>
      </div>

      <div className="col-md-3 col-6">
        <div className="p-4 shadow-sm bg-white rounded">
          <i className="bi bi-tags fs-1 text-danger"></i>
          <h6 className="mt-3">Best Price</h6>
          <p className="small text-muted">Affordable deals</p>
        </div>
      </div>

    </div>

  </div>
</section>
<section className="py-5 bg-light">
  <div className="container text-center">

    <h2 className="fw-bold mb-5">Why Choose Us</h2>

    <div className="row g-4">

      <div className="col-md-3 col-6">
        <div className="p-4 bg-white rounded shadow-sm">
          <div className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{width: "70px", height: "70px"}}>
            <i className="bi bi-check-lg fs-3"></i>
          </div>
          <h6>Quality Assured</h6>
          <p className="small text-muted">Premium quality meat guaranteed</p>
        </div>
      </div>

      <div className="col-md-3 col-6">
        <div className="p-4 bg-white rounded shadow-sm">
          <div className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{width: "70px", height: "70px"}}>
            <i className="bi bi-star-fill fs-3"></i>
          </div>
          <h6>Top Rated</h6>
          <p className="small text-muted">Trusted by many happy customers</p>
        </div>
      </div>

      <div className="col-md-3 col-6">
        <div className="p-4 bg-white rounded shadow-sm">
          <div className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{width: "70px", height: "70px"}}>
            <i className="bi bi-heart-fill fs-3"></i>
          </div>
          <h6>Customer Love</h6>
          <p className="small text-muted">Loved for freshness and service</p>
        </div>
      </div>

      <div className="col-md-3 col-6">
        <div className="p-4 bg-white rounded shadow-sm">
          <div className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{width: "70px", height: "70px"}}>
            <i className="bi bi-clock fs-3"></i>
          </div>
          <h6>24/7 Service</h6>
          <p className="small text-muted">Always available for your needs</p>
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
};

export default Navbar;

 
 