const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all surgeries
router.get("/", (req, res) => {
  db.query("SELECT * FROM surgeries", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// Get single surgery
router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM surgeries WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) throw err;
      res.json(result[0]);
    }
  );
});

// Add surgery
router.post("/", (req, res) => {
  const { doctor_id, surgery_date, start_time, end_time, category } = req.body;

  db.query(
    "INSERT INTO surgeries (doctor_id, surgery_date, start_time, end_time, category) VALUES (?, ?, ?, ?, ?)",
    [doctor_id, surgery_date, start_time, end_time, category],
    (err) => {
      if (err) throw err;
      res.send("Surgery added");
    }
  );
});

// Update surgery
router.put("/:id", (req, res) => {
  const { start_time, end_time, category } = req.body;

  db.query(
    "UPDATE surgeries SET start_time=?, end_time=?, category=? WHERE id=?",
    [start_time, end_time, category, req.params.id],
    (err) => {
      if (err) throw err;
      res.send("Surgery updated");
    }
  );
});

module.exports = router;