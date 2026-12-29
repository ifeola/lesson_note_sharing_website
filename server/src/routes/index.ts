import { Router } from "express";
import fileRouter from "./file.route.ts";
import classRouter from "./class.route.ts";
import subjectRouter from "./subject.route.ts";
import authRouter from "./auth.route.ts";

const router: Router = Router();

// Auth routes
router.use("/auth/login", authRouter);

// File routes
router.use("/notes", fileRouter);

// Class routes
router.use("/classes", classRouter);

// Subject routes
router.use("/subjects", subjectRouter);

export default router;
