const mongoose = require('mongoose');
const connectDB=()=>{
    mongoose.connect("mongodb://localhost:27017/user_expense")
    .then(() => {
        console.log("Connect...");
        
    }).catch((err) => {
        console.log(err);
        
    });
}

module.exports={connectDB}