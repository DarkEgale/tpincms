import mongoose from 'mongoose'

const uri=process.env.MONGODB;
if(!uri){
    console.error("can not find mongodb uri")
}
const connectDB=async()=>{
    try {
       await mongoose.connect(uri,{
            maxConnecting:2,
            maxPoolSize:10,
            minPoolSize:2,
            connectTimeoutMS:5000
        })
        console.log("Database connection successfull")
    } catch (error) {
        console.error("Database connection failed",error)
    }
}



export default connectDB;