const express = require("express");
const mongoose = require("mongoose");

const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const Student = require("./models/Student");
const { renderDashboard } = require("./controllers/studentControllers");
require("dotenv").config();
const app = express();
const PORT = 3000;

app.use(express.json());// middleware intialise//
app.use(express.urlencoded({ extended: true }));
app.get("/", renderDashboard);
app.use("/students", studentRoutes);
app.use("/auth", authRoutes);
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
app.get("/", renderDashboard);

// Dashboard route: database se stats aur recent students fetch karke dashboard.ejs ko bhejna
app.get("/dashboard", async (req, res) => {
    try {
        // Total students count nikalna
        const totalStudents = await Student.countDocuments();

        // Unique courses ki list nikal kar unka count lena
        const courses = await Student.distinct("course");
        const totalCourses = courses.length;

        // Latest 5 added students fetch karna (_id descending order mein)
        const recentStudents = await Student.find().sort({ _id: -1 }).limit(5);

        // dashboard.ejs ko teeno expected variables pass karna
        res.render("dashboard", {
            totalStudents,
            totalCourses,
            recentStudents
        });
    } catch (error) {
        res.status(500).send("Unable to load dashboard: " + error.message);
    }
});

connectDB();