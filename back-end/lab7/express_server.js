
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connecting from "./db.js";

import Employee from "./model/employee.js";

dotenv.config();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Employee Management Server Running"
    });
});


app.post("/employee", async (req, res) => {
    try {

        const {
            empId,
            name,
            designation,
            mobNo,
            dateOfJoining,
            salary,
            department
        } = req.body;

        const newEmployee = await Employee.create({
            empId,
            name,
            designation,
            mobNo,
            dateOfJoining,
            salary,
            department
        });

        res.status(201).json({
            message: "Employee created successfully",
            data: newEmployee
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});


app.get("/employee", async (req, res) => {
    try {

        const employees = await Employee.find();

        res.status(200).json({
            message: "All employees fetched successfully",
            data: employees
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});



app.get("/employee/:empId", async (req, res) => {
    try {

        const empId = Number(req.params.empId);

        const employee = await Employee.findOne({ empId });

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Employee found",
            data: employee
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});



app.put("/employee/:empId", async (req, res) => {
    try {

        const empId = Number(req.params.empId);

        const updatedEmployee = await Employee.findOneAndUpdate(
            { empId: empId },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedEmployee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Employee updated successfully",
            data: updatedEmployee
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});


app.delete("/employee/:empId", async (req, res) => {
    try {

        const empId = Number(req.params.empId);

        const deletedEmployee = await Employee.findOneAndDelete({
            empId: empId
        });

        if (!deletedEmployee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Employee deleted successfully",
            data: deletedEmployee
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});


connecting()
    .then(() => {
        app.listen(port, () => {
            console.log(`Server running on http://localhost:${port}`);
        });
    })
    .catch(error => {
        console.log("Database connection failed:", error.message);
    });
