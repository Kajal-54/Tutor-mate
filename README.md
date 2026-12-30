# TutorMate(https://tutor-mate-ln6h.onrender.com/)

TutorMate is a full-stack web application that helps users find and connect with private tutors in an organized and efficient way. Tutors can list their details, while students or parents can explore available tutors based on their learning needs.

This project was built to practice full-stack development concepts including backend API creation, database integration, and application structuring.

---

## Features

- Browse and view tutor profiles  
- Backend APIs for managing tutor data  
- MongoDB-based persistent storage  
- Clear separation between frontend and backend  

---

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  

---

## Getting Started

Follow the steps below to run the project locally.

### 1. Clone and install

```bash
git clone https://github.com/Kajal-54/Tutor-mate.git
cd Tutor-mate
npm install
```

### 2. Start the app

```bash
npm start
```

Open http://localhost:8080.

You do not need to install MongoDB. If `MONGO_URL` is not set, the app starts its own local
database in `.data/` and fills it with sample tutors, students and reviews. The first start
downloads MongoDB, so it needs an internet connection and takes a little longer.
To reset the demo data, stop the app and delete the `.data` folder.

### Demo logins

These accounts exist only in the local demo database. All of them use the password `demo1234`.

| Role | Username |
| --- | --- |
| Student | `demo_student` |
| Tutor (can edit the "Ananya Sharma" post) | `demo_tutor` |

More accounts are listed in `seeds/demoData.js`.

### Using your own MongoDB

Copy `.env.example` to `.env` and set `MONGO_URL`. Run `npm run seed` if you want the demo
data in that database too. Do not do this on a public site, because the demo password is public.

In production, set `NODE_ENV=production` and `MONGO_URL`.
