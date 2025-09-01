import user from "../model/usersModel.js";
import hashpassword from "../utils/auth.js";
import bcrypt from 'bcrypt'
export async function Register(req,res) {
    try{
        const {username,email,password} = req.body
        const hashedpassword = await hashpassword(password)
        const newUser = new user({username,email,password:hashedpassword})
        await newUser.save()
        res.render('register',{message:'Registration Successful'})
    }
    catch(err){
        console.log(err)
        res.render('register',{message:'Registration Failed'})
    }
}
export async function login(req,res){
        const {username,password} = req.body
    try{
        const User = await user.findOne({username})
        if(!User){
            res.sendStatus(401)
        }
        if(user.status === 'inactive'){
            return res.render('login',{message:"your account is disabled please contact the admin!"})
        }
        const isMatch= await bcrypt.compare(password,User.password)
        if(isMatch){
            req.session.userId=User._id
            if(User.role==='admin'){
                res.redirect('/users')
            }else{
            res.redirect('/dashboard')

            }
        }else{
            res.render('login',{message:'invalid password'})
        }
    }
    catch(err){
        console.log(err)
    }
}
export async function isAuthenticated(req,res,next) {
    if(req.session.userId){
                console.log('Session userId:', req.session.userId);

        next()
    }
    else{
        res.redirect('/login')
    }
}
