require('dotenv').config();
const express = require('express');
const path = require('path');
const app = require('./src/app');

const PORT = process.env.PORT || 5000;
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');

// Serve frontend static files
app.use(express.static(clientDistPath));

// Catch-all route for React Router
app.get(/(.*)/, (req, res) => {
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
