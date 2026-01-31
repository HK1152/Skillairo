const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const db = require('./database');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/projects', (req, res) => {
    const sql = "SELECT * FROM projects ORDER BY created_at DESC";
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ data: rows });
    });
});

app.post('/api/projects', (req, res) => {
    const { title, description, category, status } = req.body;
    const sql = "INSERT INTO projects (title, description, category, status) VALUES (?, ?, ?, ?)";
    const params = [title, description, category, status || 'Pending'];
    
    db.run(sql, params, function (err) {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({ 
            message: "Project created successfully", 
            data: { id: this.lastID, title, description, category, status } 
        });
    });
});

app.put('/api/projects/:id', (req, res) => {
    const { title, description, category, status } = req.body;
    const sql = `UPDATE projects SET 
                 title = COALESCE(?, title), 
                 description = COALESCE(?, description), 
                 category = COALESCE(?, category), 
                 status = COALESCE(?, status) 
                 WHERE id = ?`;
    const params = [title, description, category, status, req.params.id];

    db.run(sql, params, function (err) {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({ message: "Project updated successfully", changes: this.changes });
    });
});

app.delete('/api/projects/:id', (req, res) => {
    const sql = "DELETE FROM projects WHERE id = ?";
    db.run(sql, req.params.id, function (err) {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({ message: "Project deleted successfully", changes: this.changes });
    });
});

app.listen(3000, () => {
    console.log(`Server running at http://localhost:3000`);
});
