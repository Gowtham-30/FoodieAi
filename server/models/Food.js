const mongoose=require("mongoose");

const foodSchema=new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    description:{
        type:String
    },

    price:{
        type:Number,
        required:true
    },

    image:{
        type:String
    },

    category:{
        type:String
    },

    rating:{
        type:Number,
        default:5
    }

},
{
    timestamps:true
});

module.exports=mongoose.model("Food",foodSchema);