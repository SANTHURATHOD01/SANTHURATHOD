const express = require("express");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());
app.use(express.static(__dirname));

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "SANTHURATHOD",
    message: "Server is running"
  });
});

app.get("/api/config", (req, res) => {
  res.json({
    agoraAppId: process.env.AGORA_APP_ID || "",
    ready: !!process.env.AGORA_APP_ID
  });
});

app.post("/api/connect", (req, res) => {
  const { roomLink } = req.body;

  if (!roomLink) {
    return res.status(400).json({
      success: false,
      message: "ShareChat room link is required"
    });
  }

  res.json({
    success: true,
    roomLink: roomLink,
    message: "Room link received"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`SANTHURATHOD server running on port ${PORT}`);
});
