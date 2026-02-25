const http = require("http");
const { json } = require("stream/consumers");

let users = [
  { id: 1, name: "madhan" },
  { id: 2, name: "ravi" },
];

const server = http.createServer((req, res) => {
  const { method, url } = req;

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS",
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  res.setHeader("Content-Type", "application/json");

  if (method === "GET" && url === "/api/users") {
    res.writeHead(200);
    res.end(JSON.stringify(users));
  } else if (method === "GET" && url.startsWith("/api/users/")) {
    const id = Number(url.split("/")[3]);
    const user = users.find((u) => u.id === id);

    if (user) {
      res.writeHead(200);
      res.end(JSON.stringify(user));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ message: "User not found" }));
    }
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ message: "Route not found" }));
  }
});

server.listen(6500, () => {
  console.log("server is running...");
});
