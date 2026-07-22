const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema({
    section: {
        type: String,
        required: true
    },

    semester: {
        type: String,
        required: true
    },

    day: {
        type: String,
        required: true
    },

    time: {
        type: String,
        required: true
    },

    subject: {
        type: String,
        required: true
    },

    roomNo: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("Timetable", timetableSchema);