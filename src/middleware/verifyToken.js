import jwt from "jsonwebtoken";
import userSchema from "../models/userSchema.js";

export const verifyToken = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer")) {
      return res.status(400).json({
        sucess: false,
        message: "Token is missing or Invalide",
      });
    } else {
      const token = authHeader.split(" ")[1];
      jwt.verify(token, process.env.SECRET_KEY, async (error, decoded) => {
        if (error) {
          if (error.message === "TokenExpireMessage") {
            return res.status(400).json({
              sucess: false,
              message: "Token is expire",
            });
          } else {
            return res.status(400).json({
              sucess: false,
              message: "Token is invalide possibaly expire",
            });
          }
        } else {
          const { id } = decoded;
          const user = await userSchema.findById(id);
          if (!user) {
            return res.status(401).json({
              sucess: false,
              message: "User is not exiest",
            });
          }
          user.token = null;
          user.isVerified = true;
          await user.save();
          return res.status(200).json({
            sucess: true,
            message: "Token verified sucessfuly",
          });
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
