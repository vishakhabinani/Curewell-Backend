const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/patients", require("./routes/patients"));
app.use("/doctors", require("./routes/doctors"));
app.use("/appointments", require("./routes/appointments"));
app.use("/surgeries", require("./routes/surgeries"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});