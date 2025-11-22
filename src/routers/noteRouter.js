import express from "express";
import {
  addNote,
  deleteNote,
  getNotes,
  updateNote,
} from "../controllers/noteController.js";
import { hasToken } from "../middleware/hasToken.js";
import { schemaValidation } from "../middleware/schemaValidation.js";
import { validateNoteSchema } from "../validator/validateNoteSchema.js";

const noteRoute = express.Router();

noteRoute.post(
  "/addNote",
  hasToken,
  schemaValidation(validateNoteSchema),
  addNote
);
noteRoute.get("/getNotes", hasToken, getNotes);
noteRoute.delete("/deleteNote/:id", hasToken, deleteNote);
noteRoute.put("/updateNote/:id", hasToken, updateNote);

export default noteRoute;
