# 🍔 Food Delivery Website

A modern, responsive food delivery web application built with **React, Vite, and Tailwind CSS**. Browse delicious food items, explore different categories, search for your favourite dishes, and manage your shopping cart with ease.

## ✨ Features

- **Browse Food Items** – Explore a collection of 25 food items with images and prices.
- **Food Categories** – Filter dishes by breakfast, soups, pasta, main course, pizza, and burgers.
- **Search Functionality** – Quickly find dishes by their names.
- **Shopping Cart** – Add food items to your cart and manage your order.
- **Quantity Management** – Increase or decrease the quantity of each item.
- **Automatic Price Calculation** – View individual item totals and the overall cart amount.
- **Veg / Non-Veg Indicators** – Easily identify vegetarian and non-vegetarian dishes.
- **Responsive UI** – Designed to adapt to different screen sizes.
- **Interactive Interface** – Smooth transitions and an intuitive user experience.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend UI development |
| Vite 7 | Development server and build tool |
| Tailwind CSS 4 | Styling and responsive layouts |
| JavaScript (ES6+) | Application logic |
| React Icons | UI icons |
| CSS | Additional styling |

## 📁 Project Structure

```text
Food-Delivery-Website/
│
├── public/
│   └── vite.svg
│
├── src/
│   ├── assets/
│   │   └── Food images
│   │
│   ├── components/
│   │   ├── Card.jsx
│   │   ├── Card2.jsx
│   │   └── Nav.jsx
│   │
│   ├── context/
│   │   └── UserContext.jsx
│   │
│   ├── pages/
│   │   └── Home.jsx
│   │
│   ├── App.jsx
│   ├── Category.jsx
│   ├── food.js
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/prabhatkumar94/Food-Delivery-Website-.git
```

### 2. Navigate to the project directory

```bash
cd Food-Delivery-Website-
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

Visit the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production version |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint checks |

## 🛒 How It Works

1. Browse the available food items.
2. Select a category to filter the menu.
3. Use the search bar to find a particular dish.
4. Click **Add to dish** to add an item to your cart.
5. Open the shopping cart to view selected items.
6. Adjust item quantities using the plus and minus buttons.
7. View the automatically calculated total amount.

## 📌 Project Scope

This project currently focuses on the frontend food browsing and shopping cart experience.

It uses locally defined food data and React Context for cart state management. Backend services, user authentication, online payment processing, and order placement are not currently implemented.

## 🔮 Future Improvements

- User authentication and profile management.
- Backend and database integration.
- Restaurant and menu management.
- Order placement and order tracking.
- Online payment gateway integration.
- Delivery address management.
- Order history and user dashboard.
- Improved cart persistence.

## 👨‍💻 Author

**Prabhat Kumar**

GitHub: [@prabhatkumar94](https://github.com/prabhatkumar94)

## 📄 License

This project is available for learning and educational purposes. Add a formal open-source license if you intend to distribute it under specific reuse terms.

---

⭐ If you find this project interesting, consider giving the repository a star!
