const filesController = {}

import filesModel from "../models/files.js"

filesController.getFiles = async (req, res) => {
    try {
        const files = await filesModel.find();
        return res.status(200).json(files);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};

filesController.registerFiles = async (req, res) => {
    try {
        let {
            patient_id,
            diagnosis,
            medications,
            medicalNotes,
        } = req.body

        const newFile = new filesModel({
            patient_id,
            diagnosis,
            medications,
            medicalNotes,
        });

        await newFile.save();


        res.status(200).json({ message: "File saved" });
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Internal server error" });
    }
}

filesController.deleteFiles = async (req, res) => {
    try {

        const deleteFile = await filesModel.findByIdAndDelete(req.params.id);

        if (!deleteFile) {
            return res.status(404).json({ message: "File not found" });
        }

        return res.status(200).json({ message: "File deleted" })

    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

filesController.updateFiles = async (req, res) => {
    try {
        let {
            patient_id,
            diagnosis,
            medications,
            medicalNotes,
        } = req.body

        const updatedData = await filesModel.findByIdAndUpdate(req.params.id,
            {
                patient_id,
                diagnosis,
                medications,
                medicalNotes,
            },
            { new: true },);

        if (!updatedData) {
            return res.status(404).json({ message: "file not found" })
        }
        return res.status(200).json({ message: "file updated" })
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default filesController;