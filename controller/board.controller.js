// controllers/board.js
const { Board, List, Task } = require('../models');

exports.getBoards = async (req, res) => {
  try {
    const userId = req.params.id;

    const boards = await Board.findAll({
      where: { userId },
      attributes: ['id', 'title', 'listIds', 'userId', 'createdAt', 'updatedAt'],
      include: [
        {
          model: List, // alias will be 'lists'
          attributes: ['id', 'title', 'boardId', 'taskIds', 'createdAt', 'updatedAt'],
          include: [
            {
              model: Task, // alias will be 'tasks'
              attributes: ['id', 'title', 'description', 'priority', 'listId', 'createdAt'],
            }
          ]
        }
      ]
    });

    // Respect the custom order stored in listIds / taskIds
    const payload = boards.map(b => {
      const board = b.toJSON();

      // order lists according to board.listIds (if present)
      if (Array.isArray(board.listIds) && Array.isArray(board.lists)) {
        board.lists.sort((a, b) => {
          const ai = board.listIds.indexOf(a.id);
          const bi = board.listIds.indexOf(b.id);
          return (ai === -1 ? Number.MAX_SAFE_INTEGER : ai) -
                 (bi === -1 ? Number.MAX_SAFE_INTEGER : bi);
        });
      }

      // order tasks in each list according to list.taskIds (if present)
      if (Array.isArray(board.lists)) {
        board.lists.forEach(list => {
          if (Array.isArray(list.taskIds) && Array.isArray(list.tasks)) {
            list.tasks.sort((a, b) => {
              const ai = list.taskIds.indexOf(a.id);
              const bi = list.taskIds.indexOf(b.id);
              return (ai === -1 ? Number.MAX_SAFE_INTEGER : ai) -
                     (bi === -1 ? Number.MAX_SAFE_INTEGER : bi);
            });
          }
        });
      }

      return board;
    });

    res.json(payload);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};


// Get a single board by ID
exports.getBoardById = async (req, res) => {
    try {
        const board = await Board.findByPk(req.params.id);
        if (!board) return res.status(404).json({ error: 'Board not found' });
        res.json(board);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Create a new board
exports.createBoard = async (req, res) => {
    try {
        const board = await Board.create(req.body);
        res.status(201).json(board);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Update a board
exports.updateBoard = async (req, res) => {
    try {
        const [updated] = await Board.update(req.body, {
            where: { id: req.params.id }
        });
        if (!updated) return res.status(404).json({ error: 'Board not found' });
        const updatedBoard = await Board.findByPk(req.params.id);
        res.json(updatedBoard);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Delete a board
exports.deleteBoard = async (req, res) => {
    try {
        const deleted = await Board.destroy({
            where: { id: req.params.id }
        });
        if (!deleted) return res.status(404).json({ error: 'Board not found' });
        res.json({ message: 'Board deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};