import mongoose from "mongoose";

const dataSchema = new mongoose.Schema({
    name: String,
    grossSalary: Number,
    dearnessAllowance: Number
})


const salData = mongoose.model("Salary", dataSchema);

export default salData;