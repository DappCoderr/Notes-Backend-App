import db from "../config/dbConfig.js"

export const getAllNotes = () => db.notes;

export const getNoteById = (id) => db.notes.find(n => n.id === id);

export const createNote = async({ title, content }) => {
  const newNote = {
    id: db.nextId++,
    title,
    content,
    createdAt: new Date()
  };
  await db.notes.push(newNote);
  return newNote;
};

export const updateNote = (id, data) => {
  const index = db.notes.findIndex(n => n.id === id);
  if (index === -1) return null;

  db.notes[index] = {
    ...db.notes[index],
    ...data,
    updatedAt: new Date()
  };

  return db.notes[index];
};

export const deleteNote = (id) => {
  const index = db.notes.findIndex(n => n.id === id);
  if (index === -1) return null;

  return db.notes.splice(index, 1)[0];
};
