const express = require("express");
const app = express();

// 假資料（之後會改成Google Sheets）
const licenses = [
  { key: "ABC123", account: "12345", expiry: "2026-12-31", status: "active" }
];

app.get("/validate", (req, res) => {
  const { key, account } = req.query;

  const lic = licenses.find(
    l => l.key === key && l.account === account
  );

  if (!lic) {
    return res.json({ status: "invalid" });
  }

  const today = new Date();
  const expiry = new Date(lic.expiry);

  if (today > expiry || lic.status !== "active") {
    return res.json({ status: "expired" });
  }

  return res.json({ status: "ok" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});