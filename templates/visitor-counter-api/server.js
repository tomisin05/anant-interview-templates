const express = require('express');
const app = express();
const PORT = 3000;

// TODO: Initialize visit counter and last visit timestamp

app.use(express.json());

// TODO: GET /visits - Returns current visit count
app.get('/visits', (req, res) => {
  // TODO: Return visits count and lastVisit timestamp
});

// TODO: POST /visits - Increments visit count
app.post('/visits', (req, res) => {
  // TODO: Increment counter, update timestamp, return new count
});

// TODO: DELETE /visits - Resets visit count (optional)
app.delete('/visits', (req, res) => {
  // TODO: Reset counter and timestamp
});

app.listen(PORT, () => {
  console.log(`Visitor Counter API running on http://localhost:${PORT}`);
});