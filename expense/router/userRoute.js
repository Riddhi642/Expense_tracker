const express = require('express');
const { register, login, dashboard, logout } = require('../controller/userController');

const router=express.Router()

router.get("/", (req,resp)=>{
    resp.render("register")
})
router.get("/login",(req,resp)=>{
    resp.render("login")
})

router.post("/register",register)
router.post("/login",login)

router.get("/dashboard",dashboard)
router.get("/logout",logout)

module.exports=router