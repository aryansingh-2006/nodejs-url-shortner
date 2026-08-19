import { Router } from "express";
import { createShortUrl, redirectUrl } from "../controllers/urlController";

const router = Router();

router.post("/shorten", createShortUrl);

router.get("/:shortCode", redirectUrl);

export default router;