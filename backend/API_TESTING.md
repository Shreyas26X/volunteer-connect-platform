# API Testing Guide (VolunteerConnect Backend)

## Base URL

http://localhost:5000/api/users

---

## 🔐 Register User

POST /register

Body (JSON):
{
"name": "Test User",
"email": "[test@example.com](mailto:test@example.com)",
"password": "123456"
}

---

## 🔐 Login User

POST /login

Body (JSON):
{
"email": "[test@example.com](mailto:test@example.com)",
"password": "123456"
}

---

## 👤 Get Profile

GET /profile

Headers:
Authorization: Bearer <your_token>

---

## 🧪 Testing Tools

* Postman
* Thunder Client (VS Code)

---

## ⚠️ Notes

* Ensure MongoDB is running
* Ensure .env is configured
