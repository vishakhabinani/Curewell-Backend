const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
  const { patient_id, doctor_id, date } = req.body;
  db.query(
    "INSERT INTO appointments (patient_id, doctor_id, date) VALUES (?, ?, ?)",
    [patient_id, doctor_id, date],
    (err) => {
      if (err) throw err;
      res.send("Appointment booked");
    }
  );
});

router.get("/", (req, res) => {
  db.query(
    `SELECT a.id, p.name AS patient, d.name AS doctor, a.date 
     FROM appointments a
     JOIN patients p ON a.patient_id = p.id
     JOIN doctors d ON a.doctor_id = d.id`,
    (err, result) => {
      if (err) throw err;
      res.json(result);
    }
  );
});

module.exports = router;