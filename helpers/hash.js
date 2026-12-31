import bcrypt from "bcryptjs";
import AppError from "./error.js";

const hash=async(password)=>{
    const salt=await bcrypt.genSalt(10);
    const hashpass=await bcrypt.hash(password,salt)
    if(!hashpass){
        throw new AppError(500,"Password hashing failed")
    }
    return hashpass;
}
const compareHash=async(password,hashpassword)=>{
    const compare=await bcrypt.compare(password,hashpassword)
    if(!compare){
        throw new AppError (401,"Invalid Email or Password")
    }
}
export {hash,compareHash}
