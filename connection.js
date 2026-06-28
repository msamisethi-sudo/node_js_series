const mongoose = require('mongoose')

async function mymongodbConnection(url){
    return mongoose.connect(url)
}



module.exports = {
    mymongodbConnection,
}
