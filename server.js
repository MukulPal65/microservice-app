const express = require('express');
const app = express();

app.use(express.static('public'));

// FIX: Home route
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// API
app.get('/api/data', (req, res) => {
    res.json({
        name: "Mukul",
        course: "B.Tech",
        subject: "Web Technology"
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});