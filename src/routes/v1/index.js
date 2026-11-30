import express from "express";

import { authenticateService } from "../../middlewares/auth.js";
import { vulnLimiter, remediationLimiter } from "../../utils/rate-limiter.js";

import vulnerabilities from "./vulnerability.routes.js";
import remediations from "./remediation.routes.js";

const router = express.Router();

// Public routes (no authentication required) can be mounted above authenticateService()

router.use(authenticateService());

router.use("/vulnerabilities", vulnLimiter, vulnerabilities);
router.use("/remediations", remediationLimiter, remediations);

export default router;
