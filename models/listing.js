const { types } = require("joi");
const mongoose  = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title:{
        type: String,
        required : true,

    },
    description: {
        type: String
    },
    image: 
       {
         filename: {
        type: String,
        default: "listingimage"
    },
    url: {
    type: String,
    default: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60",
    set: (v) =>
        v === ""
            ? "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60"
            : v,
}
          
    //    url :  {
    //     type: String,
    //     default: "https://unsplash.com/photos/tall-apartment-buildings-in-a-city-t19MX5t8N18",
    //     set: (v) => v=== "" ? "https://unsplash.com/photos/tall-apartment-buildings-in-a-city-t19MX5t8N18"
    //      :v,
    // }
       },
    price: {
        type: Number,
        required : true,
        default: 0,
    },
    location: String,
    country: String,
    reviews : [{
        type: Schema.Types.ObjectId,
        ref: "Review",
    },
]
});
const Listing = mongoose.model("Listing" , listingSchema);
module.exports = Listing;