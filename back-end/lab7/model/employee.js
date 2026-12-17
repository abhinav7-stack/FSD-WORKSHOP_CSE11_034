
import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({

    empId: {
        type: Number,
        required: true,
        unique: true
    },

    name: {
        type: String,
        required: true
    },

    designation: {
        type: String,
        required: true
    },

    mobNo: {
        type: String,
        required: true
    },

    dateOfJoining: {
        type: Date,
        required: true
    },

    salary: {
        type: Number,
        required: true
    },

    department: {
        type: String,
        required: true
    }

});

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;
