const Database = require('better-sqlite3');
const db = new Database('netheret.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS tickets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        status TEXT NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        allocated INTEGER NOT NULL
    )`
);

db.exec(`
    CREATE TABLE IF NOT EXISTS staff (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        role TEXT NOT NULL
    )`
);

const staffCount = db.prepare(`SELECT COUNT(*) AS total FROM staff`).get();
const ticketsCount = db.prepare(`SELECT COUNT(*) AS total FROM tickets`).get();

if (staffCount.total === 0) {
    const staffInsert = db.prepare(`
        INSERT INTO staff (name,email,phone,role) VALUES (?,?,?,?)
        `
    )
    staffInsert.run("Test Person","email@email.email","07123456789","t1Support");
};

if (ticketsCount.total === 0) {
    const ticketInsert = db.prepare
    (`INSERT INTO tickets (title,description,status,name,email,allocated) VALUES (?,?,?,?,?,?)`);
    ticketInsert.run("Test Title",
        "Test description Test description Test description Test description Test description Test description Test description",
        "In Progress",
        "Test Person",
        "email@email.email",
        "none"
    );
};

module.exports = db;