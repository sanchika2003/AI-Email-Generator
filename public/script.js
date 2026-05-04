const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/generate-email", (req, res) => {
  const { topic, tone } = req.body;

  const email = `Subject: ${topic}

Dear Sir/Madam,

This is a ${tone} email regarding ${topic}.

Thank you,
Regards`;

  res.json({ email });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});