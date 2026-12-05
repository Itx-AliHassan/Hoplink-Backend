import { Schema, model } from "mongoose";

const userSchema = new Schema({
    clerkId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    firstName: {
        type: String,
    },
    lastName: {
        type: String,
    },
    imageUrl: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true
    }
}, { timestamps: true });

const UserModel = model("User", userSchema);
export default UserModel;