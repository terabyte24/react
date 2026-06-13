import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>TiffinTap</h2>
          <p>Fresh food, fast delivery, direct to your doorstep!</p>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <h4>About TiffinTap</h4>
            <a href="#">Who We Are</a>
            <a href="#">Blog</a>
            <a href="#">Work With Us</a>
          </div>
          <div className="footer-column">
            <h4>For Restaurants</h4>
            <a href="#">Partner With Us</a>
            <a href="#">Apps For You</a>
          </div>
          <div className="footer-column">
            <h4>Learn More</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Security</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 TiffinTap. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
