import mongoose from "mongoose";

const medicalRecordSchema = new mongoose.Schema({

    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Patient",
        required: true
    },

    doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor",
        required: true
    },

    diagnosis: {
        type: String,
        required: true
    },

    symptoms: {
        type: [String] // multiple symptoms
    },

    medicinesPrescribed: [
        {
            name: { 
                type: String, 
                required: true },
            dosage: { 
                type: String 
            },   // e.g. "500mg daily"
            frequency: { 
                type: String 
            } // e.g. "2 times a day"
        }
    ],

    testsRecommended: [
        {
            name: { 
                type: String
            }, // e.g. "Blood Test"
            result: { 
                type: String 
            }
        }
    ],

    visitDate: {
        type: Date,
        default: Date.now
    },

    followUpRequired: {
        type: Boolean,
        default: false
    },

    notes: {
        type: String // Additional doctor comments
    }

}, { timestamps: true });


export const MedicalRecord = mongoose.model("MedicalRecord", medicalRecordSchema)