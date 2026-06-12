const specialtyController = {}

import specialtyModel from "../models/specialties.js"
import { v2 as cloudinary } from "cloudinary"

specialtyController.getSpecialties = async (req, res) => {
    try {
        const specialties = await specialtyModel.find();
        return res.status(200).json(specialties);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};

specialtyController.registerEspecialties = async (req, res) => {
    try {
        let {
            specialtyName,
            description,
            isAvailable,
        } = req.body

        const newSpecialty = new specialtyModel({
            specialtyName,
            description,
            isAvailable,
        });

        await newSpecialty.save();


        res.status(200).json({ message: "Specialty saved" });
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Internal server error" });
    }
}

specialtyController.deleteSpecialties = async (req, res) => {
    try {

        const deleteSpecialty = await specialtyModel.findByIdAndDelete(req.params.id);

        if (!deleteSpecialty) {
            return res.status(404).json({ message: "Specialty not found" });
        }

        return res.status(200).json({ message: "Student deleted" })

    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

specialtyController.updateSpecialties = async (req, res) => {
    try {
        let {
            specialtyName,
            description,
            isAvailable,
        } = req.body

        const updatedData = await specialtyModel.findByIdAndUpdate(req.params.id,
            {
                specialtyName,
                description,
                isAvailable,
            },
            { new: true },);

        if (!updatedData) {
            return res.status(404).json({ message: "specialty not found" })
        }
        return res.status(200).json({ message: "student updated" })
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default specialtyController;