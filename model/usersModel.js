import mongoose, { mongo } from "mongoose";
const UserSchema = new mongoose.Schema({
    username: {type : String , required:true},
    email:{type:String, requied:true, unique:true},
    password: {type:String, required:true},
    status: {type:String, enum:["active","inactive"],default:"active"},
    role:{type:String,enum:["user","admin"],default:"user"}
})
const user = mongoose.model('user',UserSchema)
export default user;