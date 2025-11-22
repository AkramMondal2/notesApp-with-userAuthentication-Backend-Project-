import express from "express";
import { login, logout, register } from "../controllers/userController.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { hasToken } from "../middleware/hasToken.js";
import { schemaValidation } from "../middleware/schemaValidation.js";
import { validateUserSchema } from "../validator/validateUserSchema.js";

const userRoute = express.Router();

userRoute.post("/register", schemaValidation(validateUserSchema), register);
userRoute.get("/verifyToken", verifyToken);
userRoute.post("/login", login);
userRoute.delete("/logout", hasToken, logout);

export default userRoute;
