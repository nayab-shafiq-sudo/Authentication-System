import mongoose from "mongoose";



const sessionScema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: [true, "Session is reqeuired"]
    },
    refreshTokenHash: {
        type: String,
        required: [true, "Refresh token hash is required"]
    },
    ip: {
        type: String,
        required: [true, "IP is required"]
    }, 
    userAgent: {
        type: String,
        required: [true, "User agent is required"]
    },
    revoked: {
        type: Boolean,
        default: false
    }
}, {timestamps: true})

const sessionModel = mongoose.model("Session", sessionScema)
export default sessionModel;