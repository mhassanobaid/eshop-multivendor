# 🛒 MERN Multivendor E-commerce Platform

A full-stack **Multivendor E-commerce Application** built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). The platform enables sellers to manage their products and orders while buyers can explore products, make purchases, and communicate with sellers through real-time messaging.

## 🚀 Features

### 👤 User Authentication
- User registration and login.
- JWT-based authentication.
- Protected routes and role-based access.

### 🛍️ Buyer Features
- Browse and explore products.
- View product details.
- Add products to cart.
- Place orders.
- Secure online payments through Stripe.
- Communicate with sellers through real-time messaging.

### 🏪 Seller Features
- Seller registration and authentication.
- Manage products and product listings.
- Upload product images.
- Manage customer orders.
- Communicate with buyers in real time.

### 💬 Real-Time Messaging
- Real-time buyer-seller communication.
- Socket.IO integration.
- Persistent messaging architecture.

### ☁️ Third-Party Integrations
- **Cloudinary:** Cloud-based image storage.
- **Stripe:** Payment processing.
- **MongoDB:** Application data storage.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JSON Web Token (JWT) |
| Real-Time Communication | Socket.IO |
| Payment Gateway | Stripe |
| Image Storage | Cloudinary |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

## 📁 Project Structure

```text
Eshop-tutorial-master/
│
├── backend/
│   ├── config/
│   ├── controller/
│   ├── db/
│   ├── middleware/
│   ├── model/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── tailwind.config.js
│
├── socket/
│   ├── index.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/eshop-multivendor.git

cd eshop-multivendor
```

### 2. Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file in the backend directory and configure the required environment variables.

```env
NODE_ENV=development
PORT=8000

DB_URL=your_mongodb_connection_string

JWT_SECRET_KEY=your_jwt_secret
JWT_EXPIRES=7d

CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

STRIPE_SECRET_KEY=your_stripe_secret_key

ACTIVATION_SECRET=your_activation_secret

SMPT_HOST=your_smtp_host
SMPT_PORT=your_smtp_port
SMPT_SERVICE=your_smtp_service
SMPT_MAIL=your_email
SMPT_PASSWORD=your_email_password
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
```

Configure your frontend environment variables as required by your application.

Start the frontend:

```bash
npm start
```

### 4. Socket Server Setup

Open another terminal:

```bash
cd socket

npm install
```

Create a `.env` file if required by your socket implementation.

Start the socket server using the start script defined in `package.json`:

```bash
npm start
```

## 🌐 Deployment Architecture

The application uses a separated deployment architecture:

| Component | Hosting Platform |
|---|---|
| React Frontend | Vercel |
| Express Backend | Vercel |
| Socket.IO Server | Render |
| Database | MongoDB Atlas |
| Image Storage | Cloudinary |

This separation allows the REST API and frontend to be deployed independently while the Socket.IO server handles persistent real-time communication.

## 🔐 Environment Variables

All sensitive credentials should be configured through environment variables.

**Never commit `.env` files, API secrets, database credentials, or payment gateway secret keys to GitHub.**

## 📌 Future Improvements

- Advanced product search and filtering.
- Product reviews and ratings.
- Improved order tracking.
- Enhanced seller analytics dashboard.
- Optimized real-time messaging.
- Production monitoring and error handling.

## 👨‍💻 Author

**Muhammad Hassan Obaid**

Full-Stack Developer | MERN Stack | Ruby on Rails

GitHub: https://github.com/mhassanobaid

---

⭐ If you find this project interesting, consider giving it a star!
