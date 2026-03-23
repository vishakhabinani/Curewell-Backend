const express = require("express");
const router = express.Router();
const db = require("../db");

// Add doctor
router.post("/", (req, res) => {
  const { name, specialization } = req.body;
  db.query(
    "INSERT INTO doctors (name, specialization) VALUES (?, ?)",
    [name, specialization],
    (err) => {
      if (err) throw err;
      res.send("Doctor added");
    }
  );
});

// Get all doctors
router.get("/", (req, res) => {
  db.query("SELECT * FROM doctors", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// Get single doctor
router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM doctors WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) throw err;
      res.json(result[0]);
    }
  );
});

// Update doctor
router.put("/:id", (req, res) => {
  const { name, specialization } = req.body;
  db.query(
    "UPDATE doctors SET name = ?, specialization = ? WHERE id = ?",
    [name, specialization, req.params.id],
    (err) => {
      if (err) throw err;
      res.send("Doctor updated");
    }
  );
});

// Delete doctor
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM doctors WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) throw err;
      res.send("Doctor deleted");
    }
  );
});

module.exports = router;