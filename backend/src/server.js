const express = require('express');
const cors = require('cors');
const data = require('./data/districts.json');

const app = express();
app.use(cors());
app.use(express.json());

const API_PREFIX = '/api';

// ✅ Return full state data instead of minimal list
app.get(API_PREFIX + '/districts', (req, res) => {
  res.json(data);
});

// ✅ Fetch individual state by code
app.get(API_PREFIX + '/districts/:code', (req, res) => {
  const code = req.params.code.toUpperCase();
  const found = data.find(
    (d) => String(d.code).toUpperCase() === code || String(d.id) === code
  );
  if (!found) return res.status(404).json({ error: 'District not found' });
  res.json(found);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on port ${PORT}`);
  console.log('Endpoints: GET /api/districts  |  GET /api/districts/:code');

  const path = require("path");

  // Serve frontend
  app.use(express.static(path.join(__dirname, "frontend", "build")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "build", "index.html"));
  });

});
