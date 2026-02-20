const mongoose = require("mongoose")
exports.connectDatabase = async()=>{
    //connecting to database
    //jaba samma database sanga connect hudaia wait gar
    mongoose.connect("mongodb+srv://hello:<db_password>@cluster0.lffjsxt.mongodb.net/?appName=Cluster0")
    await console.log("Database Connected Sucessfully.")

    // mongoose.connect("mongodb+srv://hello:hello@cluster0.lffjsxt.mongodb.net/?appName=Cluster0")
    // .then(()=>{
    //     console.log("database connected sucessfully.")
    // })
}
