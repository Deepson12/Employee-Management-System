import mongoose from "mongoose";

const salarySchema = new mongoose.Schema({
    Employee_ID_Number: {
        type: String,
        required: true,
        ref: "User"
    },
    
    // Monthly Details
    Monthly_Salary: { type: Number, default: 0 },
    Monthly_Taxes: { type: Number, default: 0 },
    Monthly_Deductions: { type: Number, default: 0 },
    Monthly_Insurances: { type: Number, default: 0 },
    Monthly_From_Date: Date,
    Monthly_To_Date: Date,

    // Weekly Details
    Weekly_Salary: { type: Number, default: 0 },
    Weekly_Taxes: { type: Number, default: 0 },
    Weekly_Deductions: { type: Number, default: 0 },
    Weekly_Insurances: { type: Number, default: 0 },
    Weekly_From_Date: Date,
    Weekly_To_Date: Date
}, {
    timestamps: true
});

const SalaryData = mongoose.model("Salary", salarySchema);

export default SalaryData;
