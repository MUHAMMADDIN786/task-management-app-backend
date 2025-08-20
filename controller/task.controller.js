const { Task } = require('../models');

// Create a new Task
exports.create = async (req, res) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json(task);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Get all Tasks
exports.getAll = async (req, res) => {
    try {
        const tasks = await Task.findAll({where: { listId: req.params.id }});
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get a single Task by ID
exports.getById = async (req, res) => {
    try {
        const task = await Task.findByPk(req.params.id);
        if (!task) return res.status(404).json({ error: 'Task not found' });
        res.json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update a Task by ID
exports.update = async (req, res) => {
    try {
        const [updated] = await Task.update(req.body, { where: { id: req.params.id }, returning: true });
        if (!updated) return res.status(404).json({ error: 'Task not found' });
        const task = await Task.findByPk(req.params.id);
        res.json(task);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Delete a Task by ID
exports.delete = async (req, res) => {
    try {
        const deleted = await Task.destroy({ where: { id: req.params.id } });
        if (!deleted) return res.status(404).json({ error: 'Task not found' });
        res.json({ message: 'Task deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
