const express = require("express");
const router = express.Router();
const UserController = require("../controller/user.controller");
router.get("/get-users", UserController.getUsers);
router.post("/create", UserController.createUser);
module.exports = router;
