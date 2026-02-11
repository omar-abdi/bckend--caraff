import mongoose from "mongoose";

const dbConnect = async() =>{
    try {
        await mongoose.connect(process.env.MONGDB_URL)
    .then(()=>console.log("database success connected"))
        
    } catch (error) {
        console.log(error)
        
    }

}
export default dbConnect