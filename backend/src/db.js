import mongoose from "mongoose";

const url = "mongodb+srv://muhzin8:muhzin8@cluster0.wv4afpx.mongodb.net/sample_mflix";
// "mongodb+srv://muhzin8:muhsi123@cluster0.wv4afpx.mongodb.net/";




const dbFunction = async () => {

        await mongoose.connect(url);
        console.log("Mongoose connected successfully");
   
}

export { dbFunction };