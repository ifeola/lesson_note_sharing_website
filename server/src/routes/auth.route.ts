import { Router } from "express";
import catchAsync from "../middleware/catchAsync.ts";
import login from "../controllers/auth.ts";

const authRouter: Router = Router();

authRouter.post("/", catchAsync(login));

export default authRouter;
