const express = require('express');
const path = require('path');
 
const app = express();
const PORT = 3000;
 
app.use(express.static(path.join(__dirname, 'public')));
 
// Backend API
app.get('/api/status', (req, res) => {
    res.json({
        status: "Server is Running Successfully 🚀",
        time: new Date().toLocaleString()
    });
});
 
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});