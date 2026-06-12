const equipmentController = {}

import equipmentModel from "../models/equipment.js"

equipmentController.getEquipments = async (req, res) => {
    try {
        const equipments = await equipmentModel.find();
        return res.status(200).json(equipments);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};

equipmentController.registerEquipments = async (req, res) => {
    try {
        let {
            equipmentName,
            description,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            condition,
            status,
            isAvailable
        } = req.body

        const newEquipment = new equipmentModel({
            equipmentName,
            description,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            condition,
            image: req.file.path,
            public_id: req.file.filename,
            status,
            isAvailable
        });

        await newEquipment.save();


        res.status(200).json({ message: "Equipment saved" });
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Internal server error" });
    }
}

equipmentController.deleteEquipments = async (req, res) => {
    try {

        const equipmentFound = await equipmentModel.findById(req.params.id)
        await cloudinary.uploader.destroy(equipmentFound.public_id)

        const deleteEquipment = await equipmentModel.findByIdAndDelete(req.params.id);

        if (!deleteEquipment) {
            return res.status(404).json({ message: "Equipment not found" });
        }

        return res.status(200).json({ message: "Equipment deleted" })

    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

equipmentController.updateEquipments = async (req, res) => {
    try {
        let {
            equipmentName,
            description,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            condition, status,
            isAvailable
        } = req.body

        const updatedData = await equipmentModel.findByIdAndUpdate(req.params.id,
            {
                equipmentName,
                description,
                brand,
                model,
                purchaseDate,
                maintenanceDate,
                condition,
                image,
                status,
                isAvailable
            },
            { new: true },);

        if (req.file) {
            const equipmentFound = await equipmentModel.findById(req.params.id)
            await cloudinary.uploader.destroy(equipmentFound.public_id)

            updatedData.image = req.file.path
            updatedData.public_id = req.file.filename
        }

        if (!updatedData) {
            return res.status(404).json({ message: "equipment not found" })
        }
        return res.status(200).json({ message: "equipment updated" })
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default equipmentController;
