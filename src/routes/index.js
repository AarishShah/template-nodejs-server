import express from "express";
import v1Routes from "./v1/index.js";

export const router = express.Router();

router.use("/v1", v1Routes);
