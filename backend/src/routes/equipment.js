import {Router} from "express"

import equipmentController from "../controllers/equipmentController.js"
import upload from "../utils/cloudinaryConfig.js"

const router = Router()

router.get("/", equipmentController.getEquipments)
router.post("/", equipmentController.registerEquipments)
router.put("/:id", upload.single("image"), equipmentController.updateEquipments)
router.delete("/:id", equipmentController.deleteEquipments)

export default router