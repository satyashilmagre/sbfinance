import { useState, useEffect } from 'react';
import '../styles/Hero.css';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'SB Finance Services',
      description: 'Your trusted partner in financial growth and investment management',
      bgColor: '#1a3a5c'
    },
    {
      title: 'Expert Financial Solutions',
      description: 'Over 20 years of experience in stock market and financial services',
      bgColor: '#2d5a8c'
    },
    {
      title: 'Secure Your Future',
      description: 'Comprehensive financial planning for your present and future goals',
      bgColor: '#0f2a47'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="home" className="hero">
      <div className="slider-container">
        <div className="slides">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundColor: slide.bgColor }}
            >
              <div className="slide-content">
                <h1>{slide.title}</h1>
                <p>{slide.description}</p>
                <button className="cta-button">Learn More</button>
              </div>
            </div>
          ))}
        </div>

        <button className="slide-nav prev" onClick={prevSlide}>❮</button>
        <button className="slide-nav next" onClick={nextSlide}>❯</button>

        <div className="slide-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}
