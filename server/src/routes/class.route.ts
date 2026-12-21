import { Router } from "express";
import catchAsync from "../middleware/catchAsync.ts";
import { getClasses } from "../controllers/classes.ts";

const classRouter: Router = Router();

classRouter.get("/", catchAsync(getClasses));

export default classRouter;
