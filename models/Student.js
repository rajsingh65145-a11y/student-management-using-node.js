const mongoose = require("mongoose");

// Student document ka structure aur validation rules
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        min: 1
    },
    course: {
        type: String,
        required: true
    }
});

// Schema se Student model create karo
const Student = mongoose.model("Student", studentSchema);

// Model ko server.js mein use karne ke liye export karo
module.exports = Student;