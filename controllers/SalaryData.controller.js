import SalaryDat from "../models/SalaryData.js";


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
        const salary = await SalaryDat.create(req.body);
        res.status(200).json(salary);
    }catch(err){
        res.status(500).json({message: err.message});
    }
}


export default {getSalary, createSalary};