const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Serve static files from the root directory (MPA)
app.use(express.static(path.join(__dirname, '../')));

// Serve music files from the '/music' directory
app.use('/music', express.static(path.join(__dirname, '../music')));

// Serve the HTML file directly from the root (no public folder)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../MOD1.html'));  // Modify this line to serve from the root
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
