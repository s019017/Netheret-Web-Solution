const express = require('express');
const app = express();

const path = require('path');

const PORT = process.env.PORT || 3000;

const sqlite3 = require('better-sqlite3');

const db = require('./db');


app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/api/staff', (req,res) => {
    const result = db.prepare(`SELECT * FROM staff`).all();
    res.json(result);
});

app.get('/api/tickets', (req,res) => {
    const result = db.prepare(`SELECT * FROM tickets`).all();
    res.json(result);
});

app.listen(PORT, (req,res) => {
    console.log(`Server running at localhost:${PORT}`);
});
