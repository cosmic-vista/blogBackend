import express from "express";
import { createAccount, logout, signIn } from "../Controller/userController.js";

const router = express.Router();

router.post("/sign-in", signIn);
router.post("/createAccount", createAccount);
router.post("/log-out", logout);
export default router;
