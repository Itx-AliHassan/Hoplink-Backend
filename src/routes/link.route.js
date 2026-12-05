import { Router } from "express";
import {
    createShortLink,
    redirectUser,
    getUserLinks,
    deleteShortLink,
    getSingleLink,
    updateShortLink
} from "../controllers/link.controller.js";

const router = Router();

router.post("/create-link", createShortLink);

router.get("/my-links", getUserLinks);
router.get("/redirect/:shortCode", redirectUser);
router.get("/link/:shortCode", getSingleLink);

router.delete("/delete-link/:shortCode", deleteShortLink);

router.put("/update-link/:shortCode", updateShortLink);

export default router;