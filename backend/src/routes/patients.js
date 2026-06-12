import {Router} from "express"

import patientsController from "../controllers/patientsController.js"
import upload from "../utils/cloudinaryConfig.js"

const router = Router()

router.get("/", patientsController.getPatients)
router.put("/:id", upload.single("image"), patientsController.updatePatients)
router.delete("/:id", patientsController.deletePatients)

export default router