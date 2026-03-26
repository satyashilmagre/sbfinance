import '../styles/Services.css';

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Financial Services',
      description: 'With 20+ years of experience in the finance sector, we provide comprehensive financial solutions including loans, insurance, and wealth management services.',
      icon: '💰'
    },
    {
      id: 2,
      title: 'Stock Market Trading',
      description: 'As an authorized business partner, we offer hassle-free stock market services with expert guidance and real-time market insights.',
      icon: '📈'
    },
    {
      id: 3,
      title: 'Investment Planning',
      description: 'Personalized investment strategies tailored to your financial goals and risk profile to maximize returns and secure your future.',
      icon: '🎯'
    },
    {
      id: 4,
      title: 'Insurance Products',
      description: 'Comprehensive insurance coverage including life, health, and property insurance for complete financial protection.',
      icon: '🛡️'
    },
    {
      id: 5,
      title: 'Financial Advisory',
      description: 'Expert consultation on all financial matters to help you make informed decisions about your money and investments.',
      icon: '👨‍💼'
    },
    {
      id: 6,
      title: 'Car Loan',
      description: 'Hassle-free auto financing with competitive rates and quick approval. Get your dream car with flexible payment options.',
      icon: '🚗'
    },
    {
      id: 7,
      title: 'Home Loan',
      description: 'Affordable home financing solutions with minimal documentation and attractive interest rates for your dream home.',
      icon: '🏠'
    },
    {
      id: 8,
      title: 'Personal Loan',
      description: 'Quick approval personal loans for your immediate financial needs with flexible terms and competitive interest rates.',
      icon: '💳'
    },
    {
      id: 9,
      title: 'Business Loan',
      description: 'Tailored business financing solutions to help you grow your enterprise with manageable repayment terms.',
      icon: '🏢'
    },
    {
      id: 10,
      title: 'Commercial Loan',
      description: 'Comprehensive commercial financing for your business expansion, equipment, or working capital requirements.',
      icon: '🏦'
    },
    {
      id: 11,
      title: 'Tractor Loan',
      description: 'Easy agricultural financing for tractors and farm equipment to boost your agricultural productivity.',
      icon: '🚜'
    },
    {
      id: 12,
      title: 'Mortgage Loan',
      description: 'Secure mortgage solutions for property investment with competitive rates and transparent documentation.',
      icon: '📋'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <h2>Our Services</h2>
        <p className="section-subtitle">Comprehensive financial solutions tailored to your needs</p>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" className="service-link">Learn More →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
