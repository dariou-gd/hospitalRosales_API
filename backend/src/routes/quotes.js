import {Router} from "express"

import quotesController from "../controllers/quotesController.js"

const router = Router()

router.get("/", quotesController.getQuotes)
router.post("/", quotesController.registerEQuotes)
router.put("/:id", quotesController.updateQuotes)
router.delete("/:id", quotesController.deleteQuotes)

export default router