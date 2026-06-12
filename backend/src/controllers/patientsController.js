const patientsController = {}

import patientsModel from "../models/patients.js"
import {v2 as cloudinary} from "cloudinary"

patientsController.getPatients = async (req, res) => {
    try {
        const patients = await patientsModel.find();
        return res.status(200).json(students);
    } catch (error) {
        return res.status(500).json({message: "Internal server error"});
    }
};

patientsController.deletePatients = async (req, res) => {
    try {

        const patientFound = await patientsModel.findById(req.params.id)
        await cloudinary.uploader.destroy(patientFound.public_id)

        const deletePatient = await patientsModel.findByIdAndDelete(req.params.id);

        if(!deletePatient){
            return res.status(404).json({message: "Patient not found"});
        }

        return res.status(200).json({message: "Student deleted"})

    } catch (error) {
        return res.status(500).json({message: "Internal server error"});
    }
}

patientsController.updatePatients = async (req, res) => {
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

        const updatedData = {name, lastName, email, password, birthDate, phone, address, bloodType, phoneEmergencyContacts, isVerified, loginAttempts, timeOut}


        if(req.file){
            const patientFound = await patientsModel.findById(req.params.id)
            await cloudinary.uploader.destroy(patientFound.public_id)

            updatedData.profilePhoto = req.file.path
            updatedData.public_id = req.file.filename
        }

        const updatedPatient = await patientsModel.findByIdAndUpdate(req.params.id, updatedData, {new: true})

        return res.status(200).json(updatedPatient)
    } catch (error) {
        return res.status(500).json({message: "Internal server error"});
    }
}

export default patientsController;