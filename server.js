// server ko start krna
// require kru app.js ko
const app = require("./src/app.js");



// start server  
// port and callback function when server will start this callback function will trigger 
app.listen(3000, () => {
    console.log("server is running on 3000");
})