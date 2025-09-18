// server.js
// Express server for TakeMyMock frontend

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// default route -> login page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Example future API route (for backend logic)
// app.post('/api/schedule', (req,res)=>{ ... })

app.listen(PORT, () => {
  console.log(`TakeMyMock running at http://localhost:${PORT}`);
});
