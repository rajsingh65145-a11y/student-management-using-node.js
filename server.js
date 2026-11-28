const express = require("express");
const mongoose = require("mongoose");
const studentRoutes = require("./routes/studentRoutes");
require("dotenv").config();
const app = express();
const PORT = 3000;

app.use(express.json());// middleware intialise//
app.use("/students", studentRoutes);



// Set EJS as the view engine
app.set("view engine", "ejs");
//Matlab: public folder mein rakhi CSS, images aur browser-side JavaScript files ko browser access kar sakta hai.
app.use(express.static("public"));

// Set views folder
app.set("views", "./views");

// MongoDB se connect karne ke liye async function
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully!");

        // Database connect hone ke baad server start hoga
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
    }
}

// Test route
app.get("/", (req, res) => {
    res.send("Student Management API is running!");
});






/*const Student = require("../models/Student");

// Create a new student
const createStudent = async (req, res) => {
    try {
        // Request body se student create karo
        const student = new Student(req.body);

        // Student ko database mein save karo
        const savedStudent = await student.save();

        res.status(201).json(savedStudent);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
};
Controller function ko export karo
module.exports = {
    createStudent
};*/






/*// Get all students
app.get("/students", async (req, res) => {
    try {
        // Database se saare students fetch karo
        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});
 
/*
// Get a single student by ID
app.get("/students/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

 */


/*/ Delete student by ID
app.delete("/students/:id", async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully",
            student: deletedStudent
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});
 */

app.get("/dashboard", (req, res) => {
    res.render("dashboard", {
        name: "Raj",
        message: "Welcome to Student Management!"
    });
});
connectDB();