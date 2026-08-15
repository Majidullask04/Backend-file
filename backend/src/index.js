import dotenv from "dotenv"
import connectDB from "./config/databse.js";
import app from "./app.js"

dotenv.config({
    path: './.env'
});

const startServer = async () => {
    try{
        await connectDB();
        app.on("error", (error) => {
            console.error("ERROR", error);
            throw error;
        });
        const port = process.env.PORT || 8000;
        app.listen(port, () => {
            console.log(`Server is running on port: ${port}`);
        });
     } catch(error) {
        console.log("mongodb connection failed !! ", error);
    }

}
startServer();

