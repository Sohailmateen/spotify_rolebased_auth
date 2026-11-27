const mongoose = require('mongoose');

async function connectDB() {
    
    try{
        await mongoose.connect(
            process.env.MONGO_URI,
            { family: 4}
        )
        console.log("connect to database")
    } catch (error){
        console.error("failed to connect to the database", error.message)
        process.exit(1)
    }
}

module.exports = connectDB;