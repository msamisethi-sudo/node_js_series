const express = require('express')



const router = express.Router();



const {handleGetAllusers,getUserById , handleUpdateUser ,handleDeleteAllUser,handleCreateUser}=require("../controllers/users.js") 


// Routes

router.get("/",handleGetAllusers)

router.get('/:id',getUserById)
  
router.patch("/:id",handleUpdateUser)

router.delete("/:id",handleDeleteAllUser)
router.post("/",handleCreateUser)



module.exports = router ;
