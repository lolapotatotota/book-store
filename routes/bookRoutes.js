const express = require("express");
const router = express.Router();

const bookController = require("../controllers/bookController");

// ✅ GET all books
router.get("/books", bookController.getAllBooks);

// ✅ POST new book
router.post("/books", bookController.addBook);

// test route
router.get("/", (req, res) => {
  res.json({ message: "Books API working" });
});

module.exports = router;