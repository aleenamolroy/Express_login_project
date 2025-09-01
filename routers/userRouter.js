import { Router } from "express";
import { login, Register,isAuthenticated } from "../controllers/userController.js";
import User from "../model/usersModel.js";
import { isAdmin } from "../controllers/adminController.js";
const route = Router()
route.get('/',(req,res)=>{
    res.render('register',{message:null})

})
route.post('/register',Register)
route.get('/login',(req,res)=>{
    res.render('login',{message:null})

})
route.post('/login',login)
route.get('/dashboard',isAuthenticated,async (req,res)=>{
    try{
        const user= await User.findById(req.session.userId)
    if(!user){
        return res.redirect('/login')
    }
    res.render('dashboard',{username:user.username,email:user.email})
    }catch(err){
        res.sendStatus(500)
    }
    
    })
route.get('/users',isAuthenticated,isAdmin, async(req,res)=>{
    const users=await User.find()
    res.render('users',{users});
})
route.post('/users/:id/disable',isAuthenticated,isAdmin,async(req,res)=>{
    try{
        const user= await User.findOneAndUpdate({_id:req.params.id},{status:'inactive'},{new:true})
    if(!user){
        res.sendStatus(404)
    }
    res.redirect('/users')
    }
    catch(err){
        console.log(err)
        res.sendStatus(500)
    }
})
route.post('/users/:id/enable',isAuthenticated,isAdmin,async(req,res)=>{
    try{
        const user=await User.findOneAndUpdate({_id:req.params.id},{status:'active'},{new:true})
        if(!user) return res.sendStatus(404)
        res.redirect('/users')
    }
    catch(err){
        console.log(err)
        res.sendStatus(500)
    }
})
export default route;