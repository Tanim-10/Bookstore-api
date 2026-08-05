const mongoose = require('mongoose')

//connect to database
const connectToDB = async () => {
    try{
         await mongoose.connect("mongodb+srv://islammdtanim88_db_user:ed7QnPAdPEOLbPdd@cluster0.ujp63mh.mongodb.net/")
         console.log("MongoDB connected successfully");
         
    } catch(e){
        console.error('Mongodb connection failed', e);
        process.exit(1)       
    }
}

module.exports = connectToDB 