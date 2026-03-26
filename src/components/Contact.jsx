import { useState } from 'react';
import emailjs from '@emailjs/browser';
import '../styles/Contact.css';

// Initialize EmailJS - Replace with your actual Public Key from EmailJS
emailjs.init('YOUR_EMAILJS_PUBLIC_KEY');

const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const WHATSAPP_NUMBER = '+919545544796'; // Your WhatsApp number

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10,13}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (formData.phone.trim() && !validatePhone(formData.phone)) {
      errors.phone = 'Please enter a valid phone number (10 digits)';
    }

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.subject.trim()) {
      errors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const sendWhatsAppMessage = () => {
    // Create WhatsApp message with form data with emojis using Unicode
    const whatsappMessage = ` *NEW INQUIRY FROM WEBSITE*

 *Name:* ${formData.name}
 *Email:* ${formData.email}
 *Phone:* ${formData.phone}
 *Subject:* ${formData.subject}

 *Message:*
${formData.message}

\u{2705} Thank you for contacting us! We'll respond shortly.`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodedMessage}`;
    
    // Open WhatsApp with pre-filled message
    window.open(whatsappLink, '_blank');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validate form
    if (!validateForm()) {
      setError('Please fix the errors above and try again.');
      return;
    }

    setLoading(true);

    try {
      // Prepare email template parameters
      const emailParams = {
        from_name: formData.name,
        from_email: formData.email,
        from_phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        to_email: 'sbfinancialservices7@gmail.com'
      };

      // Try to send email using EmailJS
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          emailParams
        );
        console.log('Email sent successfully');
      } catch (emailError) {
        console.log('Email not configured yet, but WhatsApp message will be sent');
      }

      // Send WhatsApp notification (always send this)
      sendWhatsAppMessage();

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setFieldErrors({});
      }, 3000);
    } catch (err) {
      console.error('Form submission error:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Get In Touch</h2>
        <p className="section-subtitle">We're here to help you with all your financial needs</p>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Contact Information</h3>
            
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h4>Address</h4>
                <p>N-2, Cidco, Mukundwadi, Chh. Sambhajinagar 431001.</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <h4>Phone</h4>
                <p><a href="tel:+917499667341">+91 9175714777</a></p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <h4>Email</h4>
                <p><a href="mailto:sbfinancialservices7@gmail.com">sbfinancialservices7@gmail.com</a></p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">💬</span>
              <div>
                <h4>WhatsApp</h4>
                <p><a href={`https://wa.me/917499667341`} target="_blank" rel="noopener noreferrer">+91 9175714777</a></p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">⏰</span>
              <div>
                <h4>Business Hours</h4>
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className={fieldErrors.name ? 'input-error' : ''}
              />
              {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className={fieldErrors.email ? 'input-error' : ''}
              />
              {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
            </div>

            <div className="form-group">
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone (10-13 digits)"
                value={formData.phone}
                onChange={handleChange}
                className={fieldErrors.phone ? 'input-error' : ''}
              />
              {fieldErrors.phone && <span className="field-error">{fieldErrors.phone}</span>}
            </div>

            <div className="form-group">
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className={fieldErrors.subject ? 'input-error' : ''}
              />
              {fieldErrors.subject && <span className="field-error">{fieldErrors.subject}</span>}
            </div>

            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className={fieldErrors.message ? 'input-error' : ''}
              ></textarea>
              {fieldErrors.message && <span className="field-error">{fieldErrors.message}</span>}
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            
            {submitted && (
              <div className="success-message">
                ✓ WhatsApp message sent! Please click "Send" in WhatsApp to submit your inquiry. We'll respond shortly!
              </div>
            )}

            {error && (
              <div className="error-message">✗ {error}</div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
