import {Router} from "express"
import registerPatientController from "../controllers/registerPatientsController.js"
import upload from "../utils/cloudinaryConfig.js"


const router = Router()

router.post("/", upload.single("image"), registerPatientController.registerPatient)
router.post("/verifyEmail", registerPatientController.verifyEmail)

export default router