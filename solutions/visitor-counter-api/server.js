const express = require('express');
const app = express();
const PORT = 3000;

let visitCount = 0;
let lastVisit = null;

app.use(express.json());

// GET /visits - Returns current visit count
app.get('/visits', (req, res) => {
  res.json({
    visits: visitCount,
    lastVisit: lastVisit
  });
});

// POST /visits - Increments visit count
app.post('/visits', (req, res) => {
  visitCount++;
  lastVisit = new Date().toISOString();
  
  res.json({
    visits: visitCount,
    lastVisit: lastVisit
  });
});

// DELETE /visits - Resets visit count (optional enhancement)
app.delete('/visits', (req, res) => {
  visitCount = 0;
  lastVisit = null;
  
  res.json({
    visits: visitCount
  });
});

app.listen(PORT, () => {
  console.log(`Visitor Counter API running on http://localhost:${PORT}`);
});