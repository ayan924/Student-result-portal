# 🎓 Student Result Portal
## BCA Major Project — Full Stack Web Application

**Tech Stack:** React.js | Node.js | Express.js | MongoDB | JWT

---

## 📁 Project Structure

```
student-result-portal/
├── backend/                  ← Node.js + Express API
│   ├── models/
│   │   ├── Student.js        ← Student schema with bcrypt auth
│   │   ├── Result.js         ← Result schema with auto GPA calc
│   │   └── Admin.js          ← Admin schema
│   ├── routes/
│   │   ├── auth.js           ← Login/Register APIs
│   │   ├── students.js       ← Student management APIs
│   │   ├── results.js        ← Results + CSV upload APIs
│   │   └── admin.js          ← Dashboard stats APIs
│   ├── middleware/
│   │   └── auth.js           ← JWT middleware
│   ├── .env                  ← Environment variables
│   └── server.js             ← Express entry point
│
└── frontend/                 ← React.js
    └── src/
        ├── pages/
        │   ├── Home.js               ← Landing page
        │   ├── StudentLogin.js       ← Student login
        │   ├── StudentRegister.js    ← Registration
        │   ├── StudentDashboard.js   ← All results overview
        │   ├── StudentResult.js      ← Printable marksheet
        │   ├── AdminLogin.js         ← Admin login
        │   ├── AdminDashboard.js     ← Charts + stats
        │   ├── AdminStudents.js      ← Student CRUD
        │   ├── AdminResults.js       ← Result management
        │   └── AdminUploadCSV.js     ← Bulk CSV upload
        ├── context/AuthContext.js    ← Global auth state
        └── utils/api.js             ← All Axios API calls
```

---

## 🚀 Setup & Run Instructions

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas cloud)
- npm

---

### Step 1: Setup Backend

```bash
cd backend
npm install
```

Edit `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student_result_portal
JWT_SECRET=bca_project_secret_key_2024_secure
JWT_EXPIRE=7d
```

Start backend:
```bash
npm run dev       # Development (with nodemon)
# OR
npm start         # Production
```

Backend runs at: `http://localhost:5000`

---

### Step 2: Setup Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

---

### Step 3: Create Admin Account

After backend is running, send this POST request using Postman or curl:

```
POST http://localhost:5000/api/auth/admin/create
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@college.edu",
  "password": "admin123",
  "secretKey": "BCA_ADMIN_SECRET_2024"
}
```

---

## 🔗 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/student/register` | Student registration |
| POST | `/api/auth/student/login` | Student login |
| POST | `/api/auth/admin/login` | Admin login |
| POST | `/api/auth/admin/create` | Create admin (one-time) |

### Students (Admin only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students/all` | Get all students |
| POST | `/api/students/add` | Add student |
| DELETE | `/api/students/:id` | Delete student |
| GET | `/api/students/profile` | Student: get own profile |

### Results
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/results/my` | Student: all my results |
| GET | `/api/results/my/:semester` | Student: specific semester |
| GET | `/api/results/all` | Admin: all results |
| POST | `/api/results/add` | Admin: add result |
| PUT | `/api/results/:id/publish` | Admin: toggle publish |
| DELETE | `/api/results/:id` | Admin: delete result |
| POST | `/api/results/upload-csv` | Admin: bulk CSV upload |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard` | Dashboard stats + charts |
| GET | `/api/admin/topper/:semester` | Semester topper |

---

## ✨ Features

- 🔐 **JWT Authentication** — Separate login for students and admin
- 📊 **Auto GPA Calculation** — SGPA auto-calculated on save
- 🖨️ **Print Marksheet** — Print/Download result as PDF
- 📤 **CSV Bulk Upload** — Upload multiple results at once
- 📈 **Admin Charts** — Bar chart and Pie chart for stats
- 🔍 **Search Students** — Search by name/roll/email
- ✅ **Publish Control** — Admin controls when results are visible
- 📱 **Responsive** — Works on mobile and desktop

---

## 🎯 Grading Scale

| Grade | Range | Points |
|-------|-------|--------|
| O | ≥90% | 10 |
| A+ | 80-89% | 9 |
| A | 70-79% | 8 |
| B+ | 60-69% | 7 |
| B | 50-59% | 6 |
| C | 40-49% | 5 |
| F | <40% | 0 |

---

## 👨‍💻 Developed By

BCA Final Year Student | Major Project 2024-25
