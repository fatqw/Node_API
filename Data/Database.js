import mongoose from "mongoose";

const ConnectDB = async () => {
    try {
        const uri = `mongodb+srv://Fatima_db_user:XZQGFDaspr2aqYSV@mycluster.2uoj8mw.mongodb.net/`
        
        console.log("Connecting to database...");
        
        await mongoose.connect(uri);
        console.log("✅ Database Connected Successfully!");
    } catch (error) {
        console.error("❌ Database Connection Error:", error.message);
        process.exit(1); // Exit process with failure
    }
};

export default ConnectDB;