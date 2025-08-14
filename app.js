const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv/config")

const SportsRoute = require("./route/sportsRoute")


const app = express()
app.use(express.json())
app.use(cors())

app.use("/api/sports",SportsRoute)

app.listen(process.env.PORT || 5000)

app.get("/",(req,res)=>{
    res.send("home")
})

async function db() {
    try {
        const res = await mongoose.connect(process.env.DB)
        console.log(res.STATES.connected);
        
    } catch (error) {
        console.log(error.message);
        
    }
}

db()