import nodemailer from "nodemailer"
import crypto from "crypto"
import jsonwebtoken from "jsonwebtoken"
import bcryptjs from "bcryptjs"
import patientsModel from "../models/patients.js"
import {config} from "../config.js"


const registerPatientController = {};

registerPatientController.registerPatient = async (req, res) => {
    try {
        let {
            name, 
            lastName, 
            email, 
            password, 
            birthDate, 
            phone, 
            address, 
            bloodType, 
            phoneEmergencyContacts, 
            isVerified, 
            loginAttempts, 
            timeOut
        } = req.body

        const passwordHash = await bcryptjs.hash(password, 10)

        const newPatient = new patientsModel({
            name, 
            lastName, 
            email, 
            password: passwordHash, 
            birthDate, 
            phone, 
            address, 
            bloodType, 
            phoneEmergencyContacts, 
            isVerified, 
            loginAttempts, 
            timeOut,
            profilePhoto: req.file.path,
            public_id: req.file.filename
        });

        await newPatient.save();

        const verificationCode = crypto.randomBytes(3).toString("hex");

        const tokenCode = jsonwebtoken.sign(
            {email, verificationCode},
            config.JWT.secret,
            {expiresIn: "15m"},
        );

        res.cookie("verificationTokenCookie", tokenCode, {
            maxAge: 15 * 60 * 1000,
        });

        const trnasporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password,
            }
        });

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Verificación de cuenta",
            text: "Para verificar tu cuenta, utiliza este codigo: " + verificationCode + "Expira en 15 minutos",
        };

        trnasporter.sendMail(mailOptions, (error, info) => {
            if(error){
                console.log("Error sending email: " + error);
                return res.status(500).json({message: "Error sending verification email"});
            }
            res.status(200).json({message: "Error sent: ",
                info: info.response});
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: "Internal server error"});
    }
}

registerPatientController.verifyEmail = async (req, res) => {
    try {
        const {verificationCode} = req.body;
        const token = req.cookies.verificationToken
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        const {email, verificationCode: storedCode} = decoded;

        if(verificationCode !== storedCode){
            return res.status(400).json({message: "Invalid Code"});
        }

        const patient = await patientsModel.findOne({email});
        patient.isVerified = true;
        await patient.save();

        res.clearCookie("verificationTokenCookie");

        res.json({message: "Email verified successfully"});
    } catch (error) {
        return res.status(500).json({message: "Internal server error"});
    }
}

export default registerPatientController