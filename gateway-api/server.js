const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();


app.use((req, res, next) => {
  const apiKey = req.header("X-API-KEY");
  if (!apiKey || apiKey !== "secret123") {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
});


app.use(
  "/catalogue",
  createProxyMiddleware({
    target: "http://localhost:3001",
    changeOrigin: true,
  })
);


app.use(
  "/emprunts",
  createProxyMiddleware({
    target: "http://localhost:3002",
    changeOrigin: true,
  })
);


const PORT = 9000;
app.listen(PORT, () => {
  console.log(`🚀 API Gateway running on port ${PORT}`);
});
