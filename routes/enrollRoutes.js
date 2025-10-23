import express from "express";
import { createOrder, saveEnrollment, getAllEnrollments } from "../controllers/enrollController.js";

const router = express.Router();

router.post("/create-order", createOrder);
router.post("/save", saveEnrollment);
router.get("/all", getAllEnrollments); 

export default router;
