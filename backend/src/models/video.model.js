import mongoose, {Schema} from "mongoose"

const videoSchema = new Schema({

    videoFile: {
        type : String,
        required : true
    },
    thumbnail : {
        type : String,
        required : true
    },
    owner:{
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    title:{
        type : String,
        required : true,
        trim : true,
        index : true
    },
    description : {
        type : String,
        trim : true
    },
    duration:{
        type : Number, //Duration of the video in seconds
        required : true
    },
    views: {
        type : Number,
        default : 0
    },
    isPublished: {
        type : Boolean,
        default : true
    }
},{timestamps : true}
)

export const Video = mongoose.model("Video" ,videoSchema)