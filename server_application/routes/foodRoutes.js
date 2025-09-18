const express = require("express");
const router = express.Router();

// Example food API
router.get("/", (req, res) => {
    res.json({ message: "Food API working!" });
});

// You can later add CRUD APIs here
router.post("/add", (req, res) => {
    const { name, price } = req.body;
    res.json({ message: "Food added successfully", data: { name, price } });
});

module.exports = router;
