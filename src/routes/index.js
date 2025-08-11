import { Router } from "express";
import SalesForceOrg from '../controllers/index'


/**
 * Contains all API routes for the application.
 */

const router = Router();

router.get("/call", SalesForceOrg.getsalesforce);

router.post("/call", SalesForceOrg.postsalesforce );

module.exports = router;
