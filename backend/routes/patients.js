const express = require("express");
const router = express.Router();
const db = require("../db");

// Add patient
router.post("/", (req, res) => {
  const { name, age, gender } = req.body;
  db.query(
    "INSERT INTO patients (name, age, gender) VALUES (?, ?, ?)",
    [name, age, gender],
    (err) => {
      if (err) throw err;
      res.send("Patient added");
    }
  );
});

// Get all patients
router.get("/", (req, res) => {
  db.query("SELECT * FROM patients", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// Delete patient
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM patients WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) throw err;
      res.send("Patient deleted");
    }
  );
});

module.exports = router;