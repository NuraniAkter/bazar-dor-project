# BazarDor (Daily Market Prices)

**BazarDor** is a modern, responsive web application that provides daily retail market prices of essential commodities in Bangladesh. Users can easily explore today's prices, price fluctuations, and the minimum, maximum, and average prices of various products across major markets in the country, including rice, lentils, oil, vegetables, fish, meat, eggs, milk, and spices.

## ✨ 5 Key Features

1. **Live Price Ticker & Category Navigation:** A scrolling price ticker below the navbar and quick browsing through 8 product categories (Rice, Lentils, Oil, Vegetables, Fish, Meat, Eggs & Dairy, and Spices).

2. **Daily Price Increase & Decrease Summary:** Displays the top 6 products with the highest price increases (▲) and decreases (▼) on the homepage, along with a responsive grid featuring all 33 products.

3. **Smart Price Sorting with Bengali Number Support:** Supports accurate numerical sorting on category pages, including Default, Price: Low to High, and Price: High to Low sorting options.

4. **Market-Based Product Price Analysis (Protected Route):** Logged-in users can access detailed product pages featuring minimum, maximum, and average prices, along with comparative price lists from different markets across Bangladesh.

5. **Secure Authentication & Profile Updates:** Uses Better Auth (MongoDB) for email/password and Google Sign-In, real-time toast notifications, and user profile name updates.

## 🛠️ Technologies Used

- **Next.js 16 (App Router)** — Server and Client Components with dynamic routing.
- **React 19 & TypeScript** — Type-safe user interface development.
- **Tailwind CSS v4 & HeroUI v3** — Modern and fully responsive design system.
- **Better Auth + MongoDB** — Email/password authentication, Google OAuth, and session management.
- **react-fast-marquee & react-hot-toast** — Scrolling price ticker and action notifications.

## 🚀 Local Setup

```bash
npm install
npm run dev
```

Once the application starts, visit: https://bazar-dor-mu-khaki.vercel.app/
