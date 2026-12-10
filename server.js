const path = require("path");
const express = require("express");
const { ExpressPeerServer } = require("peer");

const app = express();
const PORT = Number(process.env.PORT) || 10000;

app.get("/", (_req, res) => {
  res.json({ ok: true, service: "peerjs-signaling" });
});

app.get("/peerjs.min.js", (_req, res) => {
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  res.sendFile(require.resolve("peerjs/dist/peerjs.min.js"));
});

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`Listening on 0.0.0.0:${PORT}`);
});

const peerServer = ExpressPeerServer(server, {
  path: "/",
  proxied: true,
  alive_timeout: 60000,
});

peerServer.on("connection", (client) => {
  console.log("Peer connected:", client.getId());
});

peerServer.on("disconnect", (client) => {
  console.log("Peer disconnected:", client.getId());
});

app.use("/peerjs", peerServer);

