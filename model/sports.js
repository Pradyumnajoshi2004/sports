const mongoose = require("mongoose")

const SportsSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    team:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    }

})

module.exports = mongoose.model("Sports",SportsSchema)
