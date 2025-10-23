import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => {
            console.log("DB connected successfully ✔");
        })
        await mongoose.connect(`${process.env.MONGODB_URI || 'mongodb://localhost:27017'}/stop`);
    } catch (error) {
        console.log(error.message);
    }
}

export default connectDB