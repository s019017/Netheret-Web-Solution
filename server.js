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

function ticketValidation(title,desc,status,name,email){
    // Title Validation
    if (title === '') {
        
        alert('Please enter a ticket title.');
        return;
    }
    if (title.length < 5) {
       
        alert('The ticket title must be at least 5 characters long.');
        return;
    }
    if (title.length > 100) {
        
        alert('The ticket title cannot exceed 100 characters.');
        return;
    }

    // Desc Validation
    if (desc.length === 0) {
        
        alert("Please enter a description.");
        return;
    }
    if (desc.length < 10) {
        
        alert("Description must be at least 10 characters long.");
        return;
    }
    if (desc.length > 500) {
        
        alert("Description cannot exceed 500 characters.");
        return;
    }

    // Status Validation
    if (
        status !== "Not Started" &&
        status !== "In Progress" &&
        status !== "Completed"
    ) {
        
        alert("Please select a valid status.");
        return;
    }

    //name validation
    if (name === '') {
        alert('Name is required.');
        
        return;
    } else if (name.length < 2 || name.length > 50) {
        alert('Name must be between 2 and 50 characters.');
        
        return;
    } else if (!/^[A-Za-z\s'-]+$/.test(name)) {
        alert('Name can only contain letters, spaces, apostrophes, and hyphens.');
        
        return;
    };

    //email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        
        alert("Please enter a valid email address.");
        return;
    };

    return "Pass"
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
    console.log(result)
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
        .prepare(`INSERT INTO tickets (title,description,status,name,email,allocated) VALUES (?,?,?,?,?,?)`)
    
    insert.run(req.body.title,req.body.description,req.body.status,req.body.name,req.body.email,req.body.allocated);
    res.status(201).json({message:"Ticket Created"})
});

app.put('/api/tickets/:id', (req,res) => {
    const id = idCheck(req.params.id);
    
    const response = ticketValidation(req.body.title,req.body.description,req.body.status,req.body.name,req.body.email);

    if(!response) return console.log("Failed at the validation stage");

    const result = db
        .prepare(`UPDATE tickets SET title = ?, description = ?, status = ?, name = ?, email = ? WHERE id = ?`)
        .run(req.body.title,req.body.description,req.body.status,req.body.name,req.body.email,id)

    if(result.changes === 0) return res.status(404).json({error: "This id was not found"})

    res.status(200).json("updated")
})

app.put('/api/ticketAllocation/:id', (req,res) => {
    const id = idCheck(req.params.id);

    const result = db
        .prepare(`UPDATE tickets SET allocated = ? WHERE id = ?`)
        .run(req.body.allocated,id)
    
    if(result.changes === 0) return res.status(404).json({error: "This id was not found"})
    res.status(200).json("allocated")
})



app.listen(PORT, (req,res) => {
    console.log(`Server running at localhost:${PORT}`);
});
