import {Router} from "express"

import filesController from "../controllers/filesController.js"

const router = Router()

router.get("/", filesController.getFiles)
router.post("/", filesController.registerFiles)
router.put("/:id", filesController.updateFiles)
router.delete("/:id", filesController.deleteFiles)

export default router