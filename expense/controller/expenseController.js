// addExpense.ejs, editExpense.ejs, expenseList.ejs

const expenseModel = require("../model/ExpenseModel");
const addForm= async (req,resp) => {
    resp.render("addExpense")
}

const addExpense= async (req,resp) => {
    try {
        const{ title,category,amount,desc} =req.body
        await expenseModel.create({title,category,amount,desc})
        resp.redirect("/expenseList")
    } catch (error) {
        console.log(error);
        
    }
}

const editForm=async (req,resp) => {
    try {
        const expenseData=await expenseModel.findById(req.params.id)
        resp.render("editExpense",{expenseData})
    } catch (error) {
        console.log(error);
        
    }
}

const editExpense=async (req,resp) => {
    try {
        await expenseModel.findByIdAndUpdate(req.params.id,req.body,{new:true})
        resp.redirect("/expenseList")
    } catch (error) {
        console.log(error);
        
    }
}

//show function aahe 

const expenseList = async (req,resp) => {
    try {
        const data =await expenseModel.find()
        resp.render("expenseList",{data})
    } catch (error) {
        console.log(error);
        
    }
}

const deleteExpense= async (req,resp) => {
    try {
        await expenseModel.findByIdAndDelete(req.params.id)
        resp.redirect("/expenseList")
    } catch (error) {
        console.log(error);
        
    }
    
}
module.exports={addExpense,editExpense,expenseList,deleteExpense,addForm,editForm,}