const express=require("express");
const app=express();
const PORT=3000;
app.use(express.json());
const mongoose=require("mongoose");
mongoose.connect("mongodb+srv://Muhammad_Sheharyar:WBeBQDGxjhAoX0OW@cluster0.gqwbzi9.mongodb.net/?appName=Cluster0",{
}).then(()=>{
    console.log("Data Base is connected");
})
.catch((err)=>{
    console.log("Data Base is not connected",err)
})

const router = require("./router/route");

app.use("/api",router)


app.listen(PORT,()=>{
    console.log("Server is Running")
})