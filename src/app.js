// server ko create krna but start hota hai root folder me server.js file me 
const express = require("express");

const app = express();
app.use(express.json()) // jo data body me post man se aa rha hnn use express.json ki madad se readable bna deta hai 

const notes = [];

app.get("/notes", (req,res) => {
    res.status(200).json({
        message: "notes fetch successfully",
        notes : notes
    });
})
app.post("/notes", (req,res) => {
    console.log(req.body)
    notes.push(req.body);
    res.status(201).json({message : "note created successfully"});

});



// server.js me use krne ke liye export krdo 
module.exports = app;