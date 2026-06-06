# 💰 Expense Tracker — Full Stack Web Application

A full-stack expense tracking web application built with React.js (frontend) and Node.js/Express (backend). Track daily expenses, view spending by category, and manage your personal finances with a clean, responsive UI.

## 🚀 Features
- ➕ Add, view, and delete expenses in real-time
- 📊 Category-wise spending breakdown with visual progress bars
- 🔍 Filter expenses by category
- 📋 Summary cards — Total spent, transaction count, top category
- 🎨 Clean, responsive UI with colour-coded categories

## 🛠️ Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React.js, JavaScript (ES6+), CSS-in-JS |
| Backend | Node.js, Express.js |
| API | RESTful API |
| State | React Hooks (useState, useEffect) |

## 📂 Project Structure
```
expense-tracker/
├── client/               # React frontend
│   ├── src/
│   │   ├── App.jsx       # Main component
│   │   └── main.jsx      # Entry point
│   ├── index.html
│   └── package.json
├── server/               # Node.js backend
│   ├── index.js          # Express server + REST API
│   └── package.json
└── README.md
```

## ⚙️ How to Run
```bash
# Clone the repo
git clone https://github.com/Varshini-BR/expense-tracker.git

# Start backend
cd expense-tracker/server
npm install && npm start

# Start frontend (new terminal)
cd expense-tracker/client
npm install && npm run dev
```
Open http://localhost:5173 in your browser.

## 🔌 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/expenses | Get all expenses |
| POST | /api/expenses | Add new expense |
| DELETE | /api/expenses/:id | Delete expense |
| GET | /api/summary | Get spending summary |

## 👩‍💻 Author
**Varshini B R** — Computer Science Engineering Graduate
- 📧 varshinibr13@gmail.com
- 🔗 [LinkedIn](https://www.linkedin.com/in/varshini-b-r-248767266)
