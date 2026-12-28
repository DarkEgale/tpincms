import { userRegistration } from "../sevices/auth.service.js";



// user registration controller

const registrationController=async(req,res)=>{
    try {
        const data=req.body;
        const user=await userRegistration(data);
        return res.status(201)
        .json({
            sucess:true,
            message:"Registration sucessfull",
            user:user
        })
    } catch (error) {
        console.log(error)
        return res.status(error.statusCode||500).
        json({
            sucess:false,
            message:error.message
        })
    }
}

export {registrationController}