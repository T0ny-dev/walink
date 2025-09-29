import React, { useState } from 'react';
import { FaTimes, FaUser, FaPhone, FaMapMarkerAlt, FaWhatsapp, FaSpinner } from 'react-icons/fa';
import './OrderForm.css';

const OrderForm = ({ cart, totalPrice, onClose, onOrderComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatPrice = (price) => {
    return `₡${price.toLocaleString()}`;
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es requerido';
    } else if (!/^[0-9\-\s\+\(\)]{8,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Formato de teléfono inválido';
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'La dirección es requerida';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const generateWhatsAppMessage = () => {
    const orderItems = cart.map(item => 
      `• ${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`
    ).join('\n');
    
    const message = `🍔 *PEDIDO AMOR CASERO* 🍔

*Datos del Cliente:*
👤 Nombre: ${formData.name}
📞 Teléfono: ${formData.phone}
📍 Dirección: ${formData.address}

*Pedido:*
${orderItems}

*Total: ${formatPrice(totalPrice)}*

¡Gracias por elegir Amor Casero! 🧡`;

    return encodeURIComponent(message);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Generar mensaje de WhatsApp
      const message = generateWhatsAppMessage();
      const whatsappUrl = `https://wa.me/50670538682?text=${message}`;
      
      // Abrir WhatsApp
      window.open(whatsappUrl, '_blank');
      
      // Simular delay para mostrar loading
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Completar pedido
      onOrderComplete();
      
    } catch (error) {
      console.error('Error al enviar pedido:', error);
      alert('Hubo un error al procesar tu pedido. Por favor, inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="order-overlay">
      <div className="order-container slide-in">
        <div className="order-header">
          <h2 className="order-title">Finalizar Pedido</h2>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        
        <div className="order-content">
          <div className="order-summary">
            <h3 className="summary-title">Resumen del Pedido</h3>
            <div className="summary-items">
              {cart.map((item) => (
                <div key={item.id} className="summary-item">
                  <span className="item-emoji">{item.image}</span>
                  <div className="item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-quantity">x{item.quantity}</span>
                  </div>
                  <span className="item-price">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="summary-total">
              <span className="total-label">Total:</span>
              <span className="total-amount">{formatPrice(totalPrice)}</span>
            </div>
          </div>
          
          <form className="order-form" onSubmit={handleSubmit}>
            <h3 className="form-title">Datos de Entrega</h3>
            
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                <FaUser className="label-icon" />
                Nombre Completo *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={`form-input ${errors.name ? 'error' : ''}`}
                placeholder="Ingresa tu nombre completo"
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                <FaPhone className="label-icon" />
                Teléfono *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={`form-input ${errors.phone ? 'error' : ''}`}
                placeholder="Ej: 7053-8682 o 8888-8888"
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="address" className="form-label">
                <FaMapMarkerAlt className="label-icon" />
                Dirección de Entrega *
              </label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className={`form-textarea ${errors.address ? 'error' : ''}`}
                placeholder="Ingresa tu dirección completa con referencias"
                rows="3"
              />
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>
            
            <div className="form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="loading-spinner" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <FaWhatsapp />
                    Enviar por WhatsApp
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OrderForm;
