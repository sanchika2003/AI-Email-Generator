import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/generate-email", (req, res) => {
  const { topic, tone } = req.body;

  let email = "";

  if (tone === "formal") {
    email = `Dear Sir/Madam,

I hope this message finds you well. I would like to request ${topic}. Kindly consider my request.

Thank you for your time and support.

Sincerely,
[Your Name]`;
  } else {
    email = `Hi,

I wanted to talk about ${topic}. Please let me know.

Thanks!`;
  }

  res.json({ email });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});