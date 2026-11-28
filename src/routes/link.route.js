import { Router } from "express";
import { createShortLink, redirectUser } from "../controllers/link.controller.js";

const router = Router();

router.post("/create-link", createShortLink);
router.get("/redirect/:shortCode", redirectUser);

export default router;