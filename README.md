# Delicious - Homemade Treats E-Commerce

A full-stack e-commerce web application for "Delicious", a homemade chocolate, fudge, and cookies brand.

## Tech Stack
- **Frontend**: React.js, React Router, Context API, Vanilla CSS, Vite
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT (JSON Web Tokens)

## Project Structure
- `/client` - React Frontend
- `/server` - Node.js/Express Backend

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally on `mongodb://127.0.0.1:27017` or update the `.env` file)

## Getting Started

### 1. Setup Backend
```bash
cd delicious/server
npm install
```

### 2. Configure Environment Variables
Inside `delicious/server`, a `.env` file is already created with:
```env
MONGO_URI=mongodb://127.0.0.1:27017/delicious
JWT_SECRET=supersecretjwtkey
PORT=5000
```

### 3. Seed Database
This will create initial products and an admin user (`admin@delicious.com` / `admin123`).
```bash
cd delicious/server
node seed.js
```

### 4. Setup Frontend
```bash
cd delicious/client
npm install
```

## Running the Application

You need to run both the server and the client concurrently.

### Run Backend
```bash
cd delicious/server
npm start
# OR for development with nodemon: npm run dev
```
The server will run on `http://localhost:5000`

### Run Frontend
```bash
cd delicious/client
npm run dev
```
The client will run on the port provided by Vite (usually `http://localhost:5173`).

## Features
- **Browse Products**: Filter by category and search.
- **Cart Management**: Add, update quantity, remove items.
- **Checkout**: Place orders (Cash on Delivery).
- **Authentication**: Register, login, profile view.
- **Order History**: View past orders on the profile page.
- **Responsive UI**: Works beautifully on desktop and mobile devices.
