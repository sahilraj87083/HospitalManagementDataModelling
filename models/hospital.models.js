import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    addressLine1 : {
        type : String,
        required : true
    },
    addressLine2 : {
        type : String,
    },
    city : {
        type : String,
        required : true
    },
    pincode : {
        type : String,
        required : true
    },
    specilizedIn : [
        {
            type : String
        }
    ],

    workingDoctors : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'Doctor'
        }
    ],

    patients : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'patient'
        }
    ]

},{timestamps: true})

export const Hospital = mongoose.model("Hospital", hospitalSchema)