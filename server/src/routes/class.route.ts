import { Router } from "express";
import catchAsync from "../middleware/catchAsync.ts";
import { getClass, getClasses, getClassNotes } from "../controllers/classes.ts";

const classRouter: Router = Router();

classRouter.get("/", catchAsync(getClasses));
classRouter.get("/:id", catchAsync(getClass));
classRouter.get("/:id/notes", catchAsync(getClassNotes));

export default classRouter;
