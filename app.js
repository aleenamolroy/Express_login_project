import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import session from 'express-session'
import flash from 'connect-flash';
import userRoute from './routers/userRouter.js'
const app=express()
const port=3000
dotenv.config();
app.use(express.json())
app.use(session({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:false,
    cookie:{
        maxAge: 1000*60*60
    }
}))
app.use(flash())
async function  connectDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Database Connected!")
    }
    catch{
        console.log("Connection Failed")
    }
}
connectDB();
export default connectDB;
app.set('view engine','ejs')
app.set('views','./views')
app.use(express.urlencoded({extended:true}))
app.use(userRoute)
app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`)
})