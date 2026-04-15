import { user } from "../model/user.js"

export const signup = async(req,res)=>{
    try {
        const Newuser =new user(req.body)
        const savedb=await Newuser.save()
        res.json({
            status:true,
            message:"user signup successfully",
            data:savedb
        })
    } catch (error) {
        
        res.json({
            status:false,
            message:error.message
        })
    }
}