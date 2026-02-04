import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
    Employee_ID_Number: {
        type: String,
        required: true,
        unique: true
    },
    Full_name: {
        type: String,
        required: true
    },
    Email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    Password: {
        type: String,
        required: true
    },
    Role: {
        type: String,
        default: "employee",
    },
    Status: {
        type: String,
        default: "active"
    }
}, {
    timestamps: true
});


userSchema.pre("save", async function() {
    if (!this.isModified("Password")) {
        return;
    }
    const salt = await bcrypt.genSalt(10);
    this.Password = await bcrypt.hash(this.Password, salt);
});


userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.Password);
};

const User = mongoose.model("User", userSchema);

export default User;
