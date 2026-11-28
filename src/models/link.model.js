import { Schema, model } from "mongoose";
import { nanoid } from "nanoid";

const linkSchema = new Schema({
    originalUrl: {
        type: String,
        required: true,
    },
    shortCode: {
        type: String,
        default: () => nanoid(7),
        unique: true,
        index: true,
    },
    clicks: {
        type: Number,
        default: 0,
    },
    isDynamic: {
        type: Boolean,
        default: false,
    },
    isPrivate: {
        type: Boolean,
        default: false
    },
}, { timestamps: true });

const Link = model("Link", linkSchema);
export default Link;