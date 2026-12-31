import jwt from 'jsonwebtoken';
import AppError from './error.js';


const accesstoken=(id)=>{
    const secret=process.env.SECRET;
    const token=jwt.sign({userId:id},secret,{expiresIn:"59min"})
    if(!token){
        throw new AppError(500,"Token genaration failed")
    }
    return token;
}

export {accesstoken};