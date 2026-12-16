import { Router } from "express";
import { upload, uploadFile } from "../controllers/files.ts";
import catchAsync from "../middleware/catchAsync.ts";

const fileRouter: Router = Router();

fileRouter.post("/", upload.single("note"), catchAsync(uploadFile));

export default fileRouter;
