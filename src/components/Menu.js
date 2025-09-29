import React from 'react';
import { FaHamburger, FaCheese, FaLeaf, FaUtensils, FaWineBottle } from 'react-icons/fa';
import { GiTacos, GiFrenchFries, GiCupcake } from 'react-icons/gi';
import { BiDrink } from 'react-icons/bi';
import './Menu.css';

const Menu = ({ onAddToCart }) => {
  const menuItems = [
    {
      id: 1,
      name: "Hamburguesa Premium Amor Casero y Papas",
      description: "Doble carne premium, queso cheddar, lechuga, tomate, cebolla caramelizada, tocino, salsa especial y pan brioche, servida con papas fritas",
      price: 3500,
      image: <FaHamburger />,
      category: "hamburguesas"
    },
    {
      id: 2,
      name: "Cheeseburguer Premium y Papas",
      description: "Carne premium, queso cheddar, cebolla caramelizada, pepinillos, salsa especial y pan brioche, servida con papas fritas",
      price: 3000,
      image: <FaCheese />,
      category: "hamburguesas"
    },
    {
      id: 3,
      name: "Hamburguesas Minis",
      description: "4 hamburguesas mini con carne premium, queso cheddar, cebolla caramelizada, salsa especial, lechuga, tocino y queso cheddar líquido",
      price: 3500,
      image: <FaUtensils />,
      category: "hamburguesas"
    },
    {
      id: 4,
      name: "4 Tacos Birria",
      description: "Tortillas doradas rellenas de carne desmenuzada jugosa en caldo especial, coronadas con cebolla, queso, cilantro y limón, acompañadas de consommé de birria para mojar",
      price: 3500,
      image: <GiTacos />,
      category: "tacos"
    },
    {
      id: 5,
      name: "Vigorón Loco",
      description: "Presentado en hoja de plátano, incluye yuca cocida, chicharrón crujiente, chicharrón de carne, ensalada fresca de repollo con tomate y zanahoria, todo aderezado con toque de limón y chips de plátano",
      price: 3500,
      image: <FaLeaf />,
      category: "platos_tradicionales"
    },
    {
      id: 6,
      name: "Papas Fritas",
      description: "Papas fritas doradas y crujientes",
      price: 600,
      image: <GiFrenchFries />,
      category: "acompañamientos"
    },
    {
      id: 7,
      name: "Coca Cola Pequeña",
      description: "Refresco frío de 350ml",
      price: 500,
      image: <BiDrink />,
      category: "bebidas"
    },
    {
      id: 8,
      name: "Piña de Tamal",
      description: "Deliciosa piña rellena de tamal tradicional",
      price: 1300,
      image: <GiCupcake />,
      category: "postres"
    }
  ];

  const handleAddToCart = (item) => {
    onAddToCart(item);
  };

  return (
    <div className="menu-container">
      <div className="menu-panel">
        <div className="menu-header">
          <h2 className="menu-title">Nuestro Menú</h2>
          <p className="menu-subtitle">Comida casera con amor</p>
        </div>
        
        <div className="menu-grid">
          {menuItems.map((item) => (
            <div key={item.id} className="menu-item fade-in">
              <div className="item-image">
                <div className="item-icon">{item.image}</div>
              </div>
              <div className="item-content">
                <div className="item-header">
                  <h3 className="item-name">{item.name}</h3>
                  <span className="item-price">₡{item.price.toLocaleString()}</span>
                </div>
                <p className="item-description">{item.description}</p>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => handleAddToCart(item)}
                >
                  Agregar al Carrito
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="delivery-info">
          <div className="delivery-text">
            <span className="delivery-icon">🚚</span>
            <span>Servicio a domicilio</span>
          </div>
          <div className="phone-info">
            <span className="phone-icon">📞</span>
            <a href="tel:7053-8682" className="phone-number">7053-8682</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
