<div align="center">

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./client/src/assets/mylogo2new.png">
    <source media="(prefers-color-scheme: light)" srcset="./client/src/assets/mylogo1new.png">
    <img alt="Quick Stay — Hotel & Resort" src="./client/src/assets/mylogo1new.png" width="280">
  </picture>

  <h1>Quick Stay — Hotel & Resort Booking Platform</h1>

  <p>
    <strong>Discover Your Perfect Getaway Destination.</strong><br />
    A full-stack luxury hotel & room booking platform built with the <b>MERN Stack</b>, <b>Clerk Auth</b>, <b>Stripe Payments</b>, and <b>Cloudinary</b>.
  </p>

  <p>
    <a href="https://hotel-booking-website-cyan-eta.vercel.app/" target="_blank">
      <img src="https://img.shields.io/badge/Live_Demo-Visit_Site-111827?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
    </a>
    <a href="https://hotel-booking-backend-five-vert.vercel.app/" target="_blank">
      <img src="https://img.shields.io/badge/Backend_API-Live_Server-0F766E?style=for-the-badge&logo=express&logoColor=white" alt="Backend API" />
    </a>
    <img src="https://img.shields.io/badge/License-MIT-B45309?style=for-the-badge" alt="MIT License" />
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 7" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white" alt="Express 5" />
    <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Clerk-Auth-6C47FF?style=flat-square&logo=clerk&logoColor=white" alt="Clerk" />
    <img src="https://img.shields.io/badge/Stripe-Payments-635BFF?style=flat-square&logo=stripe&logoColor=white" alt="Stripe" />
    <img src="https://img.shields.io/badge/Cloudinary-Media-3448C5?style=flat-square&logo=cloudinary&logoColor=white" alt="Cloudinary" />
  </p>

  <p>
    <a href="#-screenshots">Screenshots</a> •
    <a href="#-features">Features</a> •
    <a href="#-architecture">Architecture</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-api-reference">API Reference</a>
  </p>

</div>

---

## ✨ Screenshots

<div align="center">

<img width="100%" alt="Quick Stay Hero & Landing Page" src="https://github.com/user-attachments/assets/1970d296-3060-477f-9085-a475df82ad1" />

<br />

<table>
  <tr>
    <td width="50%" align="center">
      <img width="100%" alt="Browse Rooms & Filters" src="https://github.com/user-attachments/assets/24fb310d-8d65-4750-8461-89ff8fb92437" />
      <br />
      <sub><b>Room Exploration & Smart Filtering</b></sub>
    </td>
    <td width="50%" align="center">
      <img width="100%" alt="Hotel Owner Dashboard & Bookings" src="https://github.com/user-attachments/assets/81b3c227-179a-4bf4-b31b-99e2a3004e76" />
      <br />
      <sub><b>Seamless Booking & Owner Management</b></sub>
    </td>
  </tr>
</table>

</div>

---

## 🚀 Features

<table>
  <tr>
    <td valign="top" width="50%">
      <h3>🧳 For Guests</h3>
      <ul>
        <li><b>Smart Room Discovery</b> — Search by destination, check-in/out dates, and guest count</li>
        <li><b>Rich Filtering & Sorting</b> — Filter by room type, price range, and amenities</li>
        <li><b>Real-Time Availability</b> — Instant date conflict checks before booking</li>
        <li><b>Secure Auth</b> — Seamless sign-in & profile management via <b>Clerk</b></li>
        <li><b>Online Payments</b> — Safe checkout powered by <b>Stripe</b> + webhook verification</li>
        <li><b>Booking History</b> — Track upcoming stays & payment status in <code>/my-bookings</code></li>
        <li><b>Email Confirmations</b> — Automated booking confirmation emails via <b>Nodemailer / Brevo SMTP</b></li>
      </ul>
    </td>
    <td valign="top" width="50%">
      <h3>🏨 For Hotel Owners (<code>/owner</code>)</h3>
      <ul>
        <li><b>Quick Onboarding</b> — Register a property anytime via <i>"List Your Hotel"</i></li>
        <li><b>Owner Dashboard</b> — View total bookings, total revenue, and recent reservations</li>
        <li><b>Add Rooms</b> — Upload up to 4 room photos (<b>Multer</b> + <b>Cloudinary</b>), set pricing & amenities</li>
        <li><b>Inventory Control</b> — Manage all listed rooms and toggle availability on/off instantly</li>
        <li><b>Protected Access</b> — Role-based route guards on both frontend and Express API</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🏗️ Architecture

