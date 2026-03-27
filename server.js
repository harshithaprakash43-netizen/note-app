const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

let notes = [];

// Get all notes
app.get("/notes", (req, res) => {
    res.json(notes);
});

// Add note
app.post("/add", (req, res) => {
    const { text } = req.body;
    notes.push(text);
    res.send("Note added");
});

// Delete note
app.delete("/delete/:index", (req, res) => {
    const index = req.params.index;
    notes.splice(index, 1);
    res.send("Note deleted");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});