const express = require('express')
const app = express()
const PORT = 8000

const fs = require("fs")
const {logreqres} = require("./middleware/midlleware.js")
const userRouter = require('./routes/userRoutes.js')

const {mymongodbConnection} = require('./connection.js')



mymongodbConnection("mongodb://127.0.0.1:27017/youtube-app-3").then(()=>{
    console.log("mongo_db connected !!")
}).catch((err)=>{
    console.log("err in connection ",err)
})




// middleware 1
app.use(express.urlencoded({extended:false}))

app.use(logreqres("log.txt"))





app.use('/api/user',userRouter)

app.listen(PORT,()=>{
    console.log(`server started at ${PORT}`)
})