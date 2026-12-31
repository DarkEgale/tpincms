import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';


// routes import
import authRoute from './routes/auth.route.js';


dotenv.config();
const app=express();
app.use(cors({
    origin:"http://localhost:5173",
    method:["GET","POST","DELETE","PUT","PATCH","OPTIONS"]
}))
app.use(express.json())
app.use(cookieParser())


app.get('/',(req,res)=>{
    try {
        res.send("server is running")
    } catch (error) {
        throw error("Something is went wrong");
    }
})

// rutes middleware

app.use('/api/auth/v1',authRoute)
;


export default app;







