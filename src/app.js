const express = require("express");
const noteModel = require("./models/note.model.js");

const app = express();
app.use(express.json());

// api
// POST /notes => Create a note
// GET  /notes => get all notes
// DELETE /notes/:id => delete a note
// PATCH  /notes/:id => update a note
/*
    create({title: data.title, description: data.description})  for creating or adding data in database
    find => [{},{}] or [] =>for searching all list
    findOne => {} or null => for searching one specific
    findOneAndDelete(_id: id)  =>for deleting one data by id
    findOneAndUpdate({base of find ex ( _id : id)},{what to update(description : description)})=>  takes two arguments first base of find where to find the condition and second argument is what to change
*/

app.post("/notes", async (req, res) => {
  const data = req.body;
  await noteModel.create({
    title: data.title,
    description: data.description,
  });

  res.status(201).json({
    message: "note created"
  })
});

app.get("/notes", async (req, res) => {
    const data = await noteModel.find(); // return [] of object we can also use find({title: "test_titles"}) for getting condition result it will return all list that matches
    /* const data = await noteModel.findOne({  // return one object only if not exist return null
        title: "test _title3"
        })*/
    res.status(200).json({
        message: "fetch successfully",
        notes: data 
    }) 

})

app.delete("/notes/:id", async (req,res) => {
    const id = req.params.id;
    await noteModel.findOneAndDelete({
        _id: id
    })

    res.status(200).json({
        message: "delete successfully"
    })
})

app.patch("/notes/:id", async (req,res) => {
    const id = req.params.id;
    const description = req.body.description;
    await noteModel.findOneAndUpdate({
        _id:id
    },{
        description : description
    })
    res.status(200).json({
        message: "note updated successfully"
    })
})


module.exports = app;
