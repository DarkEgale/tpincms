import { Schema,model } from "mongoose";


const userSchema=new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        required:true,
        unique:true
    },
    depertment:{
        type:String,
        enum:["Computer","Civil","Electrical","Mechanical"],
        required:true
    },
    semester:{
        type:String,
        enum:["1st","2nd","3rd","4th","5th","6th","7th"],
        required:true
    },
    sessions:{
        type:String,
    },
    roll:{
        type:String,
    },
    reg:{
        type:String
    },
    isActive:{
        type:String,
        enum:["active","onhold","suspand","inactive"]
    },
    studentId:{
        type:String
    },
    password:{
        type:String,
        required:true
    }
},{timestamps:true})


const User=model('User',userSchema);
export default User;