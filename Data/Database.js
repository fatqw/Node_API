import mongoose from "mongoose";

const ConnectDB = async () => {
    try {
        const uri = `mongodb+srv://ItsmyTodoApp:iIxc6VAE@todocluster.fhparg.mongodb.net/`
        
        console.log("Connecting to database...");
        
        await mongoose.connect(uri);
        console.log("✅ Database Connected Successfully!");
    } catch (error) {
        console.error("❌ Database Connection Error:", error.message);
        process.exit(1); // Exit process with failure
    }
};

export default ConnectDB;
