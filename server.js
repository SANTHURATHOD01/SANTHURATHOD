const express = require("express");
const path = require("path");
const {
  RtcTokenBuilder,
  RtcRole
} = require("agora-token");

const app = express();

const PORT = process.env.PORT || 10000;
const APP_ID = process.env.AGORA_APP_ID;
const APP_CERTIFICATE = process.env.AGORA_APP_CERTIFICATE;

app.use(express.json());
app.use(express.static(__dirname));

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "SANTHURATHOD"
  });
});

app.post("/api/agora-token", (req, res) => {
  try {
    const { channelName, uid } = req.body;

    if (!APP_ID || !APP_CERTIFICATE) {
      return res.status(500).json({
        error: "Agora credentials are missing"
      });
    }

    if (!channelName) {
      return res.status(400).json({
        error: "channelName is required"
      });
    }

    const numericUid =
      Number.isInteger(Number(uid)) ? Number(uid) : 0;

    const expireSeconds = 3600;
    const privilegeExpireTs =
      Math.floor(Date.now() / 1000) + expireSeconds;

    const token = RtcTokenBuilder.buildTokenWithUid(
      APP_ID,
      APP_CERTIFICATE,
      channelName,
      numericUid,
      RtcRole.PUBLISHER,
      privilegeExpireTs
    );

    res.json({
      appId: APP_ID,
      channelName,
      uid: numericUid,
      token
    });

  } catch (error) {
    console.error("Token error:", error);

    res.status(500).json({
      error: "Failed to generate Agora token"
    });
  }
});

app.listen(PORT, () => {
  console.log(`SANTHURATHOD server running on port ${PORT}`);
});
