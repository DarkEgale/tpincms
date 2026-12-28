import app from "./app.js";
import connectDB from "./config/db.js";







const startServer=async()=>{
    try {
        console.time('database connection')
        await connectDB();
        console.timeEnd('database connection')
        app.listen(5000,()=>{
            console.log("Server is running")
        })
    } catch (error) {
        console.log("Falied to start server")
        console.error(error)
    }
}
await startServer();