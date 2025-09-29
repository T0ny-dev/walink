# 🍔 Amor Casero - Landing Page

Una aplicación web moderna para el restaurante "Amor Casero" que permite a los clientes ver el menú, agregar productos al carrito y realizar pedidos a través de WhatsApp.

## ✨ Características

- **Diseño Responsivo**: Optimizado para dispositivos móviles y desktop
- **Carrito de Compras**: Agregar, eliminar y modificar cantidades de productos
- **Formulario de Pedido**: Validación de datos del cliente
- **Integración con WhatsApp**: Envío automático del pedido por WhatsApp
- **Colores del Brand**: Amarillo (#FFC107), Negro (#000000) y Blanco (#FFFFFF)
- **Animaciones Suaves**: Efectos visuales atractivos

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm o yarn

### Pasos para ejecutar

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo:**
   ```bash
   npm start
   ```

3. **Abrir en el navegador:**
   La aplicación se abrirá automáticamente en `http://localhost:3000`

### Construir para producción

```bash
npm run build
```

## 📱 Funcionalidades

### 1. **Header**
- Logo del restaurante "Amor Casero"
- Información de ubicación y horarios
- Botón del carrito con contador de productos

### 2. **Menú**
- Lista de productos con precios
- Imágenes representativas con emojis
- Botones para agregar al carrito
- Información de servicio a domicilio

### 3. **Carrito de Compras**
- Vista lateral deslizable
- Control de cantidades
- Cálculo automático del total
- Botón para proceder al pedido

### 4. **Formulario de Pedido**
- Campos: Nombre, Teléfono, Dirección
- Validación en tiempo real
- Resumen del pedido
- Envío directo por WhatsApp

## 🎨 Diseño

El diseño está inspirado en el menú original de "Amor Casero" con:
- **Fondo amarillo** (#FFD700) con patrones sutiles
- **Panel negro** para el contenido principal
- **Acentos dorados** (#FFC107) para precios y elementos importantes
- **Tipografía Poppins** para un look moderno
- **Animaciones** suaves y profesionales

## 📞 Integración WhatsApp

El sistema genera automáticamente un mensaje estructurado que incluye:
- Datos del cliente
- Lista detallada del pedido
- Precios individuales y total
- Formato profesional para el restaurante

## 🛠️ Tecnologías Utilizadas

- **React 18** - Framework principal
- **CSS3** - Estilos y animaciones
- **JavaScript ES6+** - Lógica de la aplicación
- **WhatsApp API** - Integración de mensajería

## 📱 Responsive Design

La aplicación está optimizada para:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

## 🔧 Personalización

Para modificar productos del menú, edita el array `menuItems` en `src/components/Menu.js`:

```javascript
const menuItems = [
  {
    id: 1,
    name: "Nombre del Producto",
    description: "Descripción del producto",
    price: 3500,
    image: "🍔",
    category: "categoria"
  },
  // ... más productos
];
```

## 📞 Contacto

- **Teléfono**: 7053-8682
- **Ubicación**: San José, Desamparados
- **Horarios**: Jueves a Domingos 6:00pm hasta 10:00pm

---

¡Disfruta de la comida casera con amor! 🧡
