const express = require('express');
const app = express();
const port = 3000;;

app.use(express.static(__dirname));

// Simple route
app.get('/', (req, res) => {
    res.sendfile(__dirname, 'index.html');
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});