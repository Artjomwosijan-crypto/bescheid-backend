const express = require("express");
const app = express();
app.use(express.json());

function tuersteher(req, res, next) {
  const schluessel = process.env.API_KEY;
  if (!schluessel || req.headers["x-api-key"] !== schluessel) {
    return res.status(401).json({ fehler: "Kein gueltiger Schluessel" });
  }
  next();
}

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/hallo", (req, res) => {
  res.json({ nachricht: "Hallo von Artjom" });
});

app.get("/hallo/:name", (req, res) => {
  res.json({ nachricht: "Hallo " + req.params.name });
});

app.post("/auswertung", tuersteher, (req, res) => {
  res.json({ erhalten: req.body, ergebnis: "noch keine Pruefung" });
});

app.listen(3000, () => {
  console.log("Server läuft auf Port 3000");
});