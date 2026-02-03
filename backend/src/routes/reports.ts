import express from 'express';
import db from '../database';

const router = express.Router();

// Get all reports
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM reports ORDER BY created_at DESC';
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({
            message: 'success',
            data: rows
        });
    });
});

// Create a new report
router.post('/', (req, res) => {
    const { image_url, location, waste_type, description } = req.body;
    const sql = 'INSERT INTO reports (image_url, location, waste_type, description) VALUES (?,?,?,?)';
    const params = [image_url, location, waste_type, description];

    db.run(sql, params, function (err) {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({
            message: 'success',
            data: { id: this.lastID }
        });
    });
});

// Update report status (e.g., 'collected')
router.patch('/:id', (req, res) => {
    const { status } = req.body;
    const { id } = req.params;
    const sql = 'UPDATE reports SET status = ? WHERE id = ?';

    db.run(sql, [status, id], function (err) {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({
            message: 'success',
            changes: this.changes
        });
    });
});

export default router;
