import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    Employee_ID_Number:Number,
    First_Name: String,
    Middle_Name: String,
    Last_Name: String,
    Cell_Phone: Number,
    Home_Phone: Number,
    Address: String, 
    City: String,

})

const conData = mongoose.model("Contact", contactSchema);

export default conData;