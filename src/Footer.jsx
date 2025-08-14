import React from 'react'
import icons from './assets/icons.png'

const Footer = () => {
  return (
    <footer className="footer-black">
      <div className="footer-section">
        <h3>FASHION</h3>
        <p>Complete your style with awesome <br />clothes from us.</p>
        <div className="footer-icons">
  <img src={icons} />
        </div>
      </div>

      <div className="footer-section">
        <h4>Company</h4>
        <ul>
          <li>About</li>
          <li>Contact us</li>
          <li>Support</li>
          <li>Careers</li>
        </ul>
      </div>

      <div className="footer-section">
        <h4>Quick Link</h4>
        <ul>
          <li>Share Location</li>
          <li>Orders Tracking</li>
          <li>Size Guide</li>
          <li>FAQs</li>
        </ul>
      </div>

      <div className="footer-section">
        <h4>Legal</h4>
        <ul>
          <li>Terms & conditions</li>
          <li>Privacy Policy</li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer;