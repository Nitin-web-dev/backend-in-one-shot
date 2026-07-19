const express = require('express');
const noteModel = require("./models/note.model.js");

const app = express();
app.use(express.json());

// api 
// POST /notes => Create a note
// GET  /notes => get all notes
// DELETE /notes/:id => delete a note
// PATCH  /notes/:id => update a note



module.exports = app;
  