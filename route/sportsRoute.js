const {getSportsById,getSports,postSports,updateSports,deleteSports} = require("../controller/sportsController")
const route = require("express").Router()

route.get("/",getSports)

route.get("/:id",getSportsById)

route.post("/",postSports)

route.put("/:id",updateSports)

route.delete("/:id",deleteSports)

module.exports = route


