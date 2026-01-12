require('dotenv').config()

const mongoose = require('mongoose')

mongoose.connect(process.env.MONGODB_URI)

mongoose.connection.on('connected', () => console.log("MongoDB is connected", mongoose.connection.name))
mongoose.connection.on('error', () => console.log("MongoDB connection error", error))