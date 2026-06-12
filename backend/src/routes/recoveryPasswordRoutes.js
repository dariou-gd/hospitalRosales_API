import {Router} from "express"

import recoveryPassword from "../controllers/recoveryPassword.js"

const router = Router()

router.route("/requestCode").post(recoveryPassword.requestCode)
router.route("/verifyCode").post(recoveryPassword.verifyCode)
router.route("/newPassword").post(recoveryPassword.newPassword)

export default router