```mermaid
flowchart LR
    User([Guest / Hotel Owner]) --> Client["React 19 + Vite + Tailwind CSS"]
    Client -->|Auth Tokens| Clerk["Clerk Auth & Webhooks"]
    Client -->|REST API / Axios| Server["Node.js + Express 5 API"]
    Server --> MongoDB[(MongoDB Atlas)]
    Server --> Cloudinary["Cloudinary Image Storage"]
    Server --> Stripe["Stripe Checkout & Webhooks"]
    Server --> SMTP["Nodemailer / Brevo SMTP"]
    Clerk -.->|User Sync Webhook| Server
    Stripe -.->|Payment Webhook| Server
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 7, Tailwind CSS 4, React Router 7, Axios, React Hot Toast |
| **Backend** | Node.js, Express 5, Mongoose, Multer, Svix |
| **Database** | MongoDB Atlas |
| **Authentication** | Clerk (`@clerk/clerk-react`, `@clerk/express`) |
| **Payments & Media** | Stripe Checkout & Webhooks, Cloudinary |
| **Email & Hosting** | Nodemailer (Brevo SMTP), Vercel (Client & Server) |

---

## 📁 Project Structure

```text
Hotel-Booking-Website/
├── client/                     # React + Vite frontend
│   ├── public/
│   └── src/
│       ├── assets/             # Logos, icons & media
│       ├── components/         # Navbar, Hero, HotelReg, Room cards, Owner sidebar
│       ├── context/            # AppContext (auth, rooms, currency, API client)
│       └── pages/
│           ├── Home.jsx
│           ├── AllRooms.jsx
│           ├── RoomDetails.jsx
│           ├── MyBookings.jsx
│           └── hotelOwner/     # Dashboard, AddRoom, ListRoom, Layout
└── server/                     # Express + MongoDB backend
    ├── configs/                # MongoDB, Cloudinary, Nodemailer, Currency
    ├── controllers/            # User, Hotel, Room, Booking, Clerk & Stripe webhooks
    ├── middleware/             # Clerk auth guard & Multer upload handler
    ├── models/                 # User, Hotel, Room, Booking schemas
    ├── routes/                 # REST API route definitions
    └── server.js               # Entry point
```

---

## ⚡ Getting Started

### Prerequisites
- **Node.js** `v18+` (recommended `v20 LTS`)
- **MongoDB Atlas** cluster
- Accounts for **Clerk**, **Cloudinary**, **Stripe**, and **SMTP (Brevo)**

### 1. Clone the repository
```bash
git clone https://github.com/widushan/Hotel-Booking-Website.git
cd Hotel-Booking-Website
```

### 2. Configure Environment Variables

Create `client/.env`:
```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
VITE_BACKEND_URL=http://localhost:3000
VITE_CURRENCY=Rs
```

Create `server/.env`:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net

CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

SENDER_EMAIL=your_verified_sender@example.com
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password

STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 3. Run the Backend Server
```bash
cd server
npm install
npm run server
```
> Server runs on `http://localhost:3000`

### 4. Run the Frontend Client
```bash
cd client
npm install
npm run dev
```
> App runs on `http://localhost:5173`

---

## 📡 API Reference

<details>
<summary><b>Click to expand REST API endpoints</b></summary>

| Resource | Method | Endpoint | Description |
| :--- | :---: | :--- | :--- |
| **Health** | `GET` | `/` | API health check |
| **Users** | `GET` | `/api/user` | Get authenticated user profile & role |
| **Users** | `POST` | `/api/user/store-recent-search` | Save recently searched destination |
| **Hotels** | `POST` | `/api/hotels` | Register a hotel (promotes user to owner) |
| **Rooms** | `GET` | `/api/rooms` | Fetch all available rooms |
| **Rooms** | `POST` | `/api/rooms` | Create a new room (up to 4 images) |
| **Rooms** | `GET` | `/api/rooms/owner` | List rooms belonging to the logged-in owner |
| **Rooms** | `POST` | `/api/rooms/toggle-availability` | Toggle a room's availability status |
| **Bookings** | `POST` | `/api/bookings/check-availability` | Check room availability for selected dates |
| **Bookings** | `POST` | `/api/bookings/book` | Create a booking & send confirmation email |
| **Bookings** | `GET` | `/api/bookings/user` | Get current guest's bookings |
| **Bookings** | `GET` | `/api/bookings/hotel` | Get owner's hotel bookings & revenue stats |
| **Payments** | `POST` | `/api/bookings/stripe-payment` | Create Stripe Checkout session |
| **Webhooks** | `POST` | `/api/clerk` / `/api/stripe` | Clerk user sync & Stripe payment webhooks |

</details>

---

## 🌐 Live Deployment

| Service | Platform | Live URL |
| :--- | :---: | :--- |
| **Frontend Client** | Vercel | [hotel-booking-website-cyan-eta.vercel.app](https://hotel-booking-website-cyan-eta.vercel.app/) |
| **Backend API** | Vercel | [hotel-booking-backend-five-vert.vercel.app](https://hotel-booking-backend-five-vert.vercel.app/) |

---

<div align="center">
  <p>
    Made with ❤️ by <a href="https://github.com/widushan"><b>widushan</b></a> • Licensed under the <b>MIT License</b>
  </p>
</div>
