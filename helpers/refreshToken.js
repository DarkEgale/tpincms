import jwt from 'jsonwebtoken';
import AppError from './error.js';


const refreshtoken=(id)=>{
    const secret=process.env.REFRESH_SECRET;
    const token=jwt.sign({userId:id},secret,{expiresIn:"30days"})
    if(!token){
        throw new AppError(500,"Token genaration failed")
    }
    return token;
}

export {refreshtoken};