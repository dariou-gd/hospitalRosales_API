import mongoose, {Schema, model} from "mongoose";

const specialtySchema = new Schema(
    {
        specialtyName: {
            type: String
        },
        description: {
            type: String
        },
        isAvailable: {
            type: Boolean
        },
    }
)

export default model("specialties", specialtySchema)