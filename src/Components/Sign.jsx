import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
     style={{background: "linear-gradient(45deg, #5c1363ff, #8da2d2ff)"}}
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
COMIC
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
           <div className="collapse navbar-collapse justify-content-center" id="mainNavbar">
          <ul className="navbar-nav align-items-lg-center">
                                  <li className="nav-item mx-2">
                                    <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
                                  </li>
                               <li className="nav-item mx-2">
                                    <Link to="/Products" className="nav-link text-black d-flex align-items-center">product</Link>
                                  </li>
                                  <li className="nav-item mx-2">
                                    <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
                                  </li>
                                  <li className="nav-item mx-2">
                                                           <Link to="/Blog" className="nav-link text-black d-flex align-items-center">Blog</Link>
                                                         </li>
                                 
                                   <li className="nav-item mx-2">
                                    <Link to="/Contact" className="nav-link text-black d-flex align-items-center">get in Touch</Link>
                                  </li>             
      
              <li className="nav-item mx-2  mb-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
     
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
  
   

<section className="py-5">

  <div className="container d-flex justify-content-center align-items-center vh-100">
    

    <div className="card shadow-lg border-0 p-4 audio-card">

      {/* HEADER */}
      <div className="text-center mb-4">

        <h2 className="fw-bold text-primary">
          Comic
        </h2>

        <p className="text-muted">
          Create your account to explore comic books
        </p>

      </div>

      {/* FORM */}
      <form>

        {/* NAME */}
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input 
            type="text" 
            className="form-control audio-input" 
            placeholder="Enter your name"
          />
        </div>

        {/* EMAIL */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <div className="input-group">
            <span className="input-group-text bg-primary text-white border-0">
              <i className="bi bi-envelope-fill"></i>
            </span>
            <input 
              type="email" 
              className="form-control audio-input" 
              placeholder="Enter your email"
            />
          </div>
        </div>

        {/* PASSWORD */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <div className="input-group">
            <span className="input-group-text bg-primary text-white border-0">
              <i className="bi bi-lock-fill"></i>
            </span>
            <input 
              type="password" 
              className="form-control audio-input" 
              placeholder="Create password"
            />
          </div>
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="mb-3">
          <label className="form-label">Confirm Password</label>
          <input 
            type="password" 
            className="form-control audio-input" 
            placeholder="Confirm password"
          />
        </div>

        {/* TERMS */}
        <div className="form-check mb-3">
          <input className="form-check-input" type="checkbox"/>
          <label className="form-check-label">
            I agree to Terms & Conditions
          </label>
        </div>

        {/* SIGN UP BUTTON */}
        <button className="btn btn-audio w-100 mb-3 fw-bold">
          <i className="bi bi-person-plus-fill me-2"></i> Sign Up
        </button>

        {/* SOCIAL SIGNUP */}
        <div className="text-center mb-3">

          <p className="text-muted">or sign up with</p>

          <div className="d-flex justify-content-center gap-3 fs-4">

            <a href="#" className="text-danger">
              <i className="bi bi-google"></i>
            </a>

            <a href="#" className="text-primary">
              <i className="bi bi-facebook"></i>
            </a>

            <a href="#" className="text-dark">
              <i className="bi bi-apple"></i>
            </a>

          </div>

        </div>

        {/* LOGIN LINK */}
        <div className="text-center">

          <p className="small">
            Already have an account?
            <a href="#" className="text-primary fw-bold text-decoration-none"> Login</a>
          </p>

        </div>

      </form>

    </div>

  </div>

</section>
<footer class="text-light pt-5 bg-black">
  <div class="container">
    <div class="row">

      <div class="col-md-3 mb-4">
        <h5 class="fw-bold border-bottom pb-2">ComicVerse </h5>
        <p>
          Your ultimate comic store bringing superheroes, manga,
          and graphic novels to life anytime, anywhere.
        </p>
      </div>

     
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold border-bottom pb-2">Quick Links</h5>
        <ul class="list-unstyled">
          <li><a href="#" class="footer-link">Home</a></li>
          <li><a href="#" class="footer-link">Shop</a></li>
          <li><a href="#" class="footer-link">New Arrivals</a></li>
          <li><a href="#" class="footer-link">Best Sellers</a></li>
          <li><a href="#" class="footer-link">Contact</a></li>
        </ul>
      </div>

      
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold border-bottom pb-2">Reading Hours</h5>
        <p>Mon – Fri: 9:00 AM – 9:00 PM</p>
        <p>Saturday: 10:00 AM – 10:00 PM</p>
        <p>Sunday: 10:00 AM – 6:00 PM</p>
      </div>

      
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold border-bottom pb-2">Join Our Newsletter</h5>
        <p>Get updates on new comics, manga & exclusive offers.</p>

        <form>
          <input type="email" class="form-control mb-3" placeholder="Enter your email"/>
          <button class="btn btn-warning w-100 fw-bold">Subscribe</button>
        </form>
      </div>

    </div>
  </div>

  <div class="text-center py-3 mt-4 bg-danger">
    <p class="mb-0">© 2026 ComicVerse | All Rights Reserved</p>
  </div>
</footer>

      </>
  );
}

export default Contact;