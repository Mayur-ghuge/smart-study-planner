# 📚 Smart Study Planner

A Full Stack Web Application that helps students generate personalized study schedules based on subject difficulty, available study hours, and study duration.

---

## 🚀 Features

✅ Add and manage study subjects

✅ Difficulty-based study planning

✅ Smart study hour allocation

✅ Day-wise study schedule generation

✅ Plan history tracking

✅ Responsive and user-friendly interface

---

## 🛠 Tech Stack

### Frontend

* React.js
* JavaScript
* CSS

### Backend

* Spring Boot
* Java
* REST APIs

### Database

* H2 Database

---

## 📊 Study Planning Logic

The application uses a weighted allocation system:

| Difficulty | Weight |
| ---------- | ------ |
| Hard       | 3      |
| Medium     | 2      |
| Easy       | 1      |

Study hours are distributed proportionally based on subject difficulty.

### Example

Input:

* Daily Study Hours = 6
* Subjects:

  * Java (Hard)
  * Aptitude (Medium)
  * Computer Networks (Easy)

Generated Plan:

* Java → 3 Hours
* Aptitude → 2 Hours
* Computer Networks → 1 Hour

---

## 📸 Screenshots

### Home Page

![Home](screenshots/home.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Generated Study Plan

![Generated Plan](screenshots/generated-plan.png)

---

## 📂 Project Structure

```text
smart-study-planner/
│
├── backend/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── model/
│   └── dto/
│
├── frontend/
│   ├── components/
│   ├── pages/
│   └── services/
│
├── screenshots/
│   ├── home.png
│   ├── dashboard.png
│   └── generated-plan.png
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone <https://github.com/Mayur-ghuge/smart-study-planner>
```

### Backend

```bash
cd backend
mvn spring-boot:run
```

Server runs on:

```text
http://localhost:8080
```

### Frontend

```bash
cd frontend
npm install
npm start
```

Application runs on:

```text
http://localhost:3000
```

---

## 🔮 Future Improvements

* User Authentication
* Progress Tracking
* Study Analytics Dashboard
* Export Plans as PDF
* Cloud Deployment

---

## 👨‍💻 Author

**Mayur Ghuge**

Aspiring Full Stack Java Developer

Built using React.js and Spring Boot.
