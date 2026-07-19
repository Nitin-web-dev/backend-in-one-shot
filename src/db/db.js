const mongoose = require('mongoose');

async function connectDB(){
    try{

        await mongoose.connect('mongodb://localhost:27017/halley');

        console.log("connected to db1;")
    }catch(e){
        console.log(e);
    }

}


module.exports = connectDB;