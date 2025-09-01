const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express();
app.use(express.json())

app.use(cors())

mongoose.connect("mongodb+srv://sobikasm_db_user:uaEMoJ618iKmcKs7@cluster0.6khdioy.mongodb.net/expenseTracker?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>console.log("Mongo db connected"))
.catch(err=>console.log(err));

const expenseSchema =  new mongoose.Schema({
    title:{type:String,required:true},
    amount:{type:Number,required:true}
})

app.post('/addExpense',addExpense)
app.get('/getAllExpense',getAllExpense)
app.delete('/deleteExpense',deleteExpense);
app.put('/updateExpense',updateExpense)
async function updateExpense(req, res) {
    try {
        const { id, title, amount } = req.body;
        const updatedExpense = await Expense.findByIdAndUpdate(
            id,
            { title, amount },
            { new: true }
        );

        if (!updatedExpense) {
            return res.status(404).json({ success: false, message: "Expense not found" });
        }

        res.json({ success: true, message: "Expense updated", expense: updatedExpense });
    } catch (err) {
        res.status(500).json({ success: false, message: "Err in updating expense", error: err.message });
    }
}

/*async function updateExpense(req,res){
    try{
        const {id,title,amount}=req.body;
        await Expense.findByIdAndUpdate(id,{title,amount},{new:true})
        res.send("Expense updated")
    }catch(err){
        res.status(500).send("Err in updating expense")
    }
}*/
async function deleteExpense(req,res) {
    try{
        const {id}=req.body
        await Expense.findByIdAndDelete(id)
        res.send("Expense delete")

    }catch(err){
        res.status(500).send({error:err.message})
    }
}
async function addExpense(req,res){
    try{
        const newExpense= new Expense(req.body)
        await newExpense.save();
        res.send("Expense added")
    }catch(err){
        res.send("Error in adding expense")
    }
}
async function getAllExpense(req,res) {
    try{
        const expenses=await Expense.find()
        console.log(expenses)
        res.send(expenses)
    }catch(err){
        res.status(500).send(err)
    }
}

const Expense = mongoose.model("Expense",expenseSchema)

app.listen(3000)