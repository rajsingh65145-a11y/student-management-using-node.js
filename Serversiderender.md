Haan! Actually humne Server-Side Rendering (SSR) already use ki hai, lekin iska concept separately discuss nahi kiya. 😄

Tumhare Student Management project mein hum EJS use kar rahe hain, jo SSR ka example hai.
1. Server-Side Rendering (SSR) kya hai?
SSR ka matlab hai ki HTML page server par generate hota hai aur browser ko ready-made HTML bheja jata hai.

Example:

Tum browser mein open karte ho:
http://localhost:3000/students/page

Request ka flow:
Browser
   |
   | GET /students/page
   ↓
Express Route
   |
   ↓
Controller
   |
   ↓
MongoDB se students fetch
   |
   ↓
EJS Template (index.ejs)
   |
   ↓
HTML Generate
   |
   ↓
Browser ko HTML Response

2. Humne apne project mein kaise use kiya?
Yaad hai ye code?
const renderStudentsPage = async (req, res) => {
    const students = await Student.find();

    res.render("students/index", {
        students
    });
};

Ismein:
- Student.find() MongoDB se students fetch karta hai.
- res.render() EJS template ko render karta hai.
- students data EJS file ko pass hota hai.
- EJS HTML generate karke browser ko bhejta hai.
Yehi Server-Side Rendering hai!
3. SSR vs CSR
SSR	CSR
HTML server par generate hota hai	HTML browser mein JavaScript se generate hota hai
EJS, Next.js SSR	React SPA
Server HTML response bhejta hai	Browser API se data fetch kar sakta hai


Example:

SSR (EJS):
res.render("students/index", { students });

CSR (React):
const response = await fetch("/api/students");
const data = await response.json();

React example mein browser API se data lekar UI update karta hai.