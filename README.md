# 🤝 VolunteerConnect – Smart Volunteer Management Platform

VolunteerConnect is a web-based platform designed to streamline community engagement by connecting volunteers with NGOs and events through a centralized system.

It replaces manual coordination with an efficient, scalable, and user-friendly solution for managing volunteering activities.

**🌐 Live demo:** _https://volunteerconnect-06zt.onrender.com/_

| Role | Email | Password |
|------|-------|----------|
| NGO | `ngo@demo.com` | `demo1234` |
| Volunteer | `volunteer@demo.com` | `demo1234` |

---

## 🚀 Features

### 👥 Role-Based System

* Volunteers can browse, filter and register for events
* NGOs can create events and manage registered volunteers

### 📅 Event Management

* Create volunteering events with category, date, location and capacity
* Track volunteer registrations, with capacity limits and duplicate-registration checks

### 📊 Volunteer Tracking

* NGOs verify attendance; volunteers earn points
* Volunteer dashboard with upcoming events, history, metrics and recommendations

### 📜 Digital Certification

* PDF certificates generated for verified attendance (optionally emailed)
* Public certificate verification page using the certificate ID

### 🔐 Secure Authentication

* JWT-based authentication with bcrypt password hashing
* Role-based access control (Volunteer / NGO)

---

## 🛠️ Tech Stack

* **Frontend:** React, React Router, Tailwind CSS, Axios
* **Backend:** Node.js, Express
* **Database:** MongoDB (Mongoose)
* **Authentication:** JWT (JSON Web Tokens), bcrypt
* **Other:** PDFKit (certificates), Nodemailer (email)

---

## 📁 Project Structure

```
volunteer-connect-platform/
├── frontend/          # React app
├── backend/           # Express API (models, routes, middleware)
│   ├── seed.js        # creates demo accounts and sample events
│   └── .env.example   # environment variables template
├── package.json       # root scripts to build and run the whole app
└── README.md

```

---

## 🧠 System Architecture

The system follows a modular architecture:

* Frontend communicates with backend using REST APIs
* Backend handles business logic and authentication
* MongoDB stores user, event, and participation data
* JWT ensures secure access and role-based control

---

## ▶️ Working Flow

1. User registers/logs in with a role (Volunteer / NGO)
2. Volunteers browse and register for events
3. NGOs create and manage events
4. Organizers verify attendance
5. Certificates are generated for verified attendance and can be verified publicly

---

## 💻 Run Locally

Requirements: Node.js 18+ and a MongoDB database (local or a free MongoDB Atlas cluster).

```bash
# 1. Configure the backend
cd backend
cp .env.example .env      # then fill in MONGO_URI and JWT_SECRET
npm install
npm run seed              # optional: demo accounts + sample events
npm run dev               # API on http://localhost:5000

# 2. In a second terminal, start the frontend
cd frontend
npm install
npm start                 # app on http://localhost:3000
```

## ☁️ Deployment

The app deploys as a single web service: Express serves the API and the built React app.

* **Build command:** `npm run build`
* **Start command:** `npm start`
* **Environment variables:** `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`

---

## 📸 Screenshots

_Add screenshots of the event browser, NGO panel and volunteer dashboard here._

---

## 👨‍💻 My Contribution

* Backend development 
* Database integration using MongoDB
* Implementation of authentication using JWT

---

## 🤝 Team Contribution

This project was developed collaboratively as part of a group mini-project.

* **Shreyas Indap**

  * Backend development, Database integration using MongoDB and Implementation of authentication using JWT
    

* **Mahavir Gujarani**

  * Worked on frontend development, user interface design, API design and user interaction flows

* **Harsh Kanchan**

  * Contributed to backend structure, module integration, and feature implementation, along with assisting in system workflow and integration

> Note: All members collaborated on system design, development, testing, and documentation.

---

## 📈 Results

* Improved efficiency in volunteer-event coordination
* Reduced manual effort through automation
* Provided a structured and scalable platform

---

## 🚀 Future Enhancements

* Google sign-in
* Admin panel for platform moderation
* Smarter (AI-based) event recommendations
* Mobile application support
* Advanced analytics dashboard
* Integration with CSR platforms

---

## 📌 Conclusion

VolunteerConnect demonstrates how modern web technologies can be used to digitize and optimize community engagement systems. It provides a scalable and secure solution for managing volunteer activities efficiently.

---

⭐ If you found this project useful, consider giving it a star!
