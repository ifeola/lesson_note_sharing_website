import { Router } from "express";
import catchAsync from "../middleware/catchAsync.ts";
import { getSubjects } from "../controllers/subjects.ts";

const subjectRouter: Router = Router();

subjectRouter.get("/", catchAsync(getSubjects));

export default subjectRouter;
