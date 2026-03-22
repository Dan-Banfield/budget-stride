const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

app.use(express.json());

io.on("connection", (socket) => {
  console.log("📱 React Native app connected:", socket.id);
});

app.post("/feed-item", (req, res) => {
  const transactionData = req.body;

  console.log("💸 New Starling Transaction Received!");
  console.log(transactionData);

  io.emit("new-transaction", transactionData);

  res.status(200).send("Webhook received");
});

server.listen(3000, () => {
  console.log("🚀 Backend server running on port 3000");
});
