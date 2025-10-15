import express from "express";
import dotenv from "dotenv";
import fs from "fs/promises";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;
const FILE_PATH = "./notes.json";

// GET all
app.get("/api/notes", async (req, res) => {
    try {
        const data = await fs.readFile(FILE_PATH, "utf8");
        const notes = JSON.parse(data);
        res.json(notes);
    } catch (err) {
        res.status(500).json({ message: "Failed to read notes" })
    }
});

//POST note
app.post("/api/notes", async (req, res) => {
    try {
        const { title, body } = req.body;
        if (!title || !body) {
            return res.status(400).json({ error: "Title and content are mandatory" });
        }

        const data = await fs.readFile(FILE_PATH, "utf8");
        const notes = JSON.parse(data || "[]");

        const newNote = { id: Date.now(), title, body };
        notes.push(newNote);

        await fs.writeFile(FILE_PATH, JSON.stringify(notes, null, 2));
        res.status(201).json(newNote);
    } catch (err) {
        res.status(500).json({ error: "Failed to save note" });
    }
});

app.listen(PORT, () => console.log(`Server running on Port: ${PORT}`));