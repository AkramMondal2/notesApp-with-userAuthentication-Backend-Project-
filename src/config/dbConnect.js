import mongoose from "mongoose" 

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.URL)
        console.log("Mongodb Connected")
    } catch (error) {
        console.log("Mongodb not connected ",error)
    }
}

export default dbConnect