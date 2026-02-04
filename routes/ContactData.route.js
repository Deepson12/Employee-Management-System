import express from "express";
import ContactController from "../controllers/ContactData.controller.js";

const router = express.Router();

router.get("/", ContactController.getContacts);
router.post("/", ContactController.createContact);
router.get("/:id", ContactController.getContactByEmployeeId);
router.put("/:id", ContactController.updateContact);

export default router;
