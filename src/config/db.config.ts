import mongoose, { ConnectOptions } from "mongoose";
import colors from "colors";

const options: ConnectOptions = {
    autoIndex: true,
    wtimeoutMS: 60000,
    maxPoolSize: 1000,
    connectTimeoutMS: 6000,
    socketTimeoutMS: 60000,
    serverSelectionTimeoutMS: 60000,
    family: 4,
};

const connectDB = async () => {
    try {
        const dbConn = await mongoose.connect(
            process.env.MONGODB_URI || "",
            options
        );
        console.log(
            colors.cyan.bold.underline(
                `Database Connected: ${dbConn.connection.host}`
            )
        );
    } catch (error) {
        console.log(
            colors.cyan.bold.underline(`could not connect to database: ${error}`)
        );
    }
}

export default connectDB;