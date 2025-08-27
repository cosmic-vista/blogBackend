import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  const getToken = req.cookies.token;
  try {
    if (!getToken) {
      return res.status(401).json({ message: "user not verified" });
    }

    const verify = jwt.verify(getToken, process.env.JWT_SECREATE);
    req.user = verify;
    next();
  } catch (error) {
    res.status(403).json({ error: error.message });
  }
};
