import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";

const order = ({ cart = [] }) => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders"));
    if (savedOrders) setOrders(savedOrders);
  }, []);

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

      <div className="container py-5">
        <h2 className="mb-4 fw-bold">Your Orders</h2>
        {orders.length === 0 ? (
          <p>You have no past orders.</p>
        ) : (
          <div className="row">
            {orders.slice().reverse().map((order, index) => (
              <div key={index} className="col-12 mb-4">
                <div className="card shadow-sm">
                  <div className="card-header bg-light d-flex justify-content-between align-items-center">
                    <span className="fw-bold">Order Date: {order.date}</span>
                    <span className="badge bg-success">Completed</span>
                  </div>
                  <div className="card-body">
                    <ul className="list-group list-group-flush mb-3">
                      {order.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="list-group-item d-flex justify-content-between align-items-center">
                          <div className="d-flex align-items-center">
                            <img src={item.img} alt={item.name} style={{width: "40px", height: "40px", objectFit: "contain"}} className="me-3" />
                            <span>{item.name} (x{item.qty})</span>
                          </div>
                          <span>{item.price * item.qty}$</span>
                        </li>
                      ))}
                    </ul>
                    <div className="text-end fw-bold fs-5 text-danger">
                      Total: {order.total}$
                    </div>
                  </div>
                </div>
              </div>
            ))}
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

export default order;
