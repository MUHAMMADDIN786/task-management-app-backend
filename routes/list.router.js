const express = require("express");
const router = express.Router();
const controller = require("../controller/list.controller");
router.get("/get-lists/:id", controller.getList);
router.post("/create", controller.create);
// router.get("/:id", controller.getBoardById);
router.put("/update/:id", controller.update);
router.delete("/delete/:id", controller.delete);
module.exports = router;
