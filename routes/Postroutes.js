const express = require("express");
const router = express.Router();

const { createPost } = require("../controller/postcontroller");

router.post("/", createPost);

module.exports = router;
