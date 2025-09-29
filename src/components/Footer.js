import React from 'react';
import { FaMapMarkerAlt, FaClock, FaPhone, FaTruck } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-info">
            <div className="info-item">
              <FaMapMarkerAlt className="info-icon" />
              <span>San José, Desamparados</span>
            </div>
            <div className="info-item">
              <FaClock className="info-icon" />
              <span>Jueves a Domingos 6:00pm hasta 10:00pm</span>
            </div>
          </div>
        </div>
        
        <div className="footer-section">
          <div className="contact-info">
            <div className="contact-item">
              <FaTruck className="contact-icon" />
              <span>Servicio a domicilio</span>
            </div>
            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <a href="tel:7053-8682" className="phone-link">7053-8682</a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 Amor Casero. Comida casera con amor.</p>
      </div>
    </footer>
  );
};

export default Footer;
