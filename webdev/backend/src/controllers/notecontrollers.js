const noteService = require("../services/note.service");

exports.createNote = async (req, res) => {
  const note = await noteService.createNote({
    ...req.body,
    userId: req.user.id
  });
  res.json(note);
};

exports.getNotes = async (req, res) => {
  const notes = await noteService.getNotes(req.user.id);
  res.json(notes);
};