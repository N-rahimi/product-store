<div align="center">
  <img src="https://imgur.com/placeholder.png" alt="GoldenStore Logo" width="120"/>
  <h1>🛍️ GoldenStore - Luxury Product Store</h1>
  <p>A modern e-commerce application built with React, showcasing advanced state management techniques</p>
  
  [![React](https://img.shields.io/badge/React-19-blue.svg)](https://reactjs.org/)
  [![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.11-purple.svg)](https://redux-toolkit.js.org/)
  [![React Query](https://img.shields.io/badge/React_Query-5.100-orange.svg)](https://tanstack.com/query)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3-teal.svg)](https://tailwindcss.com/)

  [Live Demo](#) • [Report Issue](#)
  
</div>

---

## 📋 Table of Contents
- [✨ Features](#-features)
- [🎯 State Management Showcase](#-state-management-showcase)
- [🛠️ Technologies Used](#️-technologies-used)
- [📦 Installation](#-installation)
- [🚀 Running the Application](#-running-the-application)
- [🏗️ Project Structure](#️-project-structure)
- [🎨 UI Components](#-ui-components)
- [📱 API Reference](#-api-reference)
- [🎯 Assignment Requirements](#-assignment-requirements)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## ✨ Features

### Core Functionality
- ✅ **Product Browsing** - Browse products from FakeStore API
- ✅ **Shopping Cart** - Full cart management (add/remove/update/clear)
- ✅ **Product Details** - Detailed view for each product
- ✅ **Settings Panel** - Customize app appearance and preferences

### Advanced Features
- 🌓 **Dark/Light Mode** - Smooth theme switching with localStorage persistence
- 📱 **Fully Responsive** - Perfect on mobile, tablet, and desktop
- 🎨 **Golden/Champagne Theme** - Luxury color scheme with gradients
- 🔄 **Grid/List View** - Toggle between product display modes
- 📂 **Category Filtering** - Filter products by category
- 💾 **Cart Persistence** - Cart saved in localStorage
- ⚡ **Loading Skeletons** - Beautiful skeleton loading states
- 🍞 **Toast Notifications** - Beautiful toast messages for actions
- ❤️ **Wishlist** - Save products for later
- 🏷️ **Promo Codes** - Apply discount codes (GOLDEN20, WELCOME10)
- 📊 **Product Sorting** - Sort by price, name, or rating
- 🔍 **Product Rating** - Star rating system for products

### Animated UI Elements
- 🎯 **Button Hover Effects** - Scale, rotate, and glow animations
- 🔄 **Smooth Transitions** - Page and component transitions
- 💫 **Loading Animations** - Shimmer and pulse effects
- 🚀 **Scroll Animations** - Elements appear on scroll
- ✨ **Floating Elements** - Decorative floating shapes

---

## 🎯 State Management Showcase

This project demonstrates three different state management approaches in React:

| State Type | Management Tool | Implementation | Examples |
|------------|----------------|----------------|----------|
| **App Settings** | Context API + useReducer | `SettingsContext.jsx` | Theme, View Mode, Category Filter, Language |
| **Shopping Cart** | Redux Toolkit | `cartSlice.js` | Add/Remove items, Quantity, Total price, localStorage sync |
| **Server State** | React Query (TanStack Query) | `useProducts.js` | Product fetching, Caching, Loading/Error states |

### Why Different Approaches?

1. **Context API + useReducer** - Perfect for app-wide settings that don't change frequently
2. **Redux Toolkit** - Ideal for complex state logic like shopping cart with multiple actions
3. **React Query** - Best for server-state management with built-in caching and refetching

---

## 🛠️ Technologies Used

### Core
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.5 | UI Framework |
| React Router DOM | 7.14.2 | Routing |
| Redux Toolkit | 2.11.2 | Cart State Management |
| React Query | 5.100.1 | Server State Management |

### Styling & Icons
| Technology | Version | Purpose |
|------------|---------|---------|
| Tailwind CSS | 3.3.6 | Utility-first CSS |
| React Icons | 5.6.0 | Icon library |
| React Hot Toast | 2.6.0 | Notifications |

### Utilities
| Technology | Version | Purpose |
|------------|---------|---------|
| Axios | 1.15.2 | HTTP requests |
| Vite | 5.0.8 | Build tool |

---

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Step-by-Step Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/goldenstore.git
cd goldenstore
Install dependencies

bash
npm install
Install additional packages (if needed)

bash
npm install @reduxjs/toolkit@^2.11.2 react-redux@^9.2.0
npm install @tanstack/react-query@^5.100.1 axios@^1.15.2
npm install react-router-dom@^7.14.2
npm install react-icons@^5.6.0 react-hot-toast@^2.6.0
npm install -D tailwindcss@^3.3.6 postcss@^8.4.32 autoprefixer@^10.4.16
Initialize Tailwind CSS

bash
npx tailwindcss init -p
Start the development server

bash
npm run dev
Open your browser

text
http://localhost:3000
🚀 Running the Application
Development Mode
bash
npm run dev
Production Build
bash
npm run build
npm run preview
🏗️ Project Structure
text
goldenstore/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── layout 
│   │   │   ├── Navbar.jsx           # Navigation bar with animations
│   │   │   └── Footer.jsx           # Footer with social links
│   │   ├── ProductCard.jsx      # Product card (grid/list view)
│   │   ├── ProductList.jsx      # Product listing with sorting
│   │   ├── CartItem.jsx         # Individual cart item
│   │   └── SettingsPanel.jsx    # Settings drawer panel
│   ├── pages/
│   │   ├── HomePage.jsx         # Home page with hero section
│   │   ├── CartPage.jsx         # Shopping cart page
│   │   └── ProductDetailsPage.jsx # Product details page
│   ├── store/
│   │   ├── store.js             # Redux store configuration
│   │   └── cartSlice.js         # Cart reducer and actions
│   ├── context/
│   │   └── SettingsContext.jsx  # Theme & view mode context
│   ├── hooks/
│   │   └── useProducts.js       # React Query hooks
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles & animations
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
🎨 UI Components
Navbar
Fixed position with backdrop blur

Animated logo with rotating ring

Theme toggle with rotation animation

Cart badge with bounce animation

Mobile responsive menu

Scroll-based transparency change

Product Card
Grid and List view modes

Image loading skeleton

Rating stars display

Discount badge (-20%)

Quick action buttons (wishlist, quick view)

Add to cart with ripple effect

Hover animation (scale, shadow, rotate)

Cart Page
Detailed cart item display

Quantity selector with +/- buttons

Price calculation with discounts

Promo code input (GOLDEN20, WELCOME10)

Order summary with savings breakdown

Trust badges (free shipping, secure payment, gift wrap)

Empty cart state with call-to-action

Clear cart confirmation dialog

Product Details Page
Image gallery with thumbnails

Quantity selector (1-10 items)

Rating display with review count

Price with original and discounted

Product features section

Wishlist and share buttons

Related products section

Settings Panel
Drawer panel from right

Theme selection (Light/Dark)

View mode (Grid/List)

Category filter dropdown

Language selector

Swipe to close on mobile

Escape key to close

📱 API Reference
This project uses the FakeStore API:

Endpoint	Method	Description
/products	GET	Get all products
/products/{id}	GET	Get single product
/products/categories	GET	Get all categories
Example Response
json
{
  "id": 1,
  "title": "Product Title",
  "price": 109.95,
  "description": "Product description...",
  "category": "men's clothing",
  "image": "https://fakestoreapi.com/img/..."
}
🎯 Assignment Requirements
✅ Context API + useReducer
Theme (Light/Dark) management

View mode (Grid/List) management

Category filter management

Language preference

Context Provider with reducer

No prop drilling

✅ Redux Toolkit
Add items to cart

Remove items from cart

Increase/Decrease quantity

Clear entire cart

Total quantity display

Total price calculation

Cart persistence in localStorage

✅ React Query
Product list fetching

Single product fetching

Loading states

Error states

Query caching

Proper query keys

✅ Bonus Features
Filter by category

Sort by price/name/rating

Responsive design

Toast notifications

Skeleton loading

Promo codes

Wishlist functionality

## 📸 Screenshots

### Desktop View

| Light Mode | Dark Mode |
|------------|-----------|
| ![Home Light](./src/screenshots/home-light.png) | ![Home Dark](./src/Screenshots/home-dark.png) |

### Product Details & Cart

| Product Details | Shopping Cart |
|----------------|---------------|
| ![Product Details](./src/screenshots/product-details.png) | ![Cart](./src/screenshots/cart.png) |

### Settings & Empty States

| Settings Panel | Empty Cart |
|----------------|------------|
| ![Settings](screenshots/settings-panel1.png) | ![Empty Cart](screenshots/cart-not-empty.png) |
| ![Settings](screenshots/settings-panel2.png) | ![Empty not Cart](screenshots/cart-empty.png) |
| ![Settings](screenshots/settings-panel3.png) |


### Mobile Responsive

| Home Mobile | Mobile Menu |
|-------------|-------------|
| ![Mobile Home](./src/screenshots/mobile-home.png) | ![Mobile Menu](./src/screenshots/mobile-menu.png) |

</details>
🤝 Contributing
Fork the repository

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request


👨‍💻 Author
Nadima Rahimi

GitHub: https://github.com/N-rahimi

LinkedIn: www.linkedin.com/in/nadimarahimi-webdevdesign

🙏 Acknowledgments
FakeStore API for providing free product data

React Team for amazing documentation

Tailwind CSS for utility-first CSS framework

React Icons for beautiful icons

<div align="center"> <p>Made with 💛 and ☕</p> <p>⭐ Star this repository if you found it helpful!</p> </div> ```