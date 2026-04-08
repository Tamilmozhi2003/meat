import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    if (savedCart) setCart(savedCart);
  }, []);

  const handleRemove = (productName) => {
    const updatedCart = cart.filter((item) => item.name !== productName);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handlePlaceOrder = () => {
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const newOrder = {
      date: new Date().toLocaleString(),
      items: cart,
      total: cart.reduce((acc, item) => acc + item.price * item.qty, 0)
    };
    localStorage.setItem("orders", JSON.stringify([...existingOrders, newOrder]));
    setCart([]);
    localStorage.removeItem("cart");
    alert("Order Placed Successfully!");
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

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
                    <Link to="/cart" className="btn btn-primary fw-bold px-3 py-1">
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

      <div className="container py-5">
        <h2 className="mb-4 fw-bold">Your Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="row">
            <div className="col-lg-8">
              {cart.map((item, index) => (
                <div key={index} className="card mb-3 shadow-sm">
                  <div className="row g-0 align-items-center">
                    <div className="col-md-3 text-center p-2">
                      <img src={item.img} className="img-fluid rounded-start" alt={item.name} style={{maxHeight: '100px', objectFit: 'contain'}} />
                    </div>
                    <div className="col-md-5">
                      <div className="card-body">
                        <h5 className="card-title fw-bold">{item.name}</h5>
                        <p className="card-text text-muted mb-0">Price: {item.price}$</p>
                        <p className="card-text text-muted">Quantity: {item.qty}</p>
                      </div>
                    </div>
                    <div className="col-md-4 text-center">
                      <h5 className="fw-bold text-danger mb-3">Total: {item.price * item.qty}$</h5>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleRemove(item.name)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="col-lg-4">
              <div className="card shadow-sm p-4">
                <h4 className="fw-bold mb-4">Order Summary</h4>
                <div className="d-flex justify-content-between mb-3">
                  <span>Subtotal</span>
                  <span className="fw-bold">{total}$</span>
                </div>
                <div className="d-flex justify-content-between mb-3 text-success">
                  <span>Discount</span>
                  <span>-0$</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-4">
                  <span className="fw-bold fs-5">Total</span>
                  <span className="fw-bold fs-5 text-danger">{total}$</span>
                </div>
                <button className="btn btn-danger w-100 py-2 rounded-pill fw-bold" onClick={handlePlaceOrder}>PLACE ORDER</button>
              </div>
            </div>
          </div>
        )}
      </div>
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

export default Cart;
