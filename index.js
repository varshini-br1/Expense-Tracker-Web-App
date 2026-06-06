const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

// In-memory store (no DB needed for demo)
let expenses = [
  { id: 1, title: "Groceries", amount: 1200, category: "Food", date: "2026-05-01" },
  { id: 2, title: "Netflix", amount: 649, category: "Entertainment", date: "2026-05-03" },
  { id: 3, title: "Bus Pass", amount: 500, category: "Transport", date: "2026-05-05" },
  { id: 4, title: "Books", amount: 850, category: "Education", date: "2026-05-10" },
  { id: 5, title: "Dinner Out", amount: 1500, category: "Food", date: "2026-05-15" },
];
let nextId = 6;

app.get('/api/expenses', (req, res) => res.json(expenses));

app.post('/api/expenses', (req, res) => {
  const { title, amount, category, date } = req.body;
  if (!title || !amount || !category || !date)
    return res.status(400).json({ error: 'All fields required' });
  const expense = { id: nextId++, title, amount: parseFloat(amount), category, date };
  expenses.push(expense);
  res.status(201).json(expense);
});

app.delete('/api/expenses/:id', (req, res) => {
  const id = parseInt(req.params.id);
  expenses = expenses.filter(e => e.id !== id);
  res.json({ message: 'Deleted' });
});

app.get('/api/summary', (req, res) => {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});
  res.json({ total, byCategory, count: expenses.length });
});

app.listen(5000, () => console.log('🚀 Server running on http://localhost:5000'));
