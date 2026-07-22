require("dotenv").config();

const mongoose = require("mongoose");
const Student = require("./models/Student");
const students = require("./students.json");

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("MongoDB Connected Successfully");

        // Purana student data delete karega
        await Student.deleteMany({});

        // 60 students ko ek saath database mein add karega
        await Student.insertMany(students);

        console.log(`${students.length} students added successfully`);

        mongoose.connection.close();
    })
    .catch((error) => {
        console.log("Error:", error.message);
    });