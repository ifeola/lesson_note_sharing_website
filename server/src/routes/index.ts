import { Router } from "express";
import fileRouter from "./file.route.ts";
import classRouter from "./class.route.ts";
import subjectRouter from "./subject.route.ts";

const router: Router = Router();

// File routes
router.use("/notes", fileRouter);

// Class routes
router.use("/classes", classRouter);

// Subject routes
router.use("/subjects", subjectRouter);

export default router;
