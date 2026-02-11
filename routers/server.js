import express from "express"

import dotenv from "dotenv"
import dbConnect from "./config/db.js"
import Router from "./routers/userRouter.js"
dotenv.config()


const app = express()
app.use(express.json())


 const PORT = process.env.PORT|| 5000
 app.use("/users" , Router  )

 app.listen(PORT , ()=>{
    dbConnect()
    console.log(`server is runing at port ${PORT}`)
 })