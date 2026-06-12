const quotesController = {}

import quotesModel from "../models/quotes.js"

quotesController.getQuotes = async (req, res) => {
    try {
        const quotes = await quotesModel.find();
        return res.status(200).json(quotes);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};

quotesController.registerEQuotes = async (req, res) => {
    try {
        let {
            patient_id,
            specialty_id,
            appointmentDate,
            reason,
            status,
            observations
        } = req.body

        const newQuote = new quotesModel({
            patient_id,
            specialty_id,
            appointmentDate,
            reason,
            status,
            observations
        });

        await newQuote.save();


        res.status(200).json({ message: "Quote saved" });
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Internal server error" });
    }
}

quotesController.deleteQuotes = async (req, res) => {
    try {

        const deleteQuote = await quotesModel.findByIdAndDelete(req.params.id);

        if (!deleteQuote) {
            return res.status(404).json({ message: "Quote not found" });
        }

        return res.status(200).json({ message: "Quote deleted" })

    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

quotesController.updateQuotes = async (req, res) => {
    try {
        let {
            patient_id,
            specialty_id,
            appointmentDate,
            reason,
            status,
            observations
        } = req.body

        const updatedData = await quotesModel.findByIdAndUpdate(req.params.id,
            {
            patient_id,
            specialty_id,
            appointmentDate,
            reason,
            status,
            observations
        },
            { new: true },);

        if (!updatedData) {
            return res.status(404).json({ message: "quote not found" })
        }
        return res.status(200).json({ message: "quote updated" })
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default quotesController;