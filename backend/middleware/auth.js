const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  // Accept the token from either "x-auth-token" (what the React app sends)
  // or a standard "Authorization: Bearer <token>" header (e.g. Postman).
  const authHeader = req.header("Authorization");
  const token =
    req.header("x-auth-token") ||
    (authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader);

  if (!token) {
    return res.status(401).json({ msg: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Token is not valid" });
  }
};
