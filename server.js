import express from "express";
import dotenv from "dotenv/config";
import dbConnect from "./src/config/dbConnect.js";
import userRoute from "./src/routers/userRouters.js";
import noteRoute from "./src/routers/noteRouter.js";

const app = express();
const port = process.env.PORT;

dbConnect();
app.use(express.json());
app.use("/user", userRoute);
app.use("/note", noteRoute);

app.listen(port, () => {
  console.log(`server listen at port ${port}`);
});
