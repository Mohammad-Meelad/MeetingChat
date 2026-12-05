const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Allow requests from your frontend HTML page
app.use(cors());
app.use(express.json());

// Example user list (replace this with your database query later, e.g. PostgreSQL or MongoDB)
const users = ['alex', 'sam', 'jordan'];

// Endpoint that your HTML Login button calls
app.get('/api/check-account', (req, res) => {
    const username = (req.query.username || '').trim().toLowerCase();

    if (!username) {
        return res.status(400).json({ exists: false, message: 'Username is required' });
    }

    const exists = users.includes(username);

    if (!exists) {
        return res.status(404).json({ exists: false });
    }

    return res.json({ exists: true });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
