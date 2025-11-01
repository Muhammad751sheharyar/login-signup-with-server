
const mongoose  = require("mongoose");


const signupSchema=new mongoose.Schema({
    Fname:{
        type:String,
        required:true
    },
    Lname:{
        type:String,
        required:true
    },
    Email:{
        type:String,
        required:true
    },
    Password:{
        type:String,
        required:true
    }
})
// const User = mongoose.model('userinfo',signupSchema);

const user = mongoose.model('users',signupSchema);
module.exports= {user};