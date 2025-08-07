const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

const PORT = 3000;

// Set the base directory to your own file path (change this to your directory)
const baseDirectory = 'C:\Users\Hp\Pictures\Screenshots\AI&DS 3rd Sem Projects';  // Change this to the path where your files are stored

app.use(express.static('public'));

// API to get directories and files from your custom path
app.get('/files', (req, res) => {
    const directoryPath = req.query.path ? path.join(baseDirectory, req.query.path) : baseDirectory;
    
    fs.readdir(directoryPath, { withFileTypes: true }, (err, items) => {
        if (err) {
            return res.status(500).json({ error: 'Unable to scan directory' });
        }

        const files = items.map(item => ({
            name: item.name,
            type: item.isDirectory() ? 'directory' : 'file',
            path: path.relative(baseDirectory, path.join(directoryPath, item.name))  // Return relative paths
        }));

        res.json(files);
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
