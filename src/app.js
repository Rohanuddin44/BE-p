import express from "express"
import auth from "./routes/auth.js"
 export const app=express()

//  middleware
 app.use(express.json())
 app.use("/api/auth", auth)