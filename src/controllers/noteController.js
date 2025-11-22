import noteSchema from "../models/noteSchema.js";

export const addNote = async (req, res) => {
  try {
    const { title, description } = req.body;
    const exiest = await noteSchema.findOne({
      title: title,
      userId: req.userId,
    });
    if (exiest) {
      return res.status(400).json({
        sucess: false,
        message: "Note title already exiest",
      });
    }
    const note = await noteSchema.create({
      title,
      description,
      userId: req.userId,
    });
    if (note) {
      return res.status(201).json({
        sucess: true,
        message: "Note created",
        data: note,
      });
    } else {
      return res.status(500).json({
        sucess: false,
        message: "Note not created",
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      sucess: false,
      message: error.message || "Fail to add Notes",
    });
  }
};

export const getNotes = async (req, res) => {
  try {
    const allNotes = await noteSchema.find({ userId: req.userId });
    if (!allNotes) {
      return res.status(404).json({
        sucess: false,
        message: "No notes found",
      });
    } else {
      return res.status(200).json({
        sucess: false,
        message: "Notes fetched sucessfuly",
        data: allNotes,
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      sucess: false,
      message: error.message || "Failed to fetched notes",
    });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const deletedNote = await noteSchema.findByIdAndDelete({
      _id: noteId,
      userId: req.userId,
    });
    if (deletedNote) {
      return res.status(200).json({
        sucess: true,
        message: "Note deleted sucessfully",
        data: deletedNote,
      });
    } else {
      return res.status(500).json({
        sucess: false,
        message: "Note not deleted",
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      sucess: false,
      message: error.message || "Problem to delete note",
    });
  }
};

export const updateNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const { title, description } = req.body;
    const exiestNote = await noteSchema.findOne({
      _id: noteId,
      userId: req.userId,
    });
    if (!exiestNote) {
      return res.status(400).json({
        sucess: false,
        message: "Note not exiest",
      });
    }
    const exiestTitle = await noteSchema.findOne({
      title: title,
      userId: req.userId,
    });
    if (exiestTitle) {
      return res.status(400).json({
        sucess: false,
        message: "Note title already exiest",
      });
    }
    exiestNote.title = title;
    exiestNote.description = description;
    exiestNote.updatedAt = Date.now();
    await exiestNote.save();
    return res.status(200).json({
      sucess: true,
      message: "Note updated sucessfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      sucess: false,
      message: error.message || "Problem to update",
    });
  }
};
