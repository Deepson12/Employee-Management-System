import SalaryDat from "../models/SalaryData.js";
import User from "../models/User.js";

const getSalary = async (req, res)=>{
    try{
        const salary = await SalaryDat.find();
        res.status(200).json(salary);

    }catch(err){
        res.status(500).json({message: err.message});

    }
}

const createSalary = async (req, res)=>{
    try{
        const { Employee_ID_Number } = req.body;
        
        // Validate if user exists
        const userExists = await User.findOne({ Employee_ID_Number });
        if(!userExists) {
            return res.status(404).json({message: "User not found with this Employee ID"});
        }

        const salary = await SalaryDat.create(req.body);
        res.status(200).json(salary);
    }catch(err){
        res.status(500).json({message: err.message});
    }
}

// Get Salary by Employee ID
const getSalaryByEmployeeId = async (req, res) => {
    try {
        const { id } = req.params;
        const salary = await SalaryDat.findOne({ Employee_ID_Number: id });
        
        if (!salary) {
            return res.status(404).json({ message: "Salary record not found" });
        }
        
        res.status(200).json(salary);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export default {getSalary, createSalary, getSalaryByEmployeeId};
