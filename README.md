# 🌾 Smart Stubble Management System

A full-stack web application that helps reduce crop stubble burning by connecting **Farmers** and **Waste Management Teams** through a digital marketplace. Farmers can list crop residue for pickup, while waste managers collect the stubble, convert it into organic fertilizer, and sell it back to farmers through an integrated fertilizer marketplace.

---

## 📖 Project Overview

Crop stubble burning is one of the major causes of air pollution in many agricultural regions. The **Smart Stubble Management System** provides a sustainable alternative by enabling farmers to sell their agricultural residue instead of burning it.

The platform allows waste management teams to efficiently manage pickup requests, process collected stubble into organic fertilizer, and list the fertilizer for sale. The application also provides an integrated communication system with both text and voice messaging for seamless coordination between farmers and waste managers.

---

# ✨ Features

## 👨‍🌾 Farmer Module

- User Registration & Login
- Create Stubble Pickup Requests
- View Request Status
- Browse Organic Fertilizers
- Purchase Fertilizers
- Order History
- Real-Time Text Chat
- Voice Messaging

---

## ♻️ Waste Management Module

- Secure Login
- View Pending Pickup Requests
- Accept Pickup Requests
- Schedule Pickup Date
- Mark Requests as Completed
- Add Fertilizer Listings
- Edit/Delete Fertilizer Inventory
- Upload Fertilizer Images
- Text & Voice Chat with Farmers

---

## 💬 Communication System

- One-to-One Messaging
- Shared Conversation History
- Voice Message Recording
- Voice Playback
- Automatic Chat Refresh
- Separate Inbox for Every User

---

# 🔄 Workflow

```text
Farmer Creates Pickup Request
            │
            ▼
Stored in Database (Pending)
            │
            ▼
Waste Manager Accepts Request
            │
            ▼
Pickup Date Assigned
            │
            ▼
Farmer & Waste Manager Chat
(Text + Voice)
            │
            ▼
Pickup Completed
            │
            ▼
Organic Fertilizer Produced
            │
            ▼
Listed in Marketplace
            │
            ▼
Farmer Purchases Fertilizer
```

---

# 🛠 Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript (Vanilla)

### Backend

- Node.js
- Express.js

### Database

- MySQL

### File Storage

- Local Uploads
- Fertilizer Images
- Voice Notes

---

# 📂 Project Structure

```
Stubble_Management
│
├── frontend
│   ├── images
│   ├── Output_Screenshots
│   ├── index.html
│   ├── login.html
│   ├── signup.html
│   ├── farmer.html
│   ├── waste_management.html
│   ├── admin.html
│   └── style.css
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── uploads
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

# 🗄 Database

| Table | Purpose |
|--------|---------|
| Users | Farmer & Waste Manager Accounts |
| Requests | Stubble Pickup Requests |
| Fertilizers | Fertilizer Listings |
| Fertilizer Orders | Purchase History |
| Chat Messages | Text & Voice Communication |

---

# 📸 Application Screenshots

## 🏠 Home Page

![Home Page](frontend/Output_Screenshots/Home_Page.png)

---

## 🔐 Login Page

![Login Page](frontend/Output_Screenshots/Login_Page.png)

---

## 📝 Signup Page

![Signup Page](frontend/Output_Screenshots/Signup_Page.png)

---

## 👨‍🌾 Farmer Dashboard

![Farmer Dashboard](frontend/Output_Screenshots/Farmer_logins.png)

---

## ♻️ Waste Management Dashboard

![Waste Dashboard](frontend/Output_Screenshots/Wate_management_login.png)

---

## 💬 Chat System

![Chat System](frontend/Output_Screenshots/video_session.png)

---

## 📊 Dashboard Analytics

![Analytics](frontend/Output_Screenshots/wm.png)

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/BanothuShireesha/Stubble_Manangement.git
```

## Install Backend Dependencies

```bash
cd backend
npm install
```

## Configure Database

Create a MySQL database.

Import the SQL tables.

Update the database credentials inside:

```
backend/config/db.js
```

## Run Backend

```bash
npm run dev
```

or

```bash
node server.js
```

## Run Frontend

Open:

```
frontend/index.html
```

using Live Server or any local web server.

---

# 🌱 Future Enhancements

- Real-Time Notifications
- Live GPS Tracking
- Online Payment Integration
- Email & SMS Notifications
- AI-Based Crop Waste Estimation
- Mobile Application
- Cloud Image Storage
- Deployment on Cloud Platforms

---

# 👩‍💻 Author

**Banothu Shireesha**

B.Tech Computer Science & Engineering

CMR Institute of Technology

GitHub: https://github.com/BanothuShireesha

---

# 📄 License

This project is developed for educational and academic purposes.