const timetable = require("./timetable.json");
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Student = require("./models/Student");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Exam QR System Backend Running");
});

// Students test route
app.get("/students", (req, res) => {
    res.send("Students route is working");
});
app.get("/timetable", (req, res) => {
    try {
        const filteredTimetable = timetable.filter((item) => {
            return (
                item.section === "CSAI-2B" &&
                item.semester === "III"
            );
        });

        res.json(filteredTimetable);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Add a new student
app.post("/students", async (req, res) => {
    try {
        const student = new Student(req.body);
        const savedStudent = await student.save();

        res.status(201).json({
            message: "Student added successfully",
            student: savedStudent
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Find student by roll number
app.get("/students/:rollNo", async (req, res) => {
    try {
        const student = await Student.findOne({
            rollNo: req.params.rollNo
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(student);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Server port
const PORT = process.env.PORT || 3000;

// Connect MongoDB
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });

console.log("STUDENT ROUTES LOADED");