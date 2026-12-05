import { Router } from "express";
import { createShortLink, redirectUser, registerUser, getUserLinks } from "../controllers/link.controller.js";

const router = Router();

router.post("/create-link", createShortLink);
router.post("/register-user", registerUser);

router.get("/redirect/:shortCode", redirectUser);
router.get("/my-links", getUserLinks);

export default router;