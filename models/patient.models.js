import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    diagnosedWith : {
        type : String,
        required : true
    },
    address : {
        type : String,
        required : true
    },
    age : {
        type : Number,
        required : true
    },
    BloodGroup : {
        type : String,
        required : true
    },
    gender : {
        type : String,
        required : true,
        enum : ['M', 'F', 'O']
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    PhoneNumber : {
        type : String,
        required : true
    },
    photo : {
        type : String,
        required : true
    },
    admittedIn : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Hospital'
    },
    underTreatmentWithDoctor : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'Doctor'
        }
    ]
},{timestamps: true})

export const Patient = mongoose.model("Patient", patientSchema)