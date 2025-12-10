import {getAllNotes, getNoteById, createNote, deleteNote, updateNote} from "../services/notesServices.js"
import { StatusCodes } from "http-status-codes";

export const getAll = (req, res) => {
  try {
    const response = getAllNotes();
    return res.status(StatusCodes.OK).json({
      success: true,
      data: response,
    });
  } catch (error) {
    console.log("Notes Controller Error (getAll):", error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Failed to get all notes",
    });
  }
};

export const getOne = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const response = getNoteById(id);

    if (!response) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "Note not found",
      });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      data: response,
    });

  } catch (error) {
    console.log("Notes Controller Error (getOne):", error);

    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Failed to get note",
    });
  }
};

export const create = (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Title & content are required",
      });
    }

    const response = createNote({ title, content });

    return res.status(StatusCodes.CREATED).json({
      success: true,
      data: response,
    });

  } catch (error) {
    console.log("Notes Controller Error (create):", error);

    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Failed to create note",
    });
  }
};

export const update = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const response = updateNote(id, req.body);

    if (!response) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "Note not found",
      });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      data: response,
    });
  } catch (error) {

    console.log("Notes Controller Error (update):", error);

    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Failed to update note",
    });
  }
};

export const remove = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const response = deleteNote(id);

    if (!response) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "Note not found",
      });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Note deleted successfully",
    });

  } catch (error) {
    console.log("Notes Controller Error (remove):", error);
    
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Failed to delete note",
    });
  }
};
