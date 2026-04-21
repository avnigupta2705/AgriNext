<!-- Banner Image or Logo (optional, uncomment if you have a logo) -->
<!-- <p align="center">
  <img src="path_to_logo.png" alt="AgriNext Logo" width="200"/>
</p> -->

<h1 align="center">🌱 AgriNext</h1>

<p align="center">
  <b>Empowering Agriculture Through Seamless Innovation and Growth</b>
</p>


<p align="center">
  <a href="https://agrinext-frontend.vercel.app/">Live Preview</a> •
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#usage">Usage</a> •
  <a href="#testing">Testing</a> •
  <a href="#notes">Notes</a>
</p>

---

## 🌟 Overview

**AgriNext** is a modern <b>MERN stack</b> platform purpose-built for agricultural e-commerce. It connects farmers and buyers with seamless farm-to-market transactions, multilingual support, and intelligent features.

### 👨‍💻 For Developers

- ⚡ <b>Scalable, Modular Architecture</b>
- 🔄 <b>Real-time Updates</b>
- 💳 <b>Secure Payments</b>
- 👥 <b>Efficient User Management</b>

---

## 🚩 Why AgriNext?

AgriNext bridges the gap between farmers and buyers by leveraging the latest web technologies for agriculture.

### 🔑 Core Features

- 🛍️ <b>E-commerce Platform</b>: A full-featured online store for agricultural products. Browse, search, and purchase items with ease.
- 🔐 <b>Secure User Authentication</b>: Safe and secure user login and registration system.
- 🛒 <b>Shopping Cart</b>: A persistent shopping cart that remembers your items.
- 💳 <b>Payment Integration</b>: Seamless payment processing with Razorpay and Stripe.
- 📦 <b>Order Management</b>: Track your order status from placement to delivery.

### ✨ Intelligent Features

- 🤖 <b>AI-Powered Crop Recommendations</b>: A sophisticated chatbot, powered by the Grok API, that provides personalized crop suggestions. It takes into account factors like land size, location, soil type, and water availability to help farmers make informed decisions.
- 🎙️ <b>Voice Assistant</b>: Navigate the website and interact with its features using voice commands. Supports both English and Hindi for a hands-free experience.
- 🌐 <b>Multilingual Support</b>: The user interface is available in multiple languages (English, Hindi, Bhojpuri) to cater to a diverse user base.

### ⚙️ Admin Panel

- 📈 <b>Dashboard</b>: An intuitive dashboard for managing the entire platform.
- 🛍️ <b>Product Management</b>: Add, edit, and remove products from the store. Update stock levels and manage product details.
- 📋 <b>Order Fulfillment</b>: View and manage all customer orders. Update order statuses to keep customers informed.

---

## 🛠️ Tech Stack

| Category        | Tools / Technologies                                         |
| --------------- | ----------------------------------------------------------- |
| **Frontend**    | React, Vite, TailwindCSS                                    |
| **Backend**     | Express, Node.js, MongoDB                                   |
| **Languages**   | JavaScript, JSON, Markdown                                  |
| **Styling**     | TailwindCSS, PostCSS, Autoprefixer                          |
| **APIs/Libraries** | i18next, Axios, ESLint, React Router, Mongoose, MyMemory Translation |
| **Integrations**| Razorpay & Stripe (Payments), Cloudinary (Media), Grok API (AI Chatbot) |
| **Utilities**   | Nodemon, dotenv, npm                                        |

---

## 🚀 Getting Started

### ✅ Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v14+ recommended)
- [npm](https://www.npmjs.com/)

---

### 📥 Installation

```bash
# 1. Clone the Repository
git clone https://github.com/Abhay-hastarrr/AgriNext.git

# 2. Navigate to Project Directory
cd AgriNext

# 3. Install Root Dependencies
npm install
```

#### Install Submodule Dependencies

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install

# Admin Panel
cd ../admin
npm install
```

---

## ▶️ Usage

Run each module in a separate terminal:

```bash
# Frontend
cd frontend
npm run dev
```

```bash
# Backend
cd backend
npm start
```

```bash
# Admin Panel
cd admin
npm run dev
```

### Google OAuth (Sign in with Google)

The project supports Google OAuth for signing in and signing up.

1. Create an OAuth 2.0 Client ID in Google Cloud Console (Web application).
2. Add `http://localhost:5173` as an authorized JavaScript origin for local development.
3. Copy the generated **Client ID** and configure env files:

   - `frontend/.env`
     - `VITE_BACKEND_URL="http://localhost:4000"`
     - `VITE_GOOGLE_CLIENT_ID="your-oauth-client-id.apps.googleusercontent.com"`

   - `backend/.env`
     - Keep your existing `MONGODB_URI`, `JWT_SECRET`, etc.
     - (Optional for future enhancements) `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.

4. Restart backend and frontend dev servers after changing env files.

With this setup, the "Sign in with Google" button on the login page will create an account (if needed) and log the user in using a JWT from the backend.

---

## 🧪 Testing

Replace `{test_framework}` with your actual test runner (e.g., Jest, Mocha):

```bash
npm test
```

---

## 📝 Notes

- Ensure <b>Node.js</b> and <b>npm</b> are installed before proceeding.
- Run <code>npm install</code> inside each module (`frontend`, `backend`, `admin`) before starting the project.
- Replace <code>{test_framework}</code> with the actual testing framework you use.

---

<p align="center">
  <b>🚜 Happy Coding & Empowering Agriculture!</b>
</p>
