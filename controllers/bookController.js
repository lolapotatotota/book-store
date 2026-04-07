const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/books.json");

// 📌 GET all books
exports.getAllBooks = (req, res) => {
  const data = fs.readFileSync(filePath);
  const books = JSON.parse(data);
  res.json(books);
};

// 📌 ADD new book
exports.addBook = (req, res) => {
  const { title, author, price, image } = req.body;

  const data = fs.readFileSync(filePath);
  const books = JSON.parse(data);

  const newBook = {
    id: books.length + 1,
    title,
    author,
    price,
    image
  };

  books.push(newBook);
  fs.writeFileSync(filePath, JSON.stringify(books, null, 2));

  res.json({ message: "Book added successfully", book: newBook });
};