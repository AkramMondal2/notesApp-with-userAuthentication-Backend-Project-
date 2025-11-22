import jwt from "jsonwebtoken";
import userSchema from "../models/userSchema.js";
import sessionSchema from "../models/sessionSchema.js";

export const hasToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer")) {
      return res.status(400).json({
        sucess: false,
        message: "AccessToken missing or Invalide",
      });
    } else {
      const token = authHeader.split(" ")[1];
      jwt.verify(token, process.env.SECRET_KEY, async (error, decoded) => {
        if (error) {
          if (error.message === "TokenExpireError") {
            return res.status(400).json({
              sucess: false,
              message: "AcessToken is expire",
            });
          } else {
            return res.status(400).json({
              sucess: false,
              message: "AcessToken is invalide possibaly expire",
            });
          }
        }
        const { id } = decoded;
        const user = await userSchema.findById(id);
        if (!user) {
          return res.status(401).json({
            sucess: false,
            message: "User not exiest",
          });
        }
        const checkSession = await sessionSchema.findOne({ userId: id });
        if (!checkSession) {
          return res.status(401).json({
            sucess: false,
            message: "User is logedOut, First logIn... ",
          });
        } else {
          req.userId = id;
          next();
        }
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      sucess: false,
      message: error.message,
    });
  }
};
