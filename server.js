const express = require("express");
const dotenv = require('dotenv')
const { version } = require("react");
const app = express();

app.use(express.json());

dotenv.config();

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "fire-api";

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    app: APP_NAME,
    timestamp: new Date().toISOString,
  });
});

app.get("/", (req, res) => {
  res.json({
    message: `Welcome to ${APP_NAME}`,
    version: "1.0.0",
  });
});

const users = [
  { id: 1, name: "Andre", role: "admin" },
  { id: 2, name: "Gerald", role: "user" },
  { id: 3, name: "Eddy", role: "user" },
  { id: 4, name: "Mbithi", role: "user" },
];

app.get("/api/users", (req, res) => {
  res.json({ success: true, count: users.length, data: users });
});

app.post("/api/users", (req, res) => {
  const { name, role } = req.body;
  if (!name) return res.status(400).json({ error: "name is required" });
  const newUser = { id: users.length + 1, name, role: role || "user" };
  users.push(newUser);
  res.status(200).json({ success: true, data: newUser });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`${APP_NAME} is running on port ${PORT}`)
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
})
