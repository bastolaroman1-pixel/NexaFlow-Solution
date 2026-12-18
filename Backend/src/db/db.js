const mongoose=require("mongoose")

async function connectDB(){
    await mongoose.connect("mongodb+srv://admin:ZZmJTDlxpb62hSgQ@cluster0.5adq2eq.mongodb.net/roseyy")



    console.log("NexaFlow Solution is Connected to Server")
}



module.exports=connectDB