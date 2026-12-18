const mongoose=require("mongoose")

async function connectDB(){
    await mongoose.connect("")



    console.log("NexaFlow Solution is Connected to Server")
}



module.exports=connectDB