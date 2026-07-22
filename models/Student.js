const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    rollNo: {
        type: String,
        required: true,
        unique: true
    },

    roomNo: {
        type: String,
        required: true
    },

    floor: {
        type: String,
        required: true
    },

    wing: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("Student", studentSchema);