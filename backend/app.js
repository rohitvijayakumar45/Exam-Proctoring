const express = require ('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const connectDatabase = require('./config/db');
dotenv.config({path: path.join(__dirname, 'config', 'config.env')})
connectDatabase();
const cors = require("cors");
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true
})); 

app.use(express.json());

// Health check route for Render
app.get("/", (req, res) => {
  res.send("Backend running.");
});

const exams = require('./routes/examroute');
const users = require('./routes/userroute');
const submissions = require('./routes/submissionRoute');
const proctor = require('./routes/proctorLogRoute');
const report = require('./routes/reportroute');
const student = require('./routes/studentRoute');

app.use('/api/v1/',exams);
app.use('/api/v1/',users);
app.use('/api/v1/',submissions);
app.use('/api/v1/',proctor);
app.use('/api/v1/',report);
app.use('/api/v1/',student);
const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
  console.log(`Listening to PORT ${PORT}`)
})