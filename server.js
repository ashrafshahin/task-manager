require('dotenv').config() // Load .env variables FIRST

const express = require('express')
const morgan = require('morgan')
const connectDB = require('./src/config/db')

const app = express()

connectDB()

app.use(express.json());

// Express app-কে বলা হচ্ছে যেন HTML form থেকে আসা data parse করে usable format-এ দেয়।
app.use(express.urlencoded({ extended: true }));
// Morgan দিয়ে server-এ আসা প্রতিটা request terminal-এ automatically log করা হয়।
app.use(morgan('dev'));

// ─── Static folder for uploaded files ─────────────────

// ─── Static folder for uploaded files ─────────────────
app.use("/uploads", express.static("src/uploads"));

// ─── Health Check Route ────────────────────────────────
app.get("/", (req,res) => {
    res.json({message: "Task Manager API is Running..."})
})

// ─── Start Server ──────────────────────────────────────

app.listen(5000, () => {
    console.log('Server Running...');
});