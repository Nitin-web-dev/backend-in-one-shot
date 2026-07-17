const express = require('express');

const app = express();



app.get('/', (req,res) => {
    res.send("hello world");
});

app.get('/about',(req,res) => {
    res.send("about page");
});

app.get("/data", (req,res) => {
    res.json({
        type: "json",
        message: "hello worlds"
    });
})



app.listen(3000, () => {
    console.log("server is running on 3000");
})