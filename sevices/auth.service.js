import AppError from '../helpers/error.js';
import { compareHash, hash } from '../helpers/hash.js';
import User from '../models/user.models.js';





// user registration

const userRegistration=async(data)=>{
    if(!data){
            throw new AppError(400,"Please fill all required filds")
        }
        if(!data.name){
            throw new AppError(400,"Name is required")
        }
        if(!data.email){
            throw new AppError(400,"Email is required")
        }
        if(!data.phone){
            throw new AppError(400,"Phone is required")
        }
        if(!data.depertment){
            throw new AppError(400,"Depertment is required")
        }
        if(!data.semester){
            throw new AppError(400,"Semester is required")
        }
        if(!data.password){
            throw new AppError(400,"Password is required")
        }
        const {password,...reset}=data;
        const userData={
            ...reset,
            password:await hash(data.password)
        }
        const user=await User.create(userData);
        if(!user){
            throw new AppError(500,"Registration failed, please try agin")
        }
        return user;
}

//  user login 

const userLogin=async(data)=>{
    if(!data){
        throw new AppError(400,"Please fill all required filds")
    }
    if(!data.email){
        throw new AppError(400,"Email is required")
    }
    if(!data.password){
        throw new AppError(400,"Password is required")
    }
    const user=await User.findOne({email:data.email})
    if(!user){
        throw new AppError(401,"Invalid Email or Password")
    }
    const isMatch=await compareHash(data.password,user.password)
    const {password,...userData}=user.toObject();
    return userData;
}
export{userRegistration,userLogin}