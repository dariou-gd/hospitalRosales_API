import nodemailer from "nodemailer"
import jsonwebtoken from "jsonwebtoken"
import bcryptjs from "bcryptjs"
import crypto from "crypto"
import { config } from "../config.js"
import patientsModel from "../models/patients.js"
import { json } from "express"

const recoveryPasswordController = {}

recoveryPasswordController.requestCode = async (req, res) => {
    try {
        const {email} = req.body;

        const userFound = await patientsModel.findOne({email});

        if(!userFound){
            return res.status(400).json({message: "user not found"});
        }

        const randomCode = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign(
            {email, randomCode, userType: "patient", verified: false},
            config.JWT.secret,
            {expiresIn: "15m"},
        );

        res.cookie("recoveryCookie", token, {maxAge: 15 * 60 * 1000});

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password,
            },
        });

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Código de recuperación de contraseña",
            text: "El código vence en 15 minutos" + randomCode,
        }

        transporter.sendMail(mailOptions, (error, info) => {
            if(error){
                return res.status(500).json({
                    message: "Error al enviar el correo",
                    detalles: error.message,
                })
            }
        })

        return res.status(200).json("email sent")
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}

recoveryPasswordController.verifyCode = async (req, res) => {
    try {
        const {code} = req.body;

        const token = req.cookies.recoveryCookie
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        if(code !== decoded.randomCode) {
            return res.status(400).json({message: "Invalid code"});
        }

        const newToken = jsonwebtoken.sign(
            {email: decoded.email, userType: "patient", verified: true},
            config.JWT.secret,
            {expiresIn: "15m"},
        );

        res.cookie("recoveryCookies", newToken, {maxAge: 15 * 60 * 1000});

        return res.status(200).json({message: "Code verified successfulluy"});
    } catch (error) {
        return recoveryPasswordController.status(500).json({message: "Internal server error"});
    }
}

recoveryPasswordController.newPassword = async (req, res) => {
    try {
        const {newPassword, confirmNewPassword} = req.body;

        if (newPassword !== confirmNewPassword){
            return res.status(400).json({message: "password doesnt match"})
        }

        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        const passwordHash = await bcryptjs.hash(newPassword, 10);

        await patientsModel.findOneAndUpdate(
            {email: decoded.email},
            {password: passwordHash},
            {new: true},
        );
        res.clearCookie("recoveryCookie");
        return res.status(200).json({message: "Password updated"});
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: "Internal server error"});
    }
};

export default recoveryPasswordController;