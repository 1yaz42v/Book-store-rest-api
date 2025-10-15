const express = require('express');
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// Sample data
let books = [
    { id: '1', title: 'Book 1' },
    { id: '2', title: 'Book 2' },
];

// Intro route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to our bookstore API' });
});

// Get all books
app.get('/get', (req, res) => {
    res.json(books);
});

// Get a single book by ID
app.get('/get/:id', (req, res) => {
    const book = books.find(item => item.id === req.params.id);
    if (book) {
        return res.status(200).json(book);
    }
    return res.status(404).json({ message: 'Book not found! Please try with a different Book ID' });
});

// Add a new book (with Math.random + Math.floor)
app.post('/add', (req, res) => {
    let randomId;

    // Generate a unique random ID
    do {
        randomId = String(Math.floor(Math.random() * 10000)); // 0–9999
    } while (books.some(book => book.id === randomId));

    const newBook = {
        id: randomId,
        title: req.body.title || `Book ${randomId}`,
    };

    books.push(newBook);

    return res.status(201).json({
        data: newBook,
        message: 'New book has been added successfully with a random unique ID',
    });
});

// Update a book by ID
app.put('/update/:id', (req, res) => {
    const findCurrentBook = books.find(bookItem => bookItem.id === req.params.id);

    if (findCurrentBook) {
        findCurrentBook.title = req.body.title || findCurrentBook.title;
        return res.status(200).json({
            message: `Book with ID ${req.params.id} updated successfully`,
            data: findCurrentBook,
        });
    }

    return res.status(404).json({ message: 'Book not found' });
});

// Delete a book by ID
app.delete('/delete/:id', (req, res) => {
    const findIndexOfCurrentBook = books.findIndex(item => item.id === req.params.id);
    if (findIndexOfCurrentBook !== -1) {
        const deletedBook = books.splice(findIndexOfCurrentBook, 1);
        return res.status(200).json({
            message: 'Book deleted successfully',
            data: deletedBook[0],
        });
    }

    return res.status(404).json({ message: 'Book not found' });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
