const mongoose=require("mongoose");
const connectDB=async()=>{
    try{
         await mongoose.connect("mongodb://127.0.0.1:27017/hospitalmangement")
        console.log("mongooDB connected sucessfully")

    }
    catch(err){
        console.log("error");
    }
};
module.exports=connectDB;
