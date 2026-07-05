import "dotenv/config";
import express from "express";
import cors from "cors";
import { z } from "zod";
import { getDb } from "./db";
import { reflect } from "./engine";
import { ReflectionController } from "./src/controllers/ReflectionController";

export const ChatRequestSchema = z.object({
  prompt: z
    .string()
    .min(1, "Prompt cannot be empty")
    .max(1000, "Prompt cannot exceed 1000 characters"),
});

export const CommitmentSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  type: z.enum(['yearly', 'monthly', 'weekly', 'daily']),
});

export const CommitmentUpdateSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  status: z.enum(['active', 'completed']).optional(),
});

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const { prompt } = ChatRequestSchema.parse(req.body);

    const db = await getDb();
    
    const result = await db.run(`
      INSERT INTO events (raw_text, source) 
      VALUES (?, ?)
    `, [prompt, 'chat']);

    res.json({ 
      success: true, 
      message: "Recorded.", 
      eventId: result.lastID 
    });
  } catch (e) {
    console.error("Failed to save to SQLite", e);
    res.status(400).json({ success: false, error: "Failed to save to database" });
  }
});

// POST /api/reflections - Generate reflection statelessly
app.post("/api/reflections", ReflectionController.reflect);

// GET all commitments
app.get("/commitments", async (req, res) => {
  try {
    const db = await getDb();
    const commitments = await db.all("SELECT * FROM commitments ORDER BY created_at ASC");
    res.json({ success: true, commitments });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, error: "Failed to fetch commitments" });
  }
});

// POST a new commitment
app.post("/commitments", async (req, res) => {
  try {
    const data = CommitmentSchema.parse(req.body);
    const db = await getDb();
    
    const result = await db.run(`
      INSERT INTO commitments (title, description, type) 
      VALUES (?, ?, ?)
    `, [data.title, data.description || null, data.type]);

    const newCommitment = await db.get("SELECT * FROM commitments WHERE id = ?", result.lastID);
    res.json({ success: true, commitment: newCommitment });
  } catch (e) {
    console.error(e);
    res.status(400).json({ success: false, error: "Failed to create commitment" });
  }
});

// PUT update a commitment
app.put("/commitments/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const data = CommitmentUpdateSchema.parse(req.body);
    const db = await getDb();

    // build update query dynamically
    const fields = [];
    const values = [];
    if (data.title !== undefined) { fields.push("title = ?"); values.push(data.title); }
    if (data.description !== undefined) { fields.push("description = ?"); values.push(data.description); }
    if (data.status !== undefined) { fields.push("status = ?"); values.push(data.status); }

    if (fields.length > 0) {
      values.push(id);
      await db.run(`UPDATE commitments SET ${fields.join(", ")} WHERE id = ?`, values);
    }
    
    const updated = await db.get("SELECT * FROM commitments WHERE id = ?", id);
    res.json({ success: true, commitment: updated });
  } catch (e) {
    console.error(e);
    res.status(400).json({ success: false, error: "Failed to update commitment" });
  }
});

// DELETE a commitment
app.delete("/commitments/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const db = await getDb();
    await db.run("DELETE FROM commitments WHERE id = ?", id);
    // also clean up event_commitments if we had any
    await db.run("DELETE FROM event_commitments WHERE commitment_id = ?", id);
    res.json({ success: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, error: "Failed to delete commitment" });
  }
});

// Initialize DB on startup, then start listening
getDb().then(() => {
  app.listen(3000, () => {
    console.log("Server started on port 3000");
  });
}).catch(console.error);
