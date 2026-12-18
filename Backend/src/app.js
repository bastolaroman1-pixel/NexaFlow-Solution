const express=require("express")

const app=express()

const userModel=require("./models/user.model")

app.use(express.json())


app.post("/login", async(req,res)=>{
    const data=req.body
     await userModel.create({
        username:data.username,
        password:data.password
    })

    res.status(201).json({
        message:"usered Login"
    })
})



module.exports=app
