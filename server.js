// Gross salary (GS)  
// Dearness Allowance (DA)
// House Rent Allowance (HRA)
// Special Allowance (SA)
// Leave Travel Allowance (LTA)
// Bonus (BONUS)  %
// Government Tax (GT)  %
// Employee Provident Fund (EPF)  %
// Social Security Fund (SSF)  %
// Medical Insurance (MI)
// Loyalty Bonus (LB)   %
// Advance Salary







// Bonus Amount (BA) =  GS * BONUS %
// Loyalty Bonus (LA) = GS* LB%

// TOTAL_Earnings = 

// GT_Amount =
// EPF_Amount =
// SSF_ Amount =


// TOTAL_Deductions = 


// NET_Salary = TOTAL_Earnings - TOTAL_Deductions









// Leave Penalty
// Overtime


import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from 'cors'
import SalaryRoutes from "./routes/SalaryData.route.js"

const app = express();


dotenv.config({path: ".env"});



app.use(cors());
app.use(express.json());

app.use("/api/salary", SalaryRoutes);



app.get("/", (req, res)=>{
    res.send("Backend Connection");
})




const connection = async ()=>{
    await connectDB();
    const PORT = process.env.PORT;
    app.listen(PORT, ()=>{console.log(`Server is running on port  ${PORT}`)});
}

connection();