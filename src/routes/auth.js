import express from "express"
import { signup } from "../controller/authcontroller.js"

const auth =express.Router()
 auth.post("/signup",signup)

 export default auth