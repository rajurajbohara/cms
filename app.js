const app = require("express")();
const { connectDatabase } = require("./database/database");

//database connection function
connectDatabase()

// connecting to database
// mongoose.connect("mongodb+srv://hello:hello@cluster0.lffjsxt.mongodb.net/?appName=Cluster0")
// .then(()=>{
//     console.log("Database connected sucessfully.")
// })

// get api -> /
app.get("/",(req,res)=>{
    res.json({
        status: 200,
        message: "sucess"
    })
})





app.listen(2000,()=>{
    console.log("nodejs has started at port 2000")
})
