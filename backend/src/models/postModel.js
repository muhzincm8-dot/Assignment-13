import mongoose, { Schema } from "mongoose";

const postSchema = new Schema({

    userid:{
        type:String,
        minLength: 5,
        required:true,
        unique:true,
        trim:true,
    },
    title:{
        type:String,
        minLength: 5,
        required:true,
    },
    content:{
        type:String,
        maxLength: 100,
        minLength:5,
        required:true,
        select:false
    },
    
})

const postModel = mongoose.model('post',postSchema);

export default postModel;