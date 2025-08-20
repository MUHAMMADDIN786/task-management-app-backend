const {List} = require('../models');
// Create a new List
exports.create = async (req, res) => {
    try {
        const list = await List.create(req.body);
        res.status(201).json(list);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Get all Lists
exports.getList = async (req, res) => {
    try {
        const lists = await List.findAll();
        res.json(lists);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get a single List by ID


// Update a List by ID
exports.update = async (req, res) => {
    try {
        const [updated] = await List.update(req.body, { where: { id: req.params.id }, returning: true });
        if (!updated) return res.status(404).json({ error: 'List not found' });
        const list = await List.findByPk(req.params.id);
        res.json(list);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Delete a List by ID
exports.delete = async (req, res) => {
    try {
        const deleted = await List.destroy({ where: { id: req.params.id } });
        if (!deleted) return res.status(404).json({ error: 'List not found' });
        res.json({ message: 'List deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
