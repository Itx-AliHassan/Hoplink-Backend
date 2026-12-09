import { Router } from "express";

const router = Router();

import { registerUser, getUserProfile, updateUser, deleteUser } from "../controllers/user.controller.js";

router.post("/register-user", registerUser);
router.get("/user-profile", getUserProfile);
router.put("/update-user", updateUser);
router.delete("/delete-user", deleteUser);

export default router;