import bcrypt from 'bcrypt'
const saltRound = 10
async function hashpassword (plainpassword){
    try{
        const hashedpassword=await bcrypt.hash(plainpassword,saltRound)
        return hashedpassword
    }
    catch(err){
        console.error(err)
        throw err
    }
}
export default hashpassword;