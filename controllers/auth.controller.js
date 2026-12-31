import { accesstoken } from "../helpers/accessToken.js";
import { refreshtoken } from "../helpers/refreshToken.js";
import { userLogin, userRegistration } from "../sevices/auth.service.js";



// user registration controller

const registrationController=async(req,res)=>{
    try {
        const data=req.body;
        const user=await userRegistration(data);
        res.cookie("accesstoken",accesstoken(user.id),{
            httpOnly:true,
            sameSite:"lax",
            secure:false,
            maxAge:59*60*1000
        })
        res.cookie("refreshtoken",refreshtoken(user.id),{
            httpOnly:true,
            sameSite:"lax",
            secure:false,
            maxAge:30*24*60*60*1000
        })
        return res.status(201)
        .json({
            sucess:true,
            message:"Registration sucessfull",
            user:user
        })
    } catch (error) {
        return res.status(error.statusCode||500).
        json({
            sucess:false,
            message:error.message
        })
    }
}

const loginController=async(req,res)=>{
    try {
        const {email,password}=req.body;
        const data={email,password};
        const user=await userLogin(data);
        res.cookie("accesstoken",accesstoken(user.id),{
            httpOnly:true,
            sameSite:"lax",
            secure:false,
            maxAge:59*60*1000
        })
        res.cookie("refreshtoken",refreshtoken(user.id),{
            httpOnly:true,
            sameSite:"lax",
            secure:false,
            maxAge:30*24*60*60*1000
        })
        return res.status(200)
        .json({
            sucess:true,
            message:"Login sucessfull",
            user:user
        })
    } catch (error) {
        return res.status(error.statusCode||500).
        json({
            sucess:false,
            message:error.message
        })
    }
}

export {registrationController,loginController}


