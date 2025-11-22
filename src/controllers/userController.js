import userSchema from "../models/userSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sessionSchema from "../models/sessionSchema.js";

export const register = async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    const exiesting = await userSchema.findOne({ email: email });
    if (exiesting) {
      return res.status(400).json({
        sucess: false,
        message: "User already exiest",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userSchema.create({
      userName,
      email,
      password: hashedPassword,
    });
    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.SECRET_KEY,
      {
        expiresIn: "5m",
      }
    );
    user.token = token;
    await user.save();
    user.password = undefined;
    return res.status(201).json({
      sucess: true,
      message: "User created sucessfuly",
      data: user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      sucess: false,
      message: error.message || "Error in register user",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userSchema.findOne({ email: email });
    if (!user) {
      return res.status(401).json({
        sucess: false,
        message: "Invalide user",
      });
    }
    const checkPassword = await bcrypt.compare(password, user.password);
    if (!checkPassword) {
      return res.status(401).json({
        sucess: false,
        message: "Invalide password",
      });
    }
    if (checkPassword && user.isVerified === true) {
      await sessionSchema.findOneAndDelete({ userId: user._id });
      await sessionSchema.create({ userId: user._id });
      const accessToken = jwt.sign(
        {
          id: user._id,
        },
        process.env.SECRET_KEY,
        {
          expiresIn: "10days",
        }
      );
      const refreshToken = jwt.sign(
        {
          id: user._id,
        },
        process.env.SECRET_KEY,
        {
          expiresIn: "30days",
        }
      );
      user.isLogedin = true;
      await user.save();
      user.password = undefined;
      return res.status(200).json({
        sucess: true,
        message: "User logedIn sucessfuly",
        accessToken: accessToken,
        refreshToken: refreshToken,
        data: user,
      });
    } else {
      return res.status(401).json({
        sucess: false,
        message: "Verify your token first .......",
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      sucess: false,
      message: error.message || "Error in login",
    });
  }
};

export const logout = async (req, res) => {
  try {
    const exiest = await sessionSchema.findOne({ userId: req.userId });
    if (!exiest) {
      return res.status(400).json({
        sucess: false,
        message: "User has no session (already logout)",
      });
    } else {
      await sessionSchema.findOneAndDelete({ userId: req.userId });
      await userSchema.findByIdAndUpdate(req.userId, { isLogedin: false });
      return res.status(200).json({
        sucess: true,
        message: "Session ended sucessfuly(logout)",
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      sucess: false,
      message: error.message || "Error in logout",
    });
  }
};
