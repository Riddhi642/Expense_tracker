const express = require('express');
const session = require('express-session');
const {connectDB} = require('./db');
const erouter = require('./router/expenseRoute');

connectDB()

const methodOverride = require('method-override');
const router = require('./router/userRoute');

const app= express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(session({
    secret:"xyz123",
    resave:false,
    saveUninitialized:false

}))
app.use(methodOverride("_method"))
app.set("view engine","ejs")
app.use("/",erouter)
app.use("/",router)
app.listen(4000,()=>{
    console.log("Running....");
    
})

