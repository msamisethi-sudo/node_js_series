const User = require("../models/user")
const mongoose = require("mongoose")
// get all userss
const  handleGetAllusers = async (req,res) =>{
const allusers = await User.find({}).lean()

return res.json(allusers)
} 

//  get user by id 

const getUserById = async (req,res) =>{
 const getAllUsersById =  await User.findById(req.params.id)
 if(!getAllUsersById){
    res.status(404).send(" user not found in data  or server")
 }
 else{
    res.json(getAllUsersById)
 }
   
}

// update users

async function handleUpdateUser (req,res){
    
const patchss = await User.findByIdAndUpdate(req.params.id,{second_name:"munawar hussain"})
 
return res.json(patchss)
}

// delete users
async function handleDeleteAllUser (req,res) {
    const deleteUser = await User.findByIdAndDelete(req.params.id)
}

//  create user 
async function handleCreateUser ( req,res) {

    const body = req.body;

if(  !body.first_name || !body.second_name || !body.email || !body.job_title || !body.gender){
    res.status(404).json({"msg": "all fields are required"})
}
    const createUser = await User.create(
        {
        
    first_name : body.first_name,
    second_name : body.second_name,
    email : body.email,
    job_title : body.job_title,
    gender : body.gender
        })

console.log(createUser)
 return res.status(200).json({msg : "sucessfly user created!!"})
        
    
}

module.exports = {
    handleGetAllusers,
    getUserById,
    handleUpdateUser,
    handleDeleteAllUser,
    handleCreateUser
}