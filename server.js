const express = require('express');
const app = express();

const path = require('path');

const PORT = process.env.PORT || 3000;

const sqlite3 = require('better-sqlite3');

const db = require('./db');

function idCheck(bareID){
    const id = Number(bareID);
    return id ? id : null
}

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/api/staff', (req,res) => {
    const result = db.prepare(`SELECT * FROM staff`).all();
    res.json(result);
});

app.get('/api/staff/:id', (req,res) => {
    const staffID = idCheck(req.params.id);
    if(staffID != null){
        const result = db.prepare(`SELECT * FROM staff WHERE id = ?`).get(staffID);
        res.json(result);
    } else {
        res.status(404).json({error : "Staff Member not found"});
    };
});

app.post('/api/staff', (req,res) => {
    const insert = db
        .prepare(`INSERT INTO staff (name,email,phone,role) VALUES (?,?,?,?)`)
    
    const response = insert.run(req.body.name,req.body.email,req.body.phone,req.body.role);
    res.status(201).json({message: "Staff created"})
});



app.get('/api/tickets', (req,res) => {
    const result = db.prepare(`SELECT * FROM tickets`).all();
    res.json(result);
});

app.get('/api/tickets/:id', (req,res) => {
    const ticketID = idCheck(req.params.id);
    if(ticketID != null){
        const result = db.prepare(`SELECT * FROM tickets WHERE id = ?`).get(ticketID);
        res.json(result);
    } else {
        res.status(404).json({error : "Ticket not found"});
    };
});

app.post('/api/tickets', (req,res) => {
    const insert = db
        .prepare(`INSERT INTO tickets (title,description,status,name,email) VALUES (?,?,?,?,?)`)
    
    insert.run(req.body.title,req.body.description,req.body.status,req.body.name,req.body.email);
    res.status(201).json({message:"Ticket Created"})
});



app.listen(PORT, (req,res) => {
    console.log(`Server running at localhost:${PORT}`);
});
