import express from "express";

import SalaryController from "../controllers/SalaryData.controller.js"


const router = express.Router();

router.get("/", SalaryController.getSalary);

router.post("/", SalaryController.createSalary);



export default router;
