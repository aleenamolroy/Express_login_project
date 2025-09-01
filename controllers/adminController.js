import User from "../model/usersModel.js";
export async function isAdmin(req,res,next){
    if(!req.session.userId){
        return res.redirect('/login');
    }
    try{
        const user=await User.findById(req.session.userId)
        if(user && user.role === "admin"){
            next()
        }
        else{
            res.status(403).send("Access Denied- Admin Only")
        }
    }
    catch(err){
        console.error(err)
        res.send(500)
    }
}