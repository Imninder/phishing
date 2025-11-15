// -------------------------------
//  PhishGuard AI - Server
// -------------------------------

const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public")); // Folder for HTML, CSS, JS

// --- Example phishing keywords ---
const phishingTriggers = [
  "free",
  "urgent",
  "login",
  "verify",
  "gift",
  "password",
  "bank",
  "congratulation",
  "offer",
  "reward"
];

// --- API Endpoint: Scan URL ---
app.post("/scan", (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.json({ error: "URL is required" });
  }

  let score = 0;

  // Basic demo scoring
  phishingTriggers.forEach(word => {
    if (url.toLowerCase().includes(word)) {
      score += 30;
    }
  });

  // Final category
  let level = "";
  if (score >= 60) {
    level = "High Risk (Phishing Suspected)";
  } else if (score >= 30) {
    level = "Moderate Risk";
  } else {
    level = "Low Risk / Safe";
  }

  res.json({
    url,
    score,
    level
  });
});

// -------------------------------
//  Start Server
// -------------------------------
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`PhishGuard AI server running on http://localhost:${PORT}`);
});
