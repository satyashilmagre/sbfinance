import '../styles/About.css';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Us</h2>
        
        <div className="about-content">
          <div className="about-text">
            <h3>SB Financial Services</h3>
            <p>
              SB Finance is committed to helping clients fulfill their present and future financial goals, 
              improving their lives along the way. Founded by experienced professionals with over 20 years 
              of rich experience in the Stock Market and Financial Services industry, we bring extensive 
              expertise in all financial matters.
            </p>
            
            <p>
              Our company has strong partnerships with major banks, NBFCs, and financial institutions. 
              We pride ourselves on delivering exceptional service and building lasting relationships with 
              our clients based on trust and transparency.
            </p>

            <h3 className="founder-title">Our Founder</h3>
            <div className="founder-info">
              <h4>Mr. Sanket Bansode</h4>
              <p>
                With over 20 years of experience in the finance sector, our founder brings invaluable 
                expertise from working with leading institutions like major banks and financial services companies. 
                His vision is to make financial services accessible, transparent, and beneficial to every customer.
              </p>
            </div>
          </div>
        </div>

        <div className="vision-box">
          <h3>Our Vision</h3>
          <p>
            "To be the most trusted financial services provider, delivering excellence through innovation, 
            integrity, and customer-centric solutions that empower individuals and businesses to achieve 
            their financial dreams."
          </p>
        </div>
      </div>
    </section>
  );
}
