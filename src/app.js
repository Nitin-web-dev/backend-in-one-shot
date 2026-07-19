// server ko create krna but start hota hai root folder me server.js file me 
const express = require("express");

const app = express();
app.use(express.json()) // jo data body me post man se aa rha hnn use express.json ki madad se readable bna deta hai 

const notes = [];


// get notes api
app.get("/notes", (req,res) => {
    res.status(200).json({
        message: "notes fetch successfully",
        notes : notes
    });
})


// create notes api
app.post("/notes", (req,res) => {
    // console.log(req.body)
    notes.push(req.body);
    res.status(201).json({message : "note created successfully"});

});

// patch jab data already exist hai or usi me kuch chis change krni ho 
app.patch("/notes/:id", (req,res) => {
    const index = req.params.id;
    const description = req.body.description;

    notes[index].description = description;
    res.status(201).json({
        message : "updated successfully"
    })
})
// delete notes api /notes/:index
app.delete("/notes/:id", (req,res) => {
    const index = req.params.id
    delete notes[index];

    res.status(200).json({
        message: "note delete successfully"
    })
})


// server.js me use krne ke liye export krdo 
module.exports = app;