import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

// URL del tuo server PHP 5
const PHP_ENDPOINT = "https://www.cookiedesign.it/barcard/alexa/alexaWebhook.php";

app.post("/", async (req, res) => {
  try {
    // Inoltra la richiesta ad Alexa al tuo server PHP
    const response = await fetch(PHP_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();

    // Rispondi ad Alexa
    res.json(data);

  } catch (error) {
    console.error("Errore:", error);
    res.json({
      version: "1.0",
      response: {
        outputSpeech: {
          type: "PlainText",
          text: "Si è verificato un errore nel server."
        },
        shouldEndSession: true
      }
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server Node.js attivo sulla porta " + PORT));
