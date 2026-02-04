import User from "../models/User.js";
import jwt from "jsonwebtoken";

// Generate JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || "default_secret_key", {
        expiresIn: "30d",
    });
};


const signup = async (req, res) => {
    try {
        const { Employee_ID_Number, Full_name, Email, Password, Role, Status } = req.body;

        
        const userExists = await User.findOne({ Email });

        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        
        const user = await User.create({
            Employee_ID_Number,
            Full_name,
            Email,
            Password,
            Role,
            Status
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                Full_name: user.Full_name,
                Email: user.Email,
                Role: user.Role,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: "Invalid user data" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const login = async (req, res) => {
    try {
        const { Email, Password } = req.body;

        
        const user = await User.findOne({ Email });

        
        if (user && (await user.matchPassword(Password))) {
            res.json({
                _id: user._id,
                Full_name: user.Full_name,
                Email: user.Email,
                Role: user.Role,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export default { signup, login };
