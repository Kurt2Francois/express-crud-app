const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend
app.use(express.static(path.join(__dirname, 'public')));

// Helper functions for db.json
const dbPath = path.join(__dirname, '..', 'db.json');

const getData = () => {
  try {
    return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  } catch (err) {
    return [];
  }
};

const saveData = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// CRUD API Routes

// READ all
app.get('/api/items', (req, res) => {
  res.json(getData());
});

// CREATE new
app.post('/api/items', (req, res) => {
  const data = getData();
  const newItem = { id: Date.now(), name: req.body.name };
  data.push(newItem);
  saveData(data);
  res.json(newItem);
});

// UPDATE by ID
app.put('/api/items/:id', (req, res) => {
  const data = getData();
  const id = parseInt(req.params.id);
  const index = data.findIndex((i) => i.id === id);

  if (index !== -1) {
    data[index].name = req.body.name;
    saveData(data);
    res.json(data[index]);
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

// DELETE by ID
app.delete('/api/items/:id', (req, res) => {
  const data = getData();
  const id = parseInt(req.params.id);
  const newData = data.filter((i) => i.id !== id);
  saveData(newData);
  res.json({ message: 'Deleted successfully' });
});

// ✅ Serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
