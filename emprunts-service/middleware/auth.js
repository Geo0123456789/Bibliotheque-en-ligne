function checkApiKey(req, res, next) {
  const apiKey = req.header("X-API-KEY");
  if (!apiKey || apiKey !== "secret123") {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

module.exports = checkApiKey;
