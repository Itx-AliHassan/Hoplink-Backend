import { Router } from "express";
import { createShortLink, redirectUser,  getUserLinks } from "../controllers/link.controller.js";

const router = Router();

router.post("/create-link", createShortLink);

router.get("/redirect/:shortCode", redirectUser);
router.get("/my-links", getUserLinks);

export default router;