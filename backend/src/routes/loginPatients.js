import {Router} from "express"

import loginPatientsController from "../controllers/loginPatientsController.js"
import upload from "../utils/cloudinaryConfig.js"

const router = Router()

router.route("/").post(loginPatientsController.login)

export default router