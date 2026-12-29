const express = require("express");
const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(3000, () => {
  console.log("Server läuft auf Port 3000");
});

app.get("/hallo", (req, res) => {
  res.json({ nachricht: "Hallo von Artjom" });
});

app.get("/hallo/:name", (req, res) => {
  res.json({ nachricht: "Hallo " + req.params.name });
});

app.post("/auswertung", (req, res) => {
  res.json({ erhalten: req.body, ergebnis: "noch keine Pruefung" });
});