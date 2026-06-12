import mongoose, {Schema, model} from "mongoose";

const quotesSchema = new Schema(
    {
        patient_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "patients"
        },
        specialty_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "specialties"
        },
        appointmentDate: {
            type: Date
        },
        reason: {
            type: String
        },
        status: {
            type: String
        },
        observations: {
            type: String
        },
    }
)

export default model("quotes", quotesSchema)