const express = require("express");
const router = express.Router();
const controller = require("../controller/board.controller");
router.get("/get-boards/:id", controller.getBoards);
router.post("/create", controller.createBoard);
// router.get("/:id", controller.getBoardById);
router.put("/update/:id", controller.updateBoard);
router.delete("/delete/:id", controller.deleteBoard);
module.exports = router;
