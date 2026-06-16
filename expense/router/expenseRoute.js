const express = require('express');
const { addExpense, addForm, expenseList, deleteExpense, editForm, editExpense } = require('../controller/expenseController');

const erouter=express.Router()

erouter.get("/addExpense",addForm)
erouter.post("/addExpense",addExpense)
erouter.get("/expenseList",expenseList)
erouter.delete("/deleteExpense/:id",deleteExpense)
erouter.get("/editExpense/:id",editForm)
erouter.patch("/editExpense/:id",editExpense)
module.exports=erouter
