import ContactData from "../models/ContactData.js";
import User from "../models/User.js";

const getContacts = async (req, res) => {
    try {
        const contacts = await ContactData.find();
        res.status(200).json(contacts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const createContact = async (req, res) => {
    try {
        const { Employee_ID_Number } = req.body;

        // Validate if user exists
        const userExists = await User.findOne({ Employee_ID_Number });
        if (!userExists) {
            return res.status(404).json({ message: "User not found with this Employee ID" });
        }

        const contact = await ContactData.create(req.body);
        res.status(201).json(contact);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getContactByEmployeeId = async (req, res) => {
    try {
        const { id } = req.params;
        const contact = await ContactData.findOne({ Employee_ID_Number: id });

        if (!contact) {
            return res.status(404).json({ message: "Contact record not found" });
        }

        res.status(200).json(contact);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateContact = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedContact = await ContactData.findOneAndUpdate(
            { Employee_ID_Number: id },
            req.body,
            { new: true }
        );

        if (!updatedContact) {
            return res.status(404).json({ message: "Contact record not found" });
        }

        res.status(200).json(updatedContact);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export default { getContacts, createContact, getContactByEmployeeId, updateContact };
