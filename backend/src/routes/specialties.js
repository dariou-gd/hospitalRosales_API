import {Router} from "express"

import specialtyController from "../controllers/specialtyController.js"

const router = Router()

router.get("/", specialtyController.getSpecialties)
router.post("/", specialtyController.registerEspecialties)
router.put("/:id", specialtyController.updateSpecialties)
router.delete("/:id", specialtyController.deleteSpecialties)

export default router