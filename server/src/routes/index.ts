import { Router } from "express";
import fileRouter from "./file.route.ts";

const router: Router = Router();

router.use("/notes", fileRouter);

export default router;
