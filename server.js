import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from 'cors'
import SalaryRoutes from "./routes/SalaryData.route.js"
import UserRoutes from "./routes/User.route.js"
import ContactRoutes from "./routes/ContactData.route.js"

const app = express();

dotenv.config({path: ".env"});

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/salary", SalaryRoutes);
app.use("/api/users", UserRoutes);
app.use("/api/contacts", ContactRoutes);

app.get("/", (req, res)=>{
    res.send("Backend Connection Successful");
})

const connection = async ()=>{
    await connectDB();
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, ()=>{console.log(`Server is running on port ${PORT}`)});
}

connection();
