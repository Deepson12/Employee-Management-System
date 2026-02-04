import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    Employee_ID_Number: {
        type: String,
        required: true,
        ref: "User"
    },
    First_Name: String,
    Middle_Name: String,
    Last_Name: String,
    Cell_Phone: String, // Phone numbers should often be strings to preserve leading zeros or formatting
    Home_Phone: String,
    Address: String, 
    City: String,
}, {
    timestamps: true
});

const ContactData = mongoose.model("Contact", contactSchema);

export default ContactData;
