const fs = require('fs')

function logreqres (filename){
return (req,res,next) =>{
fs.appendFile(filename,`\n ${Date.now()} ${req.ip} ${req.method} ${req.path}\n`,(err,data)=>{
   if(err){
    console.log("err :",err)
   }else{
    next()
   }
})
}
}

module.exports = {
    logreqres,
}