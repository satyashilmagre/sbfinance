import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section">
              <h3>SB Finance</h3>
              <p>Your trusted partner in financial growth and investment management.</p>
              <div className="social-links">
                <a href="#" title="Facebook">f</a>
                <a href="#" title="Instagram">📷</a>
                <a href="#" title="LinkedIn">in</a>
                <a href="#" title="WhatsApp">💬</a>
              </div>
            </div>

            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact Us</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Financial Services</a></li>
                <li><a href="#services">Stock Market</a></li>
                <li><a href="#services">Investment Planning</a></li>
                <li><a href="#services">Loan Solutions</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Contact Info</h4>
              <p>
                <strong>Address:</strong><br />
                N-2, Cidco, Mukundwadi, Chh. Sambhajinagar 431001.
              </p>
              <p>
                <strong>Phone:</strong><br />
                <a href="tel:+919175714777">+91 91757 14777</a>
              </p>
              <p>
                <strong>Email:</strong><br />
                <a href="mailto: sbfinancialservices7@gmail.com"> sbfinancialservices7@gmail.com</a>
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 SB Finance Services. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
