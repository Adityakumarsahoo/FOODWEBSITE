const express = require('express');
const mysql = require('mysql');

const app = express();
const port = 3000;

// Create connection to MySQL
const db = mysql.createConnection({
    host: '	Aditya',
    user: 'root',
    password: 'password',
    database: 'sara'
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        throw err;
    }
    console.log('MySQL connected');
});

// Create table if not exists
const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL
    )
`;

db.query(createTableQuery, (err, result) => {
    if (err) {
        throw err;
    }
    console.log('Users table created');
});

// Parse JSON request body
app.use(express.json());

// Endpoint to handle user registration
app.post('/register', (req, res) => {
    const { username, email, password } = req.body;

    const insertUserQuery = `INSERT INTO users (username, email, password) VALUES (?, ?, ?)`;
    db.query(insertUserQuery, [username, email, password], (err, result) => {
        if (err) {
            res.status(500).json({ error: 'An error occurred while registering user' });
            throw err;
        }
        res.status(200).json({ message: 'User registered successfully' });
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
