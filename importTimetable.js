require("dotenv").config();

const mongoose = require("mongoose");
const Timetable = require("./models/Timetable");
const timetable = require("./timetable.json");

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("MongoDB Connected Successfully");

        // Purana timetable data delete karega
        await Timetable.deleteMany({});

        // Naya timetable database mein add karega
        await Timetable.insertMany(timetable);

        console.log(`${timetable.length} timetable entries added successfully`);

        mongoose.connection.close();
    })
    .catch((error) => {
        console.log("Error:", error.message);
    });