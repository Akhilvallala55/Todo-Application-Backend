import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; //now we assigned the decoded to req.user(userInfo to req)
    next();
  } catch (error) {
    console.log(error.message);
    return res.status(401).json({ message: "invalid or expired token" });
  }
};

export default isAuth;
