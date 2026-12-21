import { Router } from "express";
import {
	downloadFile,
	getFile,
	getFiles,
	upload,
	uploadFile,
} from "../controllers/files.ts";
import catchAsync from "../middleware/catchAsync.ts";

const fileRouter: Router = Router();

fileRouter.post("/", upload.single("note"), catchAsync(uploadFile));
fileRouter.get("/", catchAsync(getFiles));
fileRouter.get("/:id", catchAsync(getFile));
fileRouter.get("/:id/download", catchAsync(downloadFile));

export default fileRouter;
