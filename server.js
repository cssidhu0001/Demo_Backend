
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary database
let students = [
    {
        id: 1,
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        course: "BCA",
        semester: 5
    },
    {
        id: 2,
        name: "Priya Singh",
        email: "priya@gmail.com",
        course: "BCA",
        semester: 6
    },
    {
        id: 3,
        name: "Aman Verma",
        email: "aman@gmail.com",
        course: "MCA",
        semester: 2
    }
];

// Home Route
app.get("/", (req, res) => {
    res.send("Student API Server is Running!");
});


// 1. GET - Fetch All Students
app.get("/api/students", (req, res) => {

    res.status(200).json({
        success: true,
        message: "Students fetched successfully",
        total: students.length,
        data: students
    });

});


// 2. GET - Fetch Single Student
app.get("/api/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find((s) => s.id === id);

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    res.status(200).json({
        success: true,
        data: student
    });

});


// 3. POST - Add New Student
app.post("/api/students", (req, res) => {

    const { name, email, course, semester } = req.body;

    if (!name || !email || !course || semester === undefined) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        email,
        course,
        semester
    };

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: "Student added successfully",
        data: newStudent
    });

});


// 4. PUT - Update Complete Student
app.put("/api/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const { name, email, course, semester } = req.body;

    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    if (!name || !email || !course || semester === undefined) {
        return res.status(400).json({
            success: false,
            message: "All fields are required for PUT"
        });
    }

    students[index] = {
        id,
        name,
        email,
        course,
        semester
    };

    res.status(200).json({
        success: true,
        message: "Student updated successfully",
        data: students[index]
    });

});


// 5. PATCH - Update Specific Student Fields
app.patch("/api/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    const allowedFields = ["name", "email", "course", "semester"];

    const updates = req.body;

    const fields = Object.keys(updates);

    if (fields.length === 0 || fields.some(field => !allowedFields.includes(field))) {
        return res.status(400).json({
            success: false,
            message: "Invalid or empty update fields"
        });
    }

    students[index] = {
        ...students[index],
        ...updates
    };

    res.status(200).json({
        success: true,
        message: "Student partially updated",
        data: students[index]
    });

});


// 6. DELETE - Delete Student
app.delete("/api/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(index, 1);

    res.status(200).json({
        success: true,
        message: "Student deleted successfully",
        data: deletedStudent[0]
    });

});


// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